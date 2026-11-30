// Runs in the document head so saved scripts are installed before page content.
function installStoreScripts(storageKey, checkoutPath, cartPath) {
	let settings;
	try {
		settings = JSON.parse(localStorage.getItem(storageKey) || "{}");
	} catch {
		settings = {};
	}

	const pendingKey = storageKey + ":pending-order";
	const receiptKey = storageKey + ":receipt";
	const cartKey = "awesome-store-cart";
	const normalizePath = (path) => path.replace(/\/$/, "");
	const isConfirmation = normalizePath(location.pathname) === normalizePath(checkoutPath);

	async function insertSnippet(source, target, order) {
		const template = document.createElement("template");
		template.innerHTML = source;
		for (const node of Array.from(template.content.children)) {
			if (node.localName === "script") {
				const script = document.createElement("script");
				for (const attribute of node.attributes) script.setAttribute(attribute.name, attribute.value);
				script.textContent = node.textContent;
				if (script.src && !script.hasAttribute("async")) {
					script.async = false;
					const loaded = new Promise((resolve) => {
						script.addEventListener("load", resolve, { once: true });
						script.addEventListener("error", resolve, { once: true });
					});
					target.append(script);
					await loaded;
				} else {
					target.append(script);
				}
			} else if (order && node.localName === "span") {
				for (const attribute of node.attributes) {
					attribute.value = attribute.value
						.replaceAll("{{order_id}}", order.id)
						.replaceAll("{{order_email}}", order.email)
						.replaceAll("{{order_products}}", JSON.stringify(order.products));
				}
				if (node.matches('.clerk[data-api="log/sale"]')) {
					node.classList.remove("clerk");
					node.classList.add("store-checkout-sale");
				}
				target.append(node);
			}
		}
	}

	const header = typeof settings?.header === "string" ? settings.header.trim() : "";
	const checkout = typeof settings?.checkout === "string" ? settings.checkout.trim() : "";
	const headerReady = header ? insertSnippet(header, document.head) : Promise.resolve();

	function snapshotCart() {
		const cartSource = localStorage.getItem(cartKey);
		const cart = JSON.parse(cartSource || "[]");
		const items = cart.filter((item) => item &&
			Number.isSafeInteger(item.id) && item.id > 0 && Number.isSafeInteger(item.quantity) &&
			item.quantity > 0 && Number.isFinite(item.price) && item.price >= 0)
			.map(({ id, quantity, price, name, image }) => ({ id, quantity, price, name, image }));
		if (!items.length) return null;
		const subtotalCents = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
		const deliveryCents = subtotalCents >= 7500 ? 0 : 495;
		const createdAt = new Date();
		const dateParts = new Intl.DateTimeFormat("en-CA", {
			timeZone: "Europe/Copenhagen", year: "numeric", month: "2-digit", day: "2-digit",
		}).formatToParts(createdAt);
		const date = ["year", "month", "day"].map((part) => dateParts.find(({ type }) => type === part).value).join("-");
		// Keep browser checkouts in a separate range from scheduled simulator orders.
		const sequenceKey = storageKey + ":order-sequence";
		const [previousDate, previousNumber] = (localStorage.getItem(sequenceKey) || "").split(":");
		const number = previousDate === date
			? 1000 + (Number(previousNumber) - 1000 + 1) % 9000
			: 1000 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000;
		localStorage.setItem(sequenceKey, `${date}:${number}`);
		const order = {
			id: `demo-${date}-${number}`,
			email: "shopper@awesomestore.example",
			createdAt: createdAt.toISOString(),
			currency: "EUR",
			items,
			products: items.map(({ id, quantity, price }) => ({ id, quantity, price })),
			subtotal: subtotalCents / 100,
			delivery: deliveryCents / 100,
			total: (subtotalCents + deliveryCents) / 100,
		};
		return { order, cartSource };
	}

	if (normalizePath(location.pathname) === normalizePath(cartPath)) {
		document.addEventListener("click", (event) => {
			const link = event.target instanceof Element && event.target.closest("[data-checkout-link]");
			if (!link || link.getAttribute("aria-disabled") === "true" || event.defaultPrevented ||
				event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			try {
				sessionStorage.removeItem(pendingKey);
				const pending = snapshotCart();
				if (!pending) {
					event.preventDefault();
					return;
				}
				sessionStorage.setItem(pendingKey, JSON.stringify(pending));
			} catch {
				// Checkout remains usable when storage is unavailable.
			}
		});
	}

	if (isConfirmation) {
		let order;
		let newOrder = false;
		try {
			let pending = JSON.parse(sessionStorage.getItem(pendingKey) || "null");
			const referrer = document.referrer ? new URL(document.referrer) : null;
			const navigation = performance.getEntriesByType("navigation")[0];
			// A cached cart page may navigate without saving a checkout snapshot.
			if (!pending?.order?.products?.length && navigation?.type === "navigate" &&
				referrer?.origin === location.origin && normalizePath(referrer.pathname) === normalizePath(cartPath)) {
				pending = snapshotCart();
			}
			if (pending?.order?.products?.length) {
				order = pending.order;
				sessionStorage.setItem(receiptKey, JSON.stringify(order));
				sessionStorage.removeItem(pendingKey);
				newOrder = true;
				if (localStorage.getItem(cartKey) === pending.cartSource) localStorage.removeItem(cartKey);
			} else {
				order = JSON.parse(sessionStorage.getItem(receiptKey) || "null");
			}
		} catch {
			// A direct visit or unavailable storage has no order to track.
		}
		if (order?.products?.length) window.awesomeStoreOrder = order;
		if (checkout && newOrder) {
			const mount = document.createElement("div");
			mount.id = "store-checkout-scripts";
			mount.hidden = true;
			// The receipt module fires this after populating the DOM and before DOMContentLoaded.
			document.addEventListener("awesome-store:receipt-ready", async () => {
				await headerReady;
				document.body.append(mount);
				await insertSnippet(checkout, mount, order);
				for (const sale of mount.querySelectorAll(".store-checkout-sale")) {
					try {
						const products = JSON.parse(sale.dataset.products || "[]");
						if (!sale.dataset.sale || !Array.isArray(products) || !products.length || typeof window.Clerk !== "function") {
							console.warn("Sales tracking requires Clerk.js, an order ID, and at least one product.");
							continue;
						}
						const payload = { sale: sale.dataset.sale, products };
						if (sale.dataset.email) payload.email = sale.dataset.email;
						if (sale.dataset.customer) payload.customer = sale.dataset.customer;
						window.Clerk("call", "log/sale", payload);
					} catch (error) {
						console.error("Could not run sales tracking from the saved checkout snippet.", error);
					}
				}
			}, { once: true });
		}
	}
}
