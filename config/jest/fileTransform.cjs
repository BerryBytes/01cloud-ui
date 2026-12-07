// Same behaviour as react-scripts' fileTransform: importing an asset in a
// test yields its file name.
const path = require('path');

module.exports = {
  process(src, filename) {
    const assetFilename = JSON.stringify(path.basename(filename));
    return { code: `module.exports = ${assetFilename};` };
  },
};
