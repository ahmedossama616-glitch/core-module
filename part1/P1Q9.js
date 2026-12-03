const path = require("path");

const joinTwoPaths = (first, second) => path.join(first, second);

module.exports = joinTwoPaths;

if (require.main === module) console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
