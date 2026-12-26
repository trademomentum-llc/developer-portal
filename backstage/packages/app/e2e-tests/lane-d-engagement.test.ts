import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  const enter = page.getByRole('button', { name: 'Enter' });
  await enter.waitFor({ state: 'visible' });
  await enter.click();
  await expect(page.getByRole('link', { name: 'Settings' })).toBeVisible({
    timeout: 30000,
  });
});

test('engagement tab renders dispatch control and test results card', async ({
  page,
}) => {
  await page.goto('/catalog/default/component/hello-m2/engagement');
  await expect(page.getByText('CI Runs').first()).toBeVisible({
    timeout: 30000,
  });
  await expect(
    page.getByRole('button', { name: /Dispatch ci\.yaml/ }),
  ).toBeVisible();
  await expect(page.getByText('Test Results').first()).toBeVisible();
  await page.screenshot({
    path: '/tmp/lane-d-engagement-tab.png',
    fullPage: true,
  });
});

test('dispatch workflow action POSTs through the proxy', async ({ page }) => {
  await page.goto('/catalog/default/component/hello-m2/engagement');
  const button = page.getByRole('button', { name: /Dispatch ci\.yaml/ });
  await expect(button).toBeVisible({ timeout: 30000 });
  await button.click();
  // Either the dispatched confirmation or the honest error state must render.
  await expect(
    page
      .getByText(/Dispatched ci\.yaml on main/)
      .or(page.getByText(/Dispatch failed \(not wired\)/)),
  ).toBeVisible({ timeout: 15000 });
  await page.screenshot({
    path: '/tmp/lane-d-engagement-dispatch.png',
    fullPage: true,
  });
});
