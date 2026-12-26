// Lane D debug catalog smoke.
import { test } from '@playwright/test';

test('debug catalog on 3100', async ({ page }, testInfo) => {
  page.on('pageerror', err => {
    testInfo.annotations.push({
      type: 'pageerror',
      description: String(err).slice(0, 300),
    });
  });

  await page.goto('/');
  const enter = page.getByRole('button', { name: 'Enter' });
  if (await enter.isVisible().catch(() => false)) {
    await enter.click();
    await page.waitForTimeout(3000);
  }
  await page.goto('/catalog');
  await page.waitForTimeout(8000);
  await testInfo.attach('catalog-url', { body: page.url() });
  const body = await page.locator('body').innerText();
  await testInfo.attach('catalog-body-head', {
    body: body.slice(0, 300).replace(/\n/g, ' | '),
  });
  await page.screenshot({
    path: testInfo.outputPath('catalog.png'),
    fullPage: true,
  });
});
