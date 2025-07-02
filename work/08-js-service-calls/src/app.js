import { state } from "./model";
import { render } from "./view";
import { attachLoginHandlers, attachProfileHandlers } from "./handler";

render(state);
attachLoginHandlers();
attachProfileHandlers()
