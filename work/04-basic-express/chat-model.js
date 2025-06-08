const users = { // Yes, an object!  Keep this as an object, you may change the usernames and values
  "Isaac": "Isaac", // The keys let you check to see if the user is logged in
  "TA": "TA",  // the values don't really matter, here we reuse the username, but it could be `true`
};

const messages = [ // Notice: An array of objects
  {
    sender: "Isaac",
    text: "Hi, Do You have time?",
  },
  {
    sender: "TA",
    text: "Yeah, What can I help you?",
  }
];

// Below uses destructuring
function addMessage({ sender, text }) { // Leave this as `sender` - I want to see you solve the name disagreement
  messages.push({ sender, text });
}

// These files demonstrating various ways of building our exports
// so they are inconsistent in ways "real" projects usually wouldn't want
const chatModel = {
  users,
  messages,
  addMessage,
};

module.exports = chatModel;

