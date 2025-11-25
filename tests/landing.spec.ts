import { test, expect } from '@playwright/test';

test('landing page has title and contact form', async ({ page }) => {
    await page.goto('/');

    // Check title
    await expect(page).toHaveTitle(/Webfabrik/);

    // Check Hero section
    await expect(page.getByRole('heading', { name: 'Webfabrik', exact: true })).toBeVisible();
    await expect(page.getByText('Crafting premium digital infrastructures in the dunes of Noordwijk.')).toBeVisible();

    // Check Services section
    await expect(page.getByText('Full Experience Engineering')).toBeVisible();

    // Check Contact Form
    await expect(page.getByLabel('Name')).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Message')).toBeVisible();
});
