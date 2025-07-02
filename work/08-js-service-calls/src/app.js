import { state } from "./model";
import { render } from "./view";
import { attachLoginHandlers } from "./handler";

render(state);
attachLoginHandlers();
