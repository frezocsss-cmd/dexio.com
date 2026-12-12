import fs from 'fs'
import path from 'path'

const files = []
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.name.endsWith('.css')) files.push(full)
  }
}
walk('src/components')
files.push('src/App.css')

let changed = 0
for (const file of files) {
  let source = fs.readFileSync(file, 'utf8')
  const next = source
    .replace(/rgba\(255, 255, 255,/g, 'rgba(var(--white-rgb),')
    .replace(/rgba\(255,255,255,/g, 'rgba(var(--white-rgb),')
    .replace(/color: var\(--green\)/g, 'color: var(--green-text)')
  if (next !== source) {
    fs.writeFileSync(file, next)
    changed += 1
    console.log('updated', file)
  }
}
console.log('files changed:', changed)
