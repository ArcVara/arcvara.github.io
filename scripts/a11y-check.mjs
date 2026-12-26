// Accessibility check of the built site with axe-core, in English and Arabic.
// Usage: node scripts/a11y-check.mjs [base URL]   (default http://127.0.0.1:4173)
// Start the built site first: npm run build && npm run preview
// Exits 1 when a page has a violation of WCAG 2.x level A or AA.
import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'

const base = (process.argv[2] || 'http://127.0.0.1:4173').replace(/\/$/, '')
const pages = ['', '/modules', '/compliance', '/coverage', '/privacy-policy', '/terms', '/data-rights']
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

const browser = await chromium.launch()
let failed = 0
for (const lang of ['en', 'ar']) {
  for (const path of pages) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      const context = await browser.newContext({ viewport, reducedMotion: 'reduce' })
      const page = await context.newPage()
      const url = `${base}/${lang}${path}`
      await page.goto(url, { waitUntil: 'networkidle' })
      const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze()
      const where = `${url} at ${viewport.width}px`
      if (violations.length === 0) {
        console.log(`ok    ${where}`)
      } else {
        failed += 1
        console.log(`FAIL  ${where}`)
        for (const v of violations) {
          console.log(`      ${v.impact}: ${v.id} (${v.nodes.length}): ${v.help}`)
          for (const n of v.nodes.slice(0, 3)) console.log(`        ${n.target.join(' ')}`)
        }
      }
      await context.close()
    }
  }
}
await browser.close()
if (failed) {
  console.error(`${failed} page view(s) with accessibility violations`)
  process.exit(1)
}
console.log('No WCAG A or AA violation found by axe-core')
