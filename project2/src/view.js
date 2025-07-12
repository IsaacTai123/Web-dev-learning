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
    msgHtml = `<div class="spinner"></div>`;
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

function renderChatView(state) {
  const html = `
    ${channelListView(state.channels)}
    ${userListView(state.users)}
    ${messagesView(state)}
    ${newMessageView()}
  `;

  document.querySelector(".app").innerHTML = html;
}

function channelListView(channels) {
  const channelHTML = channels.map(channel => `
      <li>
        <button class="channel-btn">${channel}</button>
      </li>
    `).join("");
  
  return `
    <section class="channels">
      <ul>
        ${channelHTML}
      </ul>
    </section>
  `;
}

function userListView(userList) {
  const usersHtml = Object.values(userList).map(user => `
        <li>
          <div class="user">
            <span class="username">${user}</span>
          </div>
        </li>
      `).join(""); 

  return `
    <section class="users">
      <h2>Online users</h2>
      <span class="title">Users: </span>
      <ul class="user-list">
        ${usersHtml}
      </ul>
    </section>`;
}

function messagesView(state) {
  const messages = state.messages[state.currentChannel] || [];
  const msgs = messages.map(({ sender, text, time }) => {
    return `
      <li>
        <div class="message">
          <span class="msg-time">${time}</span>
          <div class="sender-info">
              <img class="avatar" src="./images/${sender.toLowerCase()}.png" alt="${sender}'s Avatar">
              <span class="username">${sender}</span>
          </div>
          <p>${text}</p>
        </div>
      </li>
    `;
  }).join('');

  return `
    <section class="msg-area">
      <ol class="messages">${msgs}</ol>
    </section>
  `;
}

function newMessageView() {
  return `
    <div class="new-msg">
      <label for="msg-input">Message:</label>
      <input name="text" type="text" id="msg-input" class="msg-input"/>

      <button type="button" class="msg-send-btn">Send</button>
    </div>
  `;
}
