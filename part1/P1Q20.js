const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream");

const compressFile = (source, dest) => {
  pipeline(
    fs.createReadStream(source),
    zlib.createGzip(),
    fs.createWriteStream(dest),
    (err) => {
      if (err) return console.log(err.message);
      console.log("File compressed successfully");
    }
  );
};

module.exports = compressFile;

if (require.main === module) compressFile("./data.txt", "./data.txt.gz");
