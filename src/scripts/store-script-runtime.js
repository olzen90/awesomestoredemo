// Runs in the document head so saved scripts are installed before page content.
function installStoreScripts(storageKey, checkoutPath) {
	let settings;
	try {
		settings = JSON.parse(localStorage.getItem(storageKey) || "{}");
	} catch {
		return;
	}

	const pendingKey = storageKey + ":pending-order";
	const isConfirmation = location.pathname.replace(/\/$/, "") === checkoutPath.replace(/\/$/, "");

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

	if (checkout && !isConfirmation) {
		document.addEventListener("click", (event) => {
			const link = event.target instanceof Element && event.target.closest("[data-checkout-link]");
			if (!link || link.getAttribute("aria-disabled") === "true" || event.defaultPrevented ||
				event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			try {
				const cart = JSON.parse(localStorage.getItem("awesome-store-cart") || "[]");
				const products = cart.map(({ id, quantity, price }) => ({ id, quantity, price })).filter((item) =>
					Number.isSafeInteger(item.id) && item.id > 0 && Number.isSafeInteger(item.quantity) &&
					item.quantity > 0 && Number.isFinite(item.price) && item.price >= 0);
				if (products.length) sessionStorage.setItem(pendingKey, JSON.stringify({ id: "demo-" + crypto.randomUUID(), products }));
			} catch {
				// Checkout remains usable when storage is unavailable.
			}
		});
	}

	if (isConfirmation) {
		let order;
		try {
			const pending = sessionStorage.getItem(pendingKey);
			sessionStorage.removeItem(pendingKey);
			if (pending) order = JSON.parse(pending);
		} catch {
			// A direct visit or unavailable storage has no order to track.
		}
		if (checkout && order?.products?.length) {
			window.awesomeStoreOrder = order;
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
