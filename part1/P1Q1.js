const getCurrentPaths = () => ({ File: __filename, Dir: __dirname });

module.exports = getCurrentPaths;

if (require.main === module) console.log(getCurrentPaths());
