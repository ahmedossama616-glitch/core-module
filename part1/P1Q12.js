const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

const startEvent = () => emitter.emit("start");

module.exports = startEvent;

if (require.main === module) startEvent();
