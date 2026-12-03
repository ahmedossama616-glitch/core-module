const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

const loginEvent = (username) => emitter.emit("login", username);

module.exports = loginEvent;

if (require.main === module) loginEvent("Ahmed");
