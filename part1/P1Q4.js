const path = require("path");

const getExtension = (filePath) => path.extname(filePath);

module.exports = getExtension;

if (require.main === module) console.log(getExtension("/docs/readme.md"));
