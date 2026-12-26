import { createHash } from 'node:crypto'
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const SITE = 'https://arcvara.github.io'
const LANGS = ['en', 'ar']
const FONTS = { en: 'inter-latin-wght', ar: 'cairo-arabic-wght' }
const PAGES = ['', 'modules', 'compliance', 'coverage', 'privacy-policy', 'terms', 'data-rights']

// The host sends no security headers of its own, so the policy is written into the page.
// The one inline script of index.html is allowed by its hash.
function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(source) {
        const html = source.replace(/\r\n/g, '\n')
        const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
          .map(([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`)
        const policy = [
          "default-src 'none'",
          `script-src 'self' ${hashes.join(' ')}`,
          "style-src 'self'",
          "img-src 'self' data:",
          "font-src 'self' data:",
          "connect-src 'self'",
          "base-uri 'none'",
          "form-action 'none'",
        ].join('; ')
        return html.replace(
          '<meta charset="UTF-8" />',
          () => `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`,
        )
      },
    },
  }
}

// Writes a copy of index.html for every address, in its language, so that a shared link
// is answered as a real page instead of going through 404.html. Also writes the sitemap and robots.txt.
const address = (lang, path) => `${SITE}/${lang}/${path ? `${path}/` : ''}`

function pagePerAddress() {
  let outDir
  return {
    name: 'page-per-address',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    writeBundle() {
      const html = readFileSync(join(outDir, 'index.html'), 'utf8')
      const assets = readdirSync(join(outDir, 'assets'))
      for (const lang of LANGS) {
        // The main font of the language starts loading with the page, so the text does not move when it arrives.
        const font = assets.find((name) => name.startsWith(FONTS[lang]))
        const text = JSON.parse(readFileSync(`src/i18n/locales/${lang}/translation.json`, 'utf8'))
        for (const path of PAGES) {
          const detail = text[path]?.page
          const title = detail ? `${detail.title} | ArcVara` : text.meta.title
          const description = detail ? detail.lead : text.meta.description
          const page = html
            .replace('<html lang="en">', `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`)
            .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
            .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + description)
            .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + title)
            .replace(/(<meta property="og:description" content=")[^"]*/, (_, start) => start + description)
          const dir = join(outDir, lang, path)
          mkdirSync(dir, { recursive: true })
          const links = [
            `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
            `<link rel="canonical" href="${address(lang, path)}" />`,
            ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${address(l, path)}" />`),
          ]
          writeFileSync(join(dir, 'index.html'), page.replace('</head>', () => `  ${links.join('\n    ')}\n  </head>`))
        }
      }
      const urls = LANGS.flatMap((lang) => PAGES.map((path) => `  <url><loc>${address(lang, path)}</loc></url>`))
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
      )
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), contentSecurityPolicy(), pagePerAddress()],
})
