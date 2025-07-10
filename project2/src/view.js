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
    ${userListView(state.users)}
    ${newMessageView()}
  `;

  document.querySelector(".app").innerHTML = html;
}

function userListView(userList) {
  const lists = Object.values(userList).map(user => `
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
        ${lists}
      </ul>
    </section>`;
}

function newMessageView() {
  return `
    <div class="new-msg">
      <label for="msg-input">Message:</label>
      <input name="text" type="text" id="msg-input" class="msg-input"/>

      <button type="button" class="send-btn">Send</button>
    </div>
  `;
}
