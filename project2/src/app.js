import { render } from "./view";
import { state } from "./model";
import { attachChatHandlers, attachLoginHandlers } from "./handlers";
import { fetchSession } from "./services/authService";
import { initializeUserSession, handleLogoutFlow } from "./utils/appFlow";

function checkSessionOnLoaded() {
  return fetchSession()
    .then(({ username }) => initializeUserSession(username))
    .catch((err) => handleLogoutFlow(err, true));
}

function startApp() {
  checkSessionOnLoaded().finally(() => {
      render(state);
      attachLoginHandlers()
      attachChatHandlers();
    });
}

startApp();
