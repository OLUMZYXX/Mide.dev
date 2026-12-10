// @ts-check
const { test, expect } = require('@playwright/test')

const projects = [
  { slug: 'cloovapay', name: 'Cloovapay' },
  { slug: 'mealora', name: 'Mealora' },
  { slug: 'crosspost', name: 'Cross-Post' },
  { slug: 'fastbyte', name: 'FastByte' },
  { slug: 'autosave', name: 'AutoSave' },
  { slug: 'dg-studios', name: 'DG Studios' },
]

test.describe('content is static, so it shows before any script runs', () => {
  test.use({ javaScriptEnabled: false })

  test('home page HTML already contains hero, projects and experience', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Frontend & mobile engineer')
    for (const p of projects) {
      await expect(page.getByRole('heading', { level: 3, name: p.name, exact: true })).toBeVisible()
    }
    await expect(page.getByRole('heading', { name: 'Lead Engineer, Cloovapay' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Frontend Engineer, Orokolabs Limited' })).toBeVisible()
  })

  test('mobile menu opens without JavaScript', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only')
    await page.goto('/')
    await page.locator('summary[aria-label="Open menu"]').click()
    await expect(page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Resume' })).toBeVisible()
  })
})

test('home page makes no API or GitHub requests and logs no errors', async ({ page }) => {
  const external = []
  const errors = []
  page.on('request', (r) => {
    const url = r.url()
    if (url.includes('api.github.com') || url.includes('/api/')) external.push(url)
  })
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/', { waitUntil: 'networkidle' })
  expect(external).toEqual([])
  expect(errors).toEqual([])
})

test('every image on the home page loads', async ({ page }) => {
  await page.goto('/')
  // Scroll through so lazy images load
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
  })
  await page.waitForLoadState('networkidle')
  const broken = await page.$$eval('img', (imgs) => imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.alt || i.src))
  expect(broken).toEqual([])
})

test('nav links jump to sections', async ({ page, isMobile }) => {
  await page.goto('/')
  if (isMobile) {
    await page.locator('summary[aria-label="Open menu"]').click()
    await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Experience' }).click()
  } else {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Experience' }).click()
  }
  await expect(page).toHaveURL(/#experience$/)
  await expect(page.getByRole('heading', { name: 'Experience', exact: true })).toBeInViewport()
})

for (const [i, p] of projects.entries()) {
  test(`case study: ${p.name}`, async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: `${p.name} case study` }).click()
    await expect(page).toHaveURL(`/work/${p.slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(p.name)
    await expect(page.getByRole('heading', { name: 'What I built' })).toBeVisible()
    await expect(page).toHaveTitle(new RegExp(p.name))
    const next = projects[(i + 1) % projects.length]
    await page.getByRole('link', { name: `Next: ${next.name} →` }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(next.name)
  })
}

test('unknown case study shows the 404 page', async ({ page }) => {
  const res = await page.goto('/work/does-not-exist')
  expect(res?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})

test('all three CVs download as PDFs', async ({ page, request }) => {
  await page.goto('/resume')
  const hrefs = await page.locator('a[download][href$=".pdf"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
  expect(hrefs).toHaveLength(3)
  for (const href of hrefs) {
    const res = await request.get(href)
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('application/pdf')
  }
})

test('Cloovapay is shown as a past role (2024 – 2026), matching the CV', async ({ page }) => {
  for (const path of ['/', '/resume', '/work/cloovapay']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    const text = await page.locator('body').innerText()
    expect(text, `on ${path}`).toContain('2024 – 2026')
    expect(text, `on ${path}`).not.toMatch(/2024 – Present|lead engineering on Cloovapay|I lead development/i)
  }
})

test('skills include testing and CI/CD tools on home and resume', async ({ page }) => {
  for (const path of ['/', '/resume']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    for (const t of ['Playwright', 'GitHub Actions', 'Husky', 'EAS Build', 'Jest']) {
      await expect(page.getByText(t, { exact: false }).first(), `${t} on ${path}`).toBeVisible()
    }
  }
})

test('about section tells the story and is linked from the nav', async ({ page, isMobile }) => {
  await page.goto('/')
  const about = page.locator('#about')
  await expect(about.getByRole('heading', { name: 'About' })).toBeVisible()
  for (const t of ['Geology', 'Orokolabs', 'Cloovapay', 'FastByte', 'Mealora']) await expect(about).toContainText(t)
  if (!isMobile) {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL(/#about$/)
  }
})

test('nav scrolls smoothly, highlights the section and the mobile menu closes after a tap', async ({ page, isMobile }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  if (isMobile) await page.locator('summary[aria-label="Open menu"]').click()
  const nav = page.getByRole('navigation', { name: isMobile ? 'Mobile' : 'Main' })
  await nav.getByRole('link', { name: 'Experience' }).click()
  // Smooth scroll: part-way there shortly after the click, not an instant jump.
  const early = await page.evaluate(() => scrollY)
  const target = await page.evaluate(() => document.getElementById('experience').getBoundingClientRect().top + scrollY - 64)
  expect(early).toBeLessThan(target - 50)
  await expect.poll(() => page.evaluate(() => Math.abs(document.getElementById('experience').getBoundingClientRect().top - 64))).toBeLessThan(4)
  await expect(page).toHaveURL(/#experience$/)
  if (isMobile) {
    await expect(page.locator('details')).not.toHaveAttribute('open', '')
    await page.locator('summary[aria-label="Open menu"]').click()
  }
  await expect(nav.getByRole('link', { name: 'Experience' })).toHaveAttribute('aria-current', 'true')
})

test('resume page lists experience, projects and education', async ({ page }) => {
  await page.goto('/resume')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Olumide Akinwumi')
  await expect(page.getByRole('heading', { name: 'Lead Engineer, Cloovapay' })).toBeVisible()
  await expect(page.getByText('B.Sc. Geology')).toBeVisible()
  await expect(page.getByText('National Youth Service Corps (NYSC)')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Mealora' })).toBeVisible()
})

test('banking and stock-trading projects are not on the site', async ({ page }) => {
  const banned = /whitebull|white bull|meridian|ovoh|copy trading|stock|banking|remittance|9 payment|payment service bank|crypto/i
  for (const path of ['/', '/resume', ...projects.map((p) => `/work/${p.slug}`)]) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    const text = await page.locator('body').innerText()
    expect(text, `found on ${path}`).not.toMatch(banned)
  }
})

test('Cloovapay is the first project, and removed projects stay removed', async ({ page }) => {
  await page.goto('/')
  const names = await page.locator('#work article h3').allInnerTexts()
  expect(names).toEqual(projects.map((p) => p.name))
  const text = await page.locator('body').innerText()
  expect(text).not.toMatch(/apple website clone|restaurant website/i)
  await expect(page.getByText('National Youth Service Corps (NYSC)')).toBeVisible()
})

test('old URLs redirect to the new pages', async ({ page }) => {
  await page.goto('/contact')
  await expect(page).toHaveURL(/\/#contact$/)
  await page.goto('/work')
  await expect(page).toHaveURL(/\/#work$/)
  await page.goto('/services/web-development')
  await expect(page).toHaveURL(/\/$/)
})
