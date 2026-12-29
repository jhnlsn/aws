import assert from 'node:assert/strict';
import test from 'node:test';
import { chromium } from 'playwright-core';

test('the ECS diagram works offline and renders tooltip data as text', async (t) => {
  const browser = await chromium.launch(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: 'chrome' });
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('request', request => {
    if (/^https?:/.test(request.url())) errors.push(request.url());
  });
  await page.goto(new URL('../aws-ecs-diagram.html', import.meta.url).href);
  assert.deepEqual(errors, []);
  assert.equal(await page.locator('script[src], link[rel="stylesheet"]').count(), 0);

  const diagram = page.getByRole('img', { name: 'AWS ECS architecture diagram' });
  assert.ok(await diagram.isVisible());
  const broken = await diagram.evaluate(svg => {
    const ids = Array.from(svg.querySelectorAll('use'), use => use.getAttribute('href'));
    return ids.filter(id => !id?.startsWith('#') || !document.getElementById(id.slice(1)));
  });
  assert.deepEqual(broken, []);

  const client = diagram.locator('[data-title="End Users"]');
  const tooltip = page.locator('#tt');
  await client.hover();
  assert.ok(await page.locator('#tt.show').isVisible());
  assert.equal(await tooltip.locator('strong').textContent(), 'End Users');
  assert.match(await tooltip.textContent(), /HTTPS clients/);
  await page.mouse.move(0, 0);
  assert.equal(await page.locator('#tt.show').count(), 0);

  await client.evaluate(el => { el.dataset.tip = '<em>literal</em>'; });
  await client.hover();
  assert.equal(await tooltip.textContent(), 'End Users<em>literal</em>');
  assert.deepEqual(errors, []);
});
