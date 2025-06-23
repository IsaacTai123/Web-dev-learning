import { render } from "./view";
import { addToCart } from "./model";
import { PAGES } from "./constants";

function viewCartHandler(state) {
	const contentEl = document.querySelector(".content");
	contentEl.addEventListener("click", (e) => {
		if (e.target.classList.contains("view-cart-btn")) {
			state.ui[PAGES.PRODUCTS].cartVisible = !state.ui[PAGES.PRODUCTS].cartVisible;
			render(state);
		}
	});
}

function addToCartHandler(state) {
	const contentEl = document.querySelector(".content");
	contentEl.addEventListener("click", (e) => {
		if (e.target.classList.contains("add-to-cart-btn")) {
			const productItem = e.target.closest(".product-item");
			const ProductIndex = productItem.dataset.index;
			addToCart(state.products[ProductIndex].name);
			render(state);
		}
	});
}

function closeCartHandler(state) {
	const contentEl = document.querySelector(".content");
	contentEl.addEventListener("click", (e) => {
		if (e.target.classList.contains("close-cart")) {
			state.ui[PAGES.PRODUCTS].cartVisible = !state.ui[PAGES.PRODUCTS].cartVisible;
			render(state);
		}
	});
}

export { viewCartHandler, addToCartHandler, closeCartHandler };