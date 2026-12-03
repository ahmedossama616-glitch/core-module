const fs = require("fs");

const directoryExists = (dirPath) => fs.existsSync(dirPath);

module.exports = directoryExists;

if (require.main === module) console.log(directoryExists("./notes.txt"));
