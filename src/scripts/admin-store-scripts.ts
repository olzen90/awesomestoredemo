import { STORE_SCRIPTS_KEY } from "../lib/store-script-settings";

const form = document.querySelector<HTMLFormElement>("#store-script-form")!;
const header = document.querySelector<HTMLTextAreaElement>("#header-scripts")!;
const checkout = document.querySelector<HTMLTextAreaElement>("#checkout-scripts")!;
const message = document.querySelector<HTMLElement>("#script-message")!;

try {
	const saved = JSON.parse(localStorage.getItem(STORE_SCRIPTS_KEY) || "{}");
	header.value = typeof saved?.header === "string" ? saved.header : "";
	checkout.value = typeof saved?.checkout === "string" ? saved.checkout : "";
} catch {
	message.textContent = "Saved scripts could not be read in this browser.";
}

function validSnippet(source: string, allowSpan: boolean) {
	if (!source.trim()) return true;
	const parsed = document.createElement("template");
	parsed.innerHTML = source;
	return parsed.content.children.length > 0 && [...parsed.content.childNodes].every((node) => {
		if (node.nodeType === Node.COMMENT_NODE) return true;
		if (node.nodeType === Node.TEXT_NODE) return !node.textContent?.trim();
		return node instanceof HTMLScriptElement ||
			(allowSpan && node instanceof HTMLSpanElement && !node.children.length && !node.textContent?.trim());
	});
}

form.addEventListener("input", (event) => {
	if (event.target instanceof HTMLTextAreaElement) event.target.removeAttribute("aria-invalid");
});

form.addEventListener("submit", (event) => {
	event.preventDefault();
	for (const field of [header, checkout]) {
		field.removeAttribute("aria-invalid");
		if (!validSnippet(field.value, field === checkout)) {
			field.setAttribute("aria-invalid", "true");
			message.textContent = field === header
				? "Header scripts must contain complete script tags."
				: "Order confirmation scripts must contain complete script tags or empty tracking spans.";
			field.focus();
			return;
		}
	}
	try {
		localStorage.setItem(STORE_SCRIPTS_KEY, JSON.stringify({ header: header.value.trim(), checkout: checkout.value.trim() }));
		message.textContent = "Scripts saved. Reload the storefront to apply your changes.";
	} catch {
		message.textContent = "Scripts could not be saved. Allow local storage and try again.";
	}
});
