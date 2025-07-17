import { 
  escapeHTML, 
  shouldShowTime,
  formatTime,
  scrollToBottom,
} from "./utils/utils";

export function render(state) {
  if (!state.isLoggedIn) {
    renderLoginView(state);
    return;
  }
  renderChatView(state);
}

function renderLoginView(state) {
  let msgHtml = "";
  if (state.isLoading) {
    msgHtml = generateSpinnerHtml(state);
  } else if (state.error) {
    msgHtml = `<p class="info-msg"}">${state.error}</p>`
  }

  const html = `
    <section class="login">
      <h2>Login Page</h2>
      ${msgHtml}
      <form action="/login" method="POST">
        <label for="username">Username: </label>
        <input type="text" id="username" name="username" class="login-input"/>
        <div class="btn-row">
          <button type="submit" class="login-btn">Login</button>
        </div>
      </form>
    </section>
  `;

  document.querySelector(".app").innerHTML = html;
}

function generateSpinnerHtml(state) {
  return `
    <div class="spinner">
      <img src="./images/spinner.svg" alt="Loading..." class="spinner-icon" />
      ${state.loadingMsg}
    </div>
  `;
}

function renderChatView(state) {
  let msgHtml = "";
  if (state.isLoading) {
    msgHtml = generateSpinnerHtml(state);
  }

  const html = `
    <div class="chat-container">
      ${msgHtml}
      <div class="chat-view">
        <aside class="chat-sidebar">
          ${logoutView()}
          ${channelListView(state)}
          ${onlineUsersListView(state.users)}
        </aside>
        <main class="chat-main">
          ${messagesView(state)}
          ${newMessageView()}
        </main>
      </div>
    </div>
  `;

  document.querySelector(".app").innerHTML = html;
  scrollToBottom();
}

function logoutView() {
  return `
    <nav class="logout">
      <button class="logout-btn">Logout</button>
    </nav>
  `;
}

function channelListView(state) {
  const channelHTML = state.channels.map(channel => {
    const selected = (state.currentChannel === channel) ? "selected" : "";

    return `
      <li>
        <button class="channel-btn ${selected}">${channel}</button>
      </li>
    `;
  }).join("");
  
  return `
    <section class="channels">
      <ul>
        ${channelHTML}
      </ul>
    </section>
  `;
}

export function renderOnlineUsers(state) {
  const usersHTML = generateUserList(state.users);
  const userListEl = document.querySelector(".user-list");
  if (userListEl && userListEl.innerHTML !== usersHTML) {
    userListEl.innerHTML = usersHTML;
  }
}

function generateUserList(userList) {
  return Object.values(userList).map(user => `
      <li>
        <div class="user">
          <span class="username">${user}</span>
        </div>
      </li>
    `).join(""); 
}

function onlineUsersListView(userList) {
  const usersHtml = generateUserList(userList);
  return `
    <section class="users">
      <h2>Online Users</h2>
      <ul class="user-list">
        ${usersHtml}
      </ul>
    </section>`;
}

export function renderMessages(state) {
  const msgsHTML = generateMessages(state);
  const msgAreaEl = document.querySelector(".message-area");
  if (msgAreaEl && msgAreaEl.innerHTML !== msgsHTML) {
    msgAreaEl.innerHTML = msgsHTML;
  }
  scrollToBottom();
}

function generateMessages(state) {
  const messages = state.messages[state.currentChannel] || [];
  let prevTime = 0;

  const msgs = messages.map(({ sender, text, avatar, time }) => {
    let timeHTML = "";

    if (shouldShowTime(time, prevTime)) {
      timeHTML = `<li class="msg-time">${formatTime(time)}</li>`;
      prevTime = time;
    }

    const self = (state.currentUser === sender) ? "self" : "";

    return `
      ${timeHTML}
      <li class="message ${self}">
        <div class="sender-info">
            <img class="avatar" src="./images/${avatar}" alt="${sender}'s Avatar">
            <span class="username">${sender}</span>
        </div>
        <p>${escapeHTML(text)}</p>
      </li>
    `;
  }).join('');

  const infoHtml = state.error ? `<p class="info-msg"}>${state.error}</p>` : "";

  return `
      <div class="info-wrapper">${infoHtml}</div>
      <ol class="message-list">${msgs}</ol>
  `;
}

function messagesView(state) {
  return `
    <section class="message-area">
      ${generateMessages(state)}
    </section>
  `;
}

function newMessageView() {
  return `
    <div class="new-msg">
      <input name="text" type="text" id="msg-input" class="msg-input" placeholder="message..." aria-label="msg-input"/>

      <button type="button" class="msg-send-btn">Send</button>
    </div>
  `;
}

