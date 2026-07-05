const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Track errors
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(`Console Error: ${msg.text()}`);
    }
  });
  page.on('pageerror', err => {
    errors.push(`Page Error: ${err.message}`);
  });

  console.log('Navigating to http://localhost:5174/login');
  await page.goto('http://localhost:5174/login', { waitUntil: 'networkidle0' });
  
  // Click admin login
  console.log('Logging in as Admin');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const adminBtn = btns.find(b => b.textContent.includes('Admin'));
    if (adminBtn) adminBtn.click();
  });
  
  // Submit
  await page.click('button[type="submit"]');
  await page.waitForNavigation({ waitUntil: 'networkidle0' });
  console.log('Logged in, at:', page.url());

  // Define tabs to visit
  const tabs = [
    '/contacts',
    '/pipeline',
    '/activities',
    '/invoices',
    '/subscriptions',
    '/plans',
    '/quotes',
    '/users',
    '/workflows',
    '/audit-log'
  ];

  for (const tab of tabs) {
    console.log(`Navigating to http://localhost:5174${tab}`);
    await page.goto(`http://localhost:5174${tab}`, { waitUntil: 'networkidle0' });
    // wait a bit for any react render errors
    await new Promise(r => setTimeout(r, 1000));
  }

  console.log('\n--- ERRORS FOUND ---');
  if (errors.length > 0) {
    errors.forEach(e => console.log(e));
  } else {
    console.log('No runtime errors found!');
  }

  await browser.close();
})();
