const path = require("path");

const resolvePath = (relativePath) => path.resolve(relativePath);

module.exports = resolvePath;

if (require.main === module) console.log(resolvePath("./index.js"));
