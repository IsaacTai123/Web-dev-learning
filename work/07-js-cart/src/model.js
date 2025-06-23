import { PAGES } from "./constants";

const products = [
	{ name: "Jorts", img: "http://placehold.co/150x150?text=Jorts", price: 0.99 },
	{ name: "Jean", img: "http://placehold.co/150x150?text=Jean", price: 3.14 },
	{ name: "Nyancat", img: "http://placehold.co/150x150?text=Nyancat", price: 2.73 },
];

const cart = []; // { name: "", quantity: 0 }

const state = {
	products,
	cart,
	ui: {
		currentPage: PAGES.PRODUCTS,
		[PAGES.PRODUCTS]: {
			cartVisible: false,
		}
	}
}

function addToCart(productName) {
	const existing = state.cart.find(item => item.name === productName);
	if (existing) {
		existing.quantity++;
	} else {
		state.cart.push({ name: productName, quantity: 1 });
	}
}

function countCartQuantity() {
	let count = 0;
	for (const item of state.cart) {
		count += item.quantity;
	}
	return count;
}

export { state, countCartQuantity, addToCart };