import { render } from "./view";
import { state } from "./model";
import { attachLoginHandlers } from "./handlers";

render(state);
attachLoginHandlers();
