const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (let i = 1; i <= 6; i++) {
    await pg.goto('file://' + __dirname + `/slide-${i}.html`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: `${__dirname}/slide-${i}.png` });
  }
  await b.close();
})();
