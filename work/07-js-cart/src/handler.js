import render from "./view";
import { addToCart, clearCart, decreaseFromCart } from "./model";
import { PAGES } from "./constants";

function attachCartHandlers(state) {
	const contentEl = document.querySelector(".content");
	contentEl.addEventListener("click", (e) => {
		if (e.target.classList.contains("view-cart-btn") || e.target.classList.contains("hide-cart")) {
			state.ui[PAGES.PRODUCTS].cartVisible = !state.ui[PAGES.PRODUCTS].cartVisible;
			render(state);
			return;
		}

		if (e.target.classList.contains("add-to-cart-btn")) {
			const productItemEl = e.target.closest(".product-item");
			if (!productItemEl) return;
			const ProductIndex = productItemEl.dataset.index;
			addToCart(state.products[ProductIndex].id);
			render(state);
		}

		if (e.target.classList.contains("decrease-btn")) {
			const cartItemEl = e.target.closest(".cart-item");
			if (!cartItemEl) return;
			const itemIndex = cartItemEl.dataset.index;
			decreaseFromCart(state.cart[itemIndex].productId);
			render(state);
			return;
		}

		if (e.target.classList.contains("increase-btn")) {
			const cartItemEl = e.target.closest(".cart-item");
			if (!cartItemEl) return;
			const itemIndex = cartItemEl.dataset.index;
			addToCart(state.cart[itemIndex].productId);
			render(state);
			return;
		}

		if (e.target.classList.contains("checkout")) {
			state.ui[PAGES.PRODUCTS].cartVisible = !state.ui[PAGES.PRODUCTS].cartVisible;
			clearCart();
			render(state);
			return;
		}
	});
}

export { attachCartHandlers };