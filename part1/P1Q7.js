const path = require("path");

const joinSegments = (...segments) => path.join(...segments);

module.exports = joinSegments;

if (require.main === module) console.log(joinSegments("src", "components", "App.js"));
