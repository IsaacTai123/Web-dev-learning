export function render(state) {
  if (!state.isLoggedIn) {
    console.log("login view");
    renderLoginView(state);
    return;
  }
  console.log("nothing happen");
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
