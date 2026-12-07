const { join } = require('path');

/**
 * Store Puppeteer's downloaded Chrome inside the project directory so it
 * persists from Render's build phase into the runtime environment.
 * @type {import("puppeteer").Configuration}
 */
module.exports = {
  cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
};
