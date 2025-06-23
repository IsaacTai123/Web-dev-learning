import { state } from "./model";
import { render } from "./view";
import { viewCartHandler, addToCartHandler, closeCartHandler } from "./handler";

render(state);
viewCartHandler(state);
addToCartHandler(state);
closeCartHandler(state);