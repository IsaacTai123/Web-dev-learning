import { attachChatHandlers, attachLoginHandlers } from "./handlers";
import { fetchSession } from "./services/authService";
import { initializeUserSession, handleLogoutFlow } from "./utils/appFlow";
import { withLoading } from "./utils/appFlow";

function checkSessionOnLoaded() {
  return withLoading("Verifying login status...", () => fetchSession())
    .then(({ username }) => initializeUserSession(username))
    .catch((err) => handleLogoutFlow(err, true));
}

function startApp() {
  checkSessionOnLoaded().finally(() => {
      attachLoginHandlers()
      attachChatHandlers();
    });
}

startApp();
