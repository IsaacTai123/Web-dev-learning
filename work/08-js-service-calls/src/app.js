import { clearAll, state, updateState } from "./model";
import { render } from "./view";
import { attachLoginHandlers, attachProfileHandlers } from "./handler";
import { fetchLogout, fetchSession, fetchWord } from "./services";

function checkSessionOnLoaded() {
  return fetchSession()
    .then( userInfo => {
      updateState({ currentUser: userInfo.username, isLoggedIn: true });
      return fetchWord();
    })
    .then( wordInfo => {
      updateState({ storedWord: wordInfo.storedWord })
    })
    .catch( () => { 
      clearAll();
      fetchLogout();
    });
}

function startApp() {
  checkSessionOnLoaded()
    .finally(() => {
      render(state);
      attachLoginHandlers();
      attachProfileHandlers()
    });
}

startApp();
