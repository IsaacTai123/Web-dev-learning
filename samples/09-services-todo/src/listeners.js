import {
  fetchLogin,
  fetchLogout,
  fetchTodos,
  fetchUpdateTodo,
  fetchAddTodo,
  fetchDeleteTodo,
} from './services';
import {
  waitOnTodos,
  waitOnLogin,
  setTodos,
  setError,
  login,
  logout,
  updateTodo,
  addTodo,
  setPollingId,
  getPollingId,
} from './state';
import render, { renderTodos } from './render';
import { POLL_TIMING_MSECS } from './constants';

export function addAbilityToLogin({ state,  appEl }) {
  // Using 'submit' so we can get both submit via button-click and by "enter"
  appEl.addEventListener('submit', (e) => {
    if(!e.target.classList.contains('login__form')) {
      return;
    }
    e.preventDefault();

    const username = appEl.querySelector('.login__username').value;
    waitOnLogin();
    render({ state, appEl }); // show loading state
    fetchLogin( username )
    .then( todos => {
      login(username);
      setTodos(todos);
      render({ state, appEl });
    })
    .catch( err => {
      setError(err?.error || 'ERROR'); // Ensure that the error ends up truthy
      render({ state, appEl });
    });

  });
}

export function addAbilityToLogout({ state, appEl }) {
  appEl.addEventListener('click', (e) => {
    if(!e.target.classList.contains('controls__logout')) {
      return;
    }
    logout();
    stopPolling({ state });
    render({ state, appEl });
    fetchLogout() // We don't really care about results
    .catch( err => {
      setError(err?.error || 'ERROR'); // Ensure that the error ends up truthy
      render({ state, appEl });
    });
  });
}

export function addAbilityToRefresh({ state, appEl }) {
  appEl.addEventListener('click', (e) => {
    if(!e.target.classList.contains('controls__refresh')) {
      return;
    }

    waitOnTodos(); // Show loading state
    render({ state, appEl });
    fetchTodos()
    .then( todos => {
      setTodos(todos);
      render({ state, appEl });
    })
    .catch( err => {
      setError(err?.error || 'ERROR'); // Ensure that the error ends up truthy
      render({ state, appEl });
    });
  });
}

export function addAbilityToToggleComplete({ state, appEl }) {
  appEl.addEventListener('click', (e) => {
    if(!e.target.classList.contains('todo__toggle')) {
      return;
    }
    const id = e.target.dataset.id;
    // Here I elect not show a waiting status...what impact could that have?
    fetchUpdateTodo(id, { done: !state.todos[id].done } )
    .then( todo => { // Service call returns the updated todo
      updateTodo({ id, todo });
      render({ state, appEl });
    })
    .catch( err => {
      setError(err?.error || 'ERROR'); // Ensure that the error ends up truthy
      render({ state, appEl });
    });
  });
}

export function addAbilityToAddTodo({ state, appEl }) {
  appEl.addEventListener('submit', (e) => {
    if(!e.target.classList.contains('add__form')) {
      return;
    }
    e.preventDefault(); // Don't let form submit
    const task = appEl.querySelector('.add__task').value;
    // Here I elect not show a waiting status...what impact could that have?
    fetchAddTodo(task)
    .then( todo => {
      // Notice we get the id of the new todo from the returned todo
      addTodo({ id: todo.id, todo });
      render({ state, appEl });
    })
    .catch( err => {
      setError(err?.error || 'ERROR'); // Ensure that the error ends up truthy
      render({ state, appEl });
    });
  });
}

export function addAbilityToRemoveTodo({ state, appEl }) {
  appEl.addEventListener('click', (e) => {
    if(!e.target.classList.contains('todo__delete')) {
      return;
    }
    const id = e.target.dataset.id;
    waitOnTodos(); // Show loading state
    render({ state, appEl });
    fetchDeleteTodo(id)
      .then( () => {
        return fetchTodos(); // Return the promise so we can chain
      })
      .then( todos => {
        setTodos(todos);
        render({ state, appEl });
      })
      .catch( err => {
        setError(err?.error || 'ERROR'); // Ensure that the error ends up truthy
        render({ state, appEl });
      });
  });
}

function pollTodos({state, appEl}) {
  fetchTodos()
    .then( todos => {
      console.log(todos);
      setTodos(todos);
      renderTodos({ state, appEl });
    })
    .catch( err => {
      // Error message left as an exercise!
      // Consider: user doesn't control the polling
      // What is "unexpected" that they should notified of?
    })
    .then( () => {
      // We don't start next poll until this one is done
      // Avoids any issues of results coming back out of order
      // Function below ensures that state and appEl are passed
      const timeoutId = setTimeout( () => pollTodos({ state, appEl }), POLL_TIMING_MSECS);
      setPollingId(timeoutId);
      // This is coupled with a needed cleanup step when a user logs out
    });
}

export function startPolling({state, appEl}) {
  const timeoutId = setTimeout( () => pollTodos({ state, appEl }), POLL_TIMING_MSECS);
  setPollingId(timeoutId);
}

export function stopPolling({ state }) {
  clearTimeout(getPollingId());  // clearTimeout silently ignores invalid timeoutIds
  setPollingId(-1);
}

