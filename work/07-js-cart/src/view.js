import { PAGES } from "./constants";
import { countCartQuantity, getProductById } from "./model";

function render(state) {
	if (state.ui.currentPage === PAGES.PRODUCTS) {
		renderProductsPage(state);
		return;
	}
}

function renderProductsPage(state) {
	const productItemsHtml = state.products.map((product, index) => {
		return `
			<li class="product-item" data-index="${index}">
				<img class="product-img" src="${product.img}" alt="${product.img}">
				<span class="product-name">${product.name} $${product.price}</span>
				<button class="add-to-cart-btn">Add to Cart</button>
			</li>
		`;
	}).join("");

	const viewCartBtn = `
		<button class="view-cart-btn">
			View Cart
			<span class="cart-count">(${countCartQuantity()})</span>
		</button>
	`;

	const { cartVisible } = state.ui[PAGES.PRODUCTS];

	const productPage = `
		<header class="page-header">
			<h1 class="page-title">Products</h1>
			<nav class="action-bar">
				${cartVisible ? "" : viewCartBtn}
			</nav>
		</header>
	
		<main class="main-content ${cartVisible ? "has-cart" : ""}">
			<section class="product-section">
				<h2>Cat List</h2>
				<ul class="product-list">
					${productItemsHtml}
				</ul>
			</section>
			${cartVisible ? renderCart(state) : ""}
		</main>
	`;

	document.querySelector(".content").innerHTML = productPage;
}

function renderCart(state) {
	let totalPrice = 0;
	const cartHtml = state.cart.map((item, index) => {
		const product = getProductById(item.productId);
		const itemPrice = (product.price * item.quantity).toFixed(2);
		totalPrice += Number(itemPrice);

		return `
			<li class="cart-item" data-index="${index}">
				<img class="cart-img" src="${product.img}" alt="${product.img}">
				<span class="cart-item-name">${product.name}</span>

				<div class="quantity-control">
					<button class="decrease-btn">-</button>
					<span class="cart-item-quantity">x ${item.quantity}</span>
					<button class="increase-btn">+</button>
				</div>
				<span class="cart-item-total">Price: $${itemPrice}</span>
			</li>
		`;
	}).join("");

	const emptyHtml = '<li class="empty-cart">Nothing in the cart</li>';


	const cartSection = `
		<section class="view-cart">
			<div class="cart-header">
				<h2 class="cart-title">Cart Items</h2>
				<button class="hide-cart">Hide Cart</button>
			</div>

			<ul class="cart-list">
				${state.cart.length == 0 ? emptyHtml : cartHtml}
			</ul>

			<div class="cart-footer">
				<span class="total-price">Total Price: $${totalPrice.toFixed(2)}</span>
				<button class="checkout" ${state.cart.length == 0 ? "disabled" : ""}>Checkout</button>
			</div>
		</section>
	`;

	return cartSection;
}

export default render;