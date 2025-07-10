import { render } from "./view";
import { state, stateUtils } from "./model";
import { attachLoginHandlers } from "./handlers";
import { fetchSession, fetchLogout } from "./services";

function chackSessionOnLoaded() {
  return fetchSession()
    .then( userInfo => {
      stateUtils.updateLoginState(userInfo.username);
    })
    .catch(() => {
      stateUtils.resetLoginState();
      fetchLogout();
    });
}

function startApp() {
  chackSessionOnLoaded().finally(() => {
      render(state);
      attachLoginHandlers();
  });
}

startApp();
