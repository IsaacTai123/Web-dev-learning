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
	currentPage: PAGES.PRODUCTS,
}

function addNewProduct() { }

function listingCart() { }

export { state };