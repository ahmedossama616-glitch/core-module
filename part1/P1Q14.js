const fs = require("fs");

const readFileSyncLog = (filePath) => {
  const content = fs.readFileSync(filePath, "utf-8");
  console.log(content);
  return content;
};

module.exports = readFileSyncLog;

if (require.main === module) readFileSyncLog("./notes.txt");
