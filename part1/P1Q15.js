const fs = require("fs");

const writeFileAsync = (filePath, content) => {
  fs.writeFile(filePath, content, (err) => {
    if (err) return console.log(err.message);
    console.log("File written successfully");
  });
};

module.exports = writeFileAsync;

if (require.main === module) writeFileAsync("./async.txt", "Async save");
