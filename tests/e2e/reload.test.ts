import { expect, test, type Page } from '@playwright/test'

const baseUrl = 'http://localhost:4173'

async function completeFlowUntilResults(page: Page, browserName: string) {
  await page.goto(baseUrl)

  await page.getByRole('button', { name: /start scan/i }).click()

  await expect(
    page.getByRole('heading', {
      name: /what matters more to you while browsing/i,
    }),
  ).toBeVisible()

  await page.getByRole('button', { name: /i prefer more privacy/i }).click()
  await page.getByRole('button', { name: /google/i }).click()
  await page.getByRole('switch', { name: /password manager/i }).click()
  await page.getByRole('switch', { name: /vpn/i }).click()
  await page.getByRole('switch', { name: /ad blocker/i }).click()
  await page.getByRole('button', { name: /continue/i }).click()

  if (browserName === 'chromium') {
    await page.getByRole('button', { name: /^yes$/i }).click()
    await page.getByRole('button', { name: /very important/i }).click()
  }

  await page.getByRole('button', { name: /yes, as much as possible/i }).click()

  await expect(
    page.getByRole('heading', {
      name: /privacy recommendations/i,
    }),
  ).toBeVisible()
}

test('home page survives reload', async ({ page }) => {
  await page.goto(baseUrl)

  await page.reload()

  await expect(page.getByRole('button', { name: /start scan/i })).toBeVisible()
})

test('scan reaches results and restarts when session storage is denied', async ({
  page,
  browserName,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      get() {
        throw new DOMException('Session storage is denied', 'SecurityError')
      },
    })
  })

  await completeFlowUntilResults(page, browserName)
  await expect(page).toHaveURL(`${baseUrl}/results`)

  const visitedPaths: string[] = []
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) visitedPaths.push(new URL(frame.url()).pathname)
  })

  await page.getByRole('button', { name: /run scan again/i }).click()
  await expect(page.getByRole('heading', { name: /what matters more to you/i })).toBeVisible()
  expect(visitedPaths).not.toContain('/scan')
})

test('opening a scan link starts the scan and opens the questions', async ({ page }) => {
  await page.goto(`${baseUrl}/scan`)
  await expect(page).toHaveURL(`${baseUrl}/questions`)
  await expect(
    page.getByRole('heading', {
      name: /what matters more to you while browsing/i,
    }),
  ).toBeVisible()

  await page.reload()
  await expect(page.getByRole('heading', { name: /what matters more to you/i })).toBeVisible()
})


test('questions page restores scan state after reload', async ({ page }) => {
  await page.goto(baseUrl)

  await page.getByRole('button', { name: /start scan/i }).click()

  await expect(
    page.getByRole('heading', {
      name: /what matters more to you while browsing/i,
    }),
  ).toBeVisible()

  await page.reload()

  await expect(page).toHaveURL(`${baseUrl}/questions`)
  await expect(
    page.getByRole('heading', {
      name: /what matters more to you while browsing/i,
    }),
  ).toBeVisible()
})

test('results page restores scan state after reload', async ({
  page,
  browserName,
}) => {
  await completeFlowUntilResults(page, browserName)

  await page.reload()

  await expect(page).toHaveURL(`${baseUrl}/results`)
  await expect(
    page.getByRole('heading', {
      name: /privacy recommendations/i,
    }),
  ).toBeVisible()
})

test('opening a scan link preserves a scan already in progress', async ({ page }) => {
  await page.goto(baseUrl)
  await page.getByRole('button', { name: /start scan/i }).click()
  await page.getByRole('button', { name: /i prefer more privacy/i }).click()

  await page.goto(`${baseUrl}/scan`)

  await expect(page).toHaveURL(`${baseUrl}/questions`)
  await expect(page.getByRole('heading', { name: /which search engine/i })).toBeVisible()
})
