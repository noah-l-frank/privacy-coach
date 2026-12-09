import { expect, test } from '@playwright/test'

test('completes the full privacy coach flow', async ({ page, browserName }) => {
  const visitedPaths: string[] = []
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) visitedPaths.push(new URL(frame.url()).pathname)
  })

  await page.goto('http://localhost:4173')

  await page.getByRole('button', { name: /start scan/i }).click()

  await expect(
    page.getByRole('heading', {
      name: /what matters more to you while browsing/i,
    }),
  ).toBeFocused()
  expect(visitedPaths).not.toContain('/scan')

  await page
    .getByRole('button', {
      name: /i want maximum privacy/i,
    })
    .press('Enter')

  await expect(
    page.getByRole('heading', {
      name: /which search engine do you usually use/i,
    }),
  ).toBeFocused()

  await page
    .getByRole('button', {
      name: /google/i,
    })
    .click()

  await expect(
    page.getByRole('heading', {
      name: /which privacy tools do you use/i,
    }),
  ).toBeVisible()

  await expect(page.getByRole('switch', { name: /password manager/i })).not.toBeChecked()
  await expect(page.getByRole('switch', { name: /vpn/i })).not.toBeChecked()
  await expect(page.getByRole('switch', { name: /ad blocker/i })).not.toBeChecked()
  await expect(page.getByText('Step 3', { exact: true })).toBeVisible()

  await page
    .getByRole('switch', {
      name: /password manager/i,
    })
    .click()

  await page
    .getByRole('switch', {
      name: /vpn/i,
    })
    .click()

  await page
    .getByRole('switch', {
      name: /ad blocker/i,
    })
    .click()

  await page.getByRole('button', { name: /continue/i }).click()
  await expect(page.getByText('Step 4', { exact: true })).toBeVisible()

  if (browserName === 'chromium') {
    await expect(
      page.getByRole('heading', {
        name: /would you be open to trying a different browser/i,
      }),
    ).toBeVisible()

    await page
      .getByRole('button', {
        name: /^yes$/i,
      })
      .click()

    await expect(
      page.getByRole('heading', {
        name: /how important is it that a new browser feels familiar/i,
      }),
    ).toBeVisible()

    await page
      .getByRole('button', {
        name: /very important/i,
      })
      .click()
  }

  await expect(
    page.getByRole('heading', {
      name: /would you like your browser to reduce tracking/i,
    }),
  ).toBeVisible()

  await page
    .getByRole('button', {
      name: /yes, as much as possible/i,
    })
    .click()

  if (browserName === 'chromium') {
    await expect(page.getByText(/reduce cookie and tracking exposure/i)).toBeVisible()
  }

  await expect(page.getByRole('heading', { name: 'Strict privacy profile' })).toBeFocused()

  await expect(page.getByRole('heading', { name: /score deductions/i })).toBeVisible()

  const scoreDeductionsPanel = page.locator('.score-deductions-panel')

  await expect(scoreDeductionsPanel).not.toHaveAttribute('open', '')

  await page.locator('summary').filter({ hasText: /score deductions/i }).click()

  await expect(scoreDeductionsPanel).toHaveAttribute('open', '')

  await expect(
    page.getByRole('heading', {
      name: /privacy recommendations/i,
    }),
  ).toBeVisible()

  await page.getByRole('button', { name: /recommended actions/i }).click()
  const topRecommendation = page.locator('.recommendation-card').first()
  await expect(topRecommendation).toHaveCount(0)

  await page.getByRole('button', { name: /open top recommendation/i }).click()
  await expect(topRecommendation).toBeFocused()
  await expect(topRecommendation.getByRole('heading', { name: /suggested steps/i })).toBeVisible()

  await expect(
    page.getByRole('button', {
      name: /run scan again/i,
    }),
  ).toBeVisible()
})
