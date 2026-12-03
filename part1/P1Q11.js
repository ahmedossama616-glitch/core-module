const fs = require("fs");

const createFolderSync = (folderPath) => {
  fs.mkdirSync(folderPath, { recursive: true });
  console.log("Success");
};

module.exports = createFolderSync;

if (require.main === module) createFolderSync("./demo");
