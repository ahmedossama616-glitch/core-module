const fs = require("fs");

const readInChunks = (filePath) => {
  const readable = fs.createReadStream(filePath, { encoding: "utf-8", highWaterMark: 16 });
  readable.on("data", (chunk) => console.log(chunk));
  readable.on("error", (err) => console.log(err.message));
};

module.exports = readInChunks;

if (require.main === module) readInChunks("./big.txt");
