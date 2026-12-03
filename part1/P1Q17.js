const os = require("os");

const getSystemInfo = () => ({ Platform: os.platform(), Arch: os.arch() });

module.exports = getSystemInfo;

if (require.main === module) console.log(getSystemInfo());
