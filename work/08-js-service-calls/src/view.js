export function render(state) {
  if (!state.isLoggedIn) {
    renderLoginView(state);
  } else {
    renderProfileView(state);
  }
}

function renderLoginView(state) {
  const msg = state.isLoading ? state.info : state.error;

  const html = `
    <section class="login">
      <h2>Login Page</h2>
      <p class="msg-info">${msg}</p>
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

function renderProfileView(state) {
  const storedWord = state.storedWord;
  const msg = state.isLoading ? state.info : state.error;

  const html = `
    <section class="logout">
				<form action="/logout" method="POST">
					<button type="submit" class="logout-btn">Logout</button>
				</form>
			</section>

    <section class="stored-word">
      <h2>Stored Word</h2>
      <p class="msg-info">${msg}</p>
      <p>User: ${state.currentUser}, Stored Word: ${storedWord ? storedWord : '""'}</p>
      <form action="/update" method="POST">
        <input type="text" name="storedWord" class="storedWord-input"/>
        <button type="submit" class="update-btn">Update</button>
      </form>
    </section>
  `;


  document.querySelector(".app").innerHTML = html;
}
