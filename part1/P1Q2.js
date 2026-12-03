const path = require("path");

const getFileName = (filePath) => path.basename(filePath);

module.exports = getFileName;

if (require.main === module) console.log(getFileName("/user/files/report.pdf"));
