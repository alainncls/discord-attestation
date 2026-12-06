import { expect, test, type Page } from '@playwright/test';

// This is a deterministic build test, not a live WalletConnect integration test.
// Only the observed read-only discovery endpoints are mocked. All console errors,
// failed requests and HTTP errors (including first-party assets) remain failures.
function captureRuntimeErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`${message.text()} ${message.location().url}`);
  });
  page.on('requestfailed', (request) => {
    // WalletConnect's connectivity probes cancel a HEAD request after headers.
    // Exempt only that exact cancellation, never GET/assets or HTTP failures.
    if (
      request.method() === 'HEAD' &&
      request.url() === 'http://127.0.0.1:51973/' &&
      request.failure()?.errorText === 'net::ERR_ABORTED'
    )
      return;
    errors.push(`${request.method()} ${request.url()}: ${String(request.failure()?.errorText)}`);
  });
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${String(response.status())} ${response.url()}`);
  });
  return errors;
}

async function mockWalletDiscovery(page: Page) {
  const calls: { url: string; status: number }[] = [];
  await page.route('https://api.web3modal.org/appkit/v1/config?*', async (route) => {
    calls.push({ url: route.request().url(), status: 200 });
    await route.fulfill({ json: {} });
  });
  await page.route('https://api.web3modal.org/appkit/v1/project-limits?*', async (route) => {
    calls.push({ url: route.request().url(), status: 200 });
    await route.fulfill({ json: {} });
  });
  await page.route('https://api.web3modal.org/getWallets?*', async (route) => {
    const response = { json: { data: [], count: 0 } };
    calls.push({ url: route.request().url(), status: 200 });
    await route.fulfill(response);
  });
  await page.route('https://api.web3modal.org/public/getAssetImage/*', async (route) => {
    calls.push({ url: route.request().url(), status: 200 });
    await route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
    });
  });
  return calls;
}

test.describe('production build smoke', () => {
  test('renders the landing screen without runtime errors', async ({ page }) => {
    const runtimeErrors = captureRuntimeErrors(page);
    const mockedRequests = await mockWalletDiscovery(page);
    const walletRequests: string[] = [];
    page.on('request', (request) => {
      if (/\/wallet-(core|ui)-[^/]+\.js$/.test(request.url())) walletRequests.push(request.url());
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    expect(walletRequests).toEqual([]);

    await expect(
      page.getByRole('heading', { name: 'Verify Discord server membership on Linea', level: 1 }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Connect wallet' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Connect Discord' })).toBeDisabled();

    await page.getByRole('button', { name: 'Connect wallet' }).click();
    await expect(page.locator('appkit-button')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('body')).not.toHaveText('');
    await expect.poll(() => mockedRequests.length).toBeGreaterThan(0);
    expect(
      mockedRequests.every(
        ({ url, status }) => url.startsWith('https://api.web3modal.org/') && status === 200,
      ),
    ).toBe(true);
    expect(runtimeErrors).toEqual([]);
  });

  test('does not start Discord OAuth before a wallet is connected', async ({ page }) => {
    const runtimeErrors = captureRuntimeErrors(page);
    await mockWalletDiscovery(page);

    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Connect Discord' })).toBeDisabled();
    expect(new URL(page.url()).searchParams.has('state')).toBe(false);
    expect(runtimeErrors).toEqual([]);
  });
});

test('runtime monitor detects an unexpected application exception', async ({ page }) => {
  const errors = captureRuntimeErrors(page);
  await mockWalletDiscovery(page);
  await page.goto('/');
  await page.evaluate(() => {
    setTimeout(() => {
      throw new Error('deliberate-regression-probe');
    }, 0);
  });
  await expect
    .poll(() => errors.some((error) => error.includes('deliberate-regression-probe')))
    .toBe(true);
  expect(errors.filter((error) => !error.includes('deliberate-regression-probe'))).toEqual([]);
});

test('runtime monitor detects a missing first-party asset', async ({ page }) => {
  const errors = captureRuntimeErrors(page);
  await mockWalletDiscovery(page);
  await page.route('**/assets/regression-probe.js', (route) =>
    route.fulfill({ status: 404, body: 'Not found' }),
  );
  await page.goto('/');
  await page.evaluate(() => fetch('/assets/regression-probe.js'));
  await expect
    .poll(() =>
      errors.some(
        (error) => error.includes('404') && error.includes('/assets/regression-probe.js'),
      ),
    )
    .toBe(true);
  expect(errors.filter((error) => !error.includes('/assets/regression-probe.js'))).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('serves the prerendered landing screen', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: 'Verify Discord server membership on Linea', level: 1 }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Connect Discord' })).toBeVisible();
    await expect(page.locator('body')).not.toContainText('Loading');
  });
});
