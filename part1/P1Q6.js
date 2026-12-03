const path = require("path");

const isAbsolutePath = (filePath) => path.isAbsolute(filePath);

module.exports = isAbsolutePath;

if (require.main === module) console.log(isAbsolutePath("/home/user/file.txt"));
