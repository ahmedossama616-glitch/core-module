const path = require("path");

const buildPath = ({ dir, name, ext }) => path.format({ dir, name, ext });

module.exports = buildPath;

if (require.main === module) console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
