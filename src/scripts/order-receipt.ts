import { sitePath } from "../lib/site";

type PurchasedProduct = { id: number; quantity: number; price: number };
type Receipt = {
	id: string;
	email: string;
	createdAt: string;
	currency: string;
	items: (PurchasedProduct & { name?: string; image?: string })[];
	products: PurchasedProduct[];
	subtotal: number;
	delivery: number;
	total: number;
};

const order = (window as Window & { awesomeStoreOrder?: Receipt }).awesomeStoreOrder;
const receipt = document.querySelector<HTMLElement>("#order-receipt");

if (receipt && order?.items?.length) {
	const money = new Intl.NumberFormat("en-IE", { style: "currency", currency: order.currency });
	const values = {
		id: order.id, email: order.email, currency: order.currency,
		subtotal: money.format(order.subtotal),
		delivery: order.delivery === 0 ? "Free" : money.format(order.delivery),
		total: money.format(order.total),
	};
	for (const [field, value] of Object.entries(values)) {
		receipt.querySelector(`[data-order-field="${field}"]`)!.textContent = value;
	}
	const date = receipt.querySelector<HTMLTimeElement>("[data-order-date]")!;
	date.dateTime = order.createdAt;
	date.textContent = new Intl.DateTimeFormat("en-IE", { dateStyle: "long" }).format(new Date(order.createdAt));

	const list = receipt.querySelector("[data-receipt-items]")!;
	const template = receipt.querySelector<HTMLTemplateElement>("#receipt-item-template")!;
	for (const item of order.items) {
		const row = template.content.cloneNode(true) as DocumentFragment;
		const itemNode = row.querySelector("li")!;
		itemNode.dataset.productId = String(item.id);
		itemNode.dataset.quantity = String(item.quantity);
		itemNode.dataset.unitPrice = String(item.price);
		const image = row.querySelector("img")!;
		if (item.image) image.src = sitePath(item.image);
		row.querySelector("[data-item-name]")!.textContent = item.name || `Product ${item.id}`;
		row.querySelector("[data-item-quantity]")!.textContent = String(item.quantity);
		row.querySelector("[data-item-unit-price]")!.textContent = money.format(item.price);
		row.querySelector("[data-item-total]")!.textContent = money.format(item.price * item.quantity);
		list.append(row);
	}

	receipt.dataset.orderId = order.id;
	receipt.dataset.orderEmail = order.email;
	receipt.dataset.currency = order.currency;
	const { items, ...orderData } = order;
	// Keep the receipt's order data inspectable in copied HTML, including text that may contain angle brackets.
	receipt.querySelector("#order-data")!.textContent = JSON.stringify(orderData).replace(/</g, "\\u003c");
	document.querySelector<HTMLElement>("[data-no-order]")!.hidden = true;
	receipt.hidden = false;
	document.dispatchEvent(new Event("awesome-store:receipt-ready"));
}
