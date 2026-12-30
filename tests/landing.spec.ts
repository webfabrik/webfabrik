import { test, expect } from '@playwright/test'

test('wisselt tussen Nederlands en Engels', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'nl')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kleine fabriek voor websites en apps')
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL(/\/en\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('A small factory for websites and apps')
  await page.getByRole('link', { name: 'Nederlands' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'nl')
})

for (const path of ['/', '/en/']) {
  test(`${path} past op het scherm en laadt alles van het eigen domein`, async ({ page }) => {
    const outside: string[] = []
    const failed: string[] = []
    page.on('request', (r) => { if (!r.url().startsWith('http://localhost') && !r.url().startsWith('data:')) outside.push(r.url()) })
    page.on('response', (r) => { if (r.status() >= 400) failed.push(r.url()) })
    await page.goto(path)
    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded()
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0)
    }
    const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }))
    expect(scroll).toBeLessThanOrEqual(client)
    expect(outside).toEqual([])
    expect(failed).toEqual([])
  })
}
