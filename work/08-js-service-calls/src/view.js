export function render(state) {
  if (!state.isLoggedIn) {
    renderLoginView(state);
  }
}

function renderLoginView(state) {
  const err = state.error;

  const html = `
    <section class="login">
      <h2>Login Page</h2>
      <p class="error-msg">${err ? err : ""}</p>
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
