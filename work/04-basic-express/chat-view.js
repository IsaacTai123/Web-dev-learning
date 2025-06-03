// This object has methods that produce HTML
// - These methods are passed data used to produce the HTML
// - In this case, they are passed the model

const { users, messages } = require("./chat-model");

const chatView = {
  chatPage: function (model) {
    // chatPage() returns the HTML for the page
    // it calls the other methods to generate the HTML for different sections
    return `
      <!doctype html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <title>Chat</title>
          <link rel="stylesheet" href="/styles.css">
          <link rel="stylesheet" href="/chat.css">
        </head>
        <body>
          <div id="chat-app">
            ${chatView.getUserList(model)}
            ${chatView.getMessageList(model)}
            ${chatView.getSendMessageForm(model)}
          </div>
        </body>
      </html>
  `;
  },

  getMessageList: function (model) {
    const msgs = messages.map(({ sender, text }) => {
      return `<li>
          <div class="message">
            <div class="sender-info">
                <img class="avatar" src="./images/${sender.toLowerCase()}.png" alt="${sender}'s Avatar">
                <span class="username">${sender}</span>
            </div>
            <p>${text}</p>
          </div>
        </li>
        `;
    }).join('');
    return `<ol class="messages">${msgs}<li id="bottom"></li></ol>`;
  },

  getUserList: function (model) {
    // This is a bit of a complex structure
    // Lookup Object.values() in MDN
    // .map() generates a new array based on calling the callback
    // on each element of the array
    // So this .map() converts the user names to an array of HTML
    // and .join() converts the array of HTML into a single HTML string
    return `<div class="users">
        <span class="title">Users: </span>
        <ul class="user-list">` +
      Object.values(model.users).map(user => `
      <li>
        <div class="user">
          <span class="username">${user}</span>
        </div>
      </li>
    `).join('') +
      `</ul></div>`;
  },

  getSendMessageForm: function () {
    const userOptions = Object.keys(users).map(username => {
      return `<option value="${username}">${username}</option>`
    }).join('');

    return `<div class="outgoing">
        <form action="/chat#bottom" method="POST">
          <label for="username">Username:</label>
          <select name="username" id="username">
            ${userOptions}
          </select>
          
          <label for="to-send">Message:</label>
          <input name="text" type="text" id="to-send" class="to-send"/>
          <button type="submit">Send</button>
        </form>
      </div>`;
  }
};

// These files demonstrating various ways of building our exports
// so they are inconsistent in ways "real" projects usually wouldn't want

module.exports = chatView;
