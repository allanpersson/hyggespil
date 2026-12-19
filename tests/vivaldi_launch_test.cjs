const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launchPersistentContext('C:/Users/konta/AppData/Local/Temp/opencode/vivaldi-play', {
    executablePath: 'C:/Users/konta/AppData/Local/Vivaldi/Application/vivaldi.exe',
    headless: false,
    args: ['--no-first-run', '--disable-sync'],
  });
  const p = b.pages()[0] || await b.newPage();
  await p.goto('https://play.google.com/console/u/0/developers/8820945240247995778/home', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(6000);
  console.log('URL:', p.url());
  console.log('TITLE:', await p.title());
  console.log((await p.locator('body').innerText()).slice(0, 1200));
  await b.close();
})();
