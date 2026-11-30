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
		// Order IDs must also work over HTTP while the custom domain's TLS is pending.
		const randomBytes = crypto.getRandomValues(new Uint8Array(16));
		const orderSuffix = Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
		const order = {
			id: "AS-" + orderSuffix,
			email: "shopper@awesomestore.example",
			createdAt: new Date().toISOString(),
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
			// Initialize sales explicitly because the snippet is mounted dynamically.
			const mount = document.createElement("div");
			mount.id = "store-checkout-scripts";
			mount.hidden = true;
			document.addEventListener("DOMContentLoaded", async () => {
				await headerReady;
				document.body.append(mount);
				await insertSnippet(checkout, mount, order);
				if (mount.querySelector(".store-checkout-sale") && typeof window.Clerk === "function") {
					window.Clerk("content", "#store-checkout-scripts .store-checkout-sale");
				}
			}, { once: true });
		}
	}
}
