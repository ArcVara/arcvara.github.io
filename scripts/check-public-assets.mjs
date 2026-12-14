// Fails when a file in public/ is not referenced by index.html or by anything under src/.
// The build copies public/ as it is, so the unused-code check cannot see these files.
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

// Served by the host itself for unknown paths, so nothing in the site links to it.
const SERVED_BY_HOST = ['404.html']

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]
  )

const sources = ['index.html', ...walk('src').filter((file) => /\.(jsx?|css|json|html)$/.test(file))]
  .map((file) => readFileSync(file, 'utf8'))
  .join('\n')

const unused = walk('public')
  .map((file) => relative('public', file).replaceAll('\\', '/'))
  .filter((file) => !SERVED_BY_HOST.includes(file) && !sources.includes(file))

if (unused.length > 0) {
  console.error(`Unused files in public/ (${unused.length}):`)
  for (const file of unused) console.error(`  public/${file}`)
  process.exit(1)
}
console.log('public/: every file is referenced.')
