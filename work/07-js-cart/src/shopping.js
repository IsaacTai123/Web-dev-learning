import { state } from "./model";
import { render } from "./view";
import { attachCartHandlers } from "./handler";

render(state);
attachCartHandlers(state);