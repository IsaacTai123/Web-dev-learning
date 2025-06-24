import { PAGES } from "./constants";

const products = [
	{ id: 1, name: "Jorts", img: "http://placehold.co/150x150?text=Jorts", price: 0.99 },
	{ id: 2, name: "Jean", img: "http://placehold.co/150x150?text=Jean", price: 3.14 },
	{ id: 3, name: "Nyancat", img: "http://placehold.co/150x150?text=Nyancat", price: 2.73 },
];

const state = {
	products,
	cart: [], // { productId: "", quantity: 0 }
	ui: {
		currentPage: PAGES.PRODUCTS,
		[PAGES.PRODUCTS]: {
			cartVisible: false,
		}
	}
}

function getProductById(productId) {
	return state.products.find(p => p.id === productId);
}

function addToCart(productId) {
	const existing = state.cart.find(item => item.productId === productId);
	if (existing) {
		existing.quantity++;
	} else {
		state.cart.push({ productId, quantity: 1 });
	}
}

function decreaseFromCart(productId) {
	const index = state.cart.findIndex(item => item.productId === productId);
	if (index !== -1) {
		const item = state.cart[index];
		item.quantity--;

		if (item.quantity <= 0) {
			state.cart.splice(index, 1);
		}
	}
}

function countCartQuantity() {
	let count = 0;
	for (const item of state.cart) {
		count += item.quantity;
	}
	return count;
}

function clearCart() {
	state.cart = [];
}

export { state, getProductById, countCartQuantity, addToCart, decreaseFromCart, clearCart };