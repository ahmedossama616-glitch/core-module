const path = require("path");

const parsePath = (filePath) => {
  const { name, ext } = path.parse(filePath);
  return { Name: name, Ext: ext };
};

module.exports = parsePath;

if (require.main === module) console.log(parsePath("/home/app/main.js"));
