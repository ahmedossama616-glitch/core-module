const fs = require("fs");

const copyWithStreams = (source, dest) => {
  const readable = fs.createReadStream(source);
  const writable = fs.createWriteStream(dest);
  readable.pipe(writable);
  writable.on("finish", () => console.log("File copied using streams"));
  readable.on("error", (err) => console.log(err.message));
  writable.on("error", (err) => console.log(err.message));
};

module.exports = copyWithStreams;

if (require.main === module) copyWithStreams("./source.txt", "./dest.txt");
