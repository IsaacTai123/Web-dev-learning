import { PAGES } from "./constants"

function render(state) {
	if (state.currentPage === PAGES.PRODUCTS) {
		renderProducts(state.products);
		return;
	}

	if (state.currentPage === PAGES.CART) {
		renderCart();
		return;
	}
}

function renderProducts(products) {
	const productItemsHtml = products.map((product, index) => {
		return `
			<li class="product-item" data-index="${index}">
				<img class="product-img" src="${product.img}" alt="${product.img}">
				<span class="product-name">${product.name}</span>
				<span class="product-price">$${product.price}</span>
				<button class="add-to-cart-button">Add to Cart</button>
			</li>
		`;
	}).join("");

	const productPage = `
		<header class="page-header">
			<h1 class="page-title">Products</h1>
		</header>
	
		<main class="main-content">
			<section class="product-section">
				<h2>Cat List</h2>
				<ul class="product-list">
					${productItemsHtml}
				</ul>
			</section>
		</main>
	`;

	document.querySelector(".content").innerHTML = productPage;
}

function renderCart() {

}

export { render };