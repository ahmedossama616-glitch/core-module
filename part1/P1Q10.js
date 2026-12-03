const fs = require("fs");
const path = require("path");

const deleteFileAsync = (filePath) => {
  fs.unlink(filePath, (err) => {
    if (err) return console.log(err.message);
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
};

module.exports = deleteFileAsync;

if (require.main === module) deleteFileAsync("/path/to/file.txt");
