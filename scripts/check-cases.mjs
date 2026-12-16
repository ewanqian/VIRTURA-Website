import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {renderCases} from './cases.mjs'

// Read-only gate. The surrounding HTML still owns its galleries, forms and credits.
export function checkCases(root) {
  const read = f => fs.readFileSync(path.join(root, f), 'utf8')
  const doc = JSON.parse(read('data/cases.json'))
  const files = renderCases(root, doc)
  assert.equal(Object.keys(files).length, doc.order.length + 1, 'One detail page per case')
  for (const [file, rendered] of Object.entries(files)) {
    assert.ok(read(file) === rendered, file + ' needs node scripts/cases.mjs --write')
  }
  const cards = [...files['index.html'].matchAll(/<a class="project" data-project="([^"]+)" href="([^"]+)">([\s\S]*?)<\/a>/g)]
  assert.deepEqual(cards.map(m => m[1]), doc.order)
  cards.forEach((card,i) => {
    const c = doc.cases[card[1]]
    const html = files[c.file]
    assert.equal(card[2], c.file)
    assert.ok(card[3].includes('src="'+c.cover+'"'), 'Homepage cover mismatch: '+c.file)
    assert.ok(html.match(/<img [^>]*class="hero-media"[^>]*>/)?.[0].includes('src="../'+c.hero+'"'), 'Hero mismatch: '+c.file)
    const count = [i+1, cards.length].map(n=>String(n).padStart(2,'0')).join(' / ')
    for (const label of ['项目 ', 'Project ']) assert.ok(html.includes(label+count), 'Wrong position on '+c.file)
    const nav = html.match(/<footer class="project-nav">([\s\S]*?)<\/footer>/)[1]
    const expected = [-1,1].map(offset => path.basename(cards[(i+offset+cards.length)%cards.length][2]))
    assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]), expected)
    const media = new Set([c.cover, ...[...html.matchAll(/<img\b[^>]*src="\.\.\/(VIRTURA_WEBSITE_ASSETS\/[^"]+)"/g)].map(m=>m[1])])
    for(const file of media) assert.ok(c.images.includes(file), 'Missing media in '+c.file+' '+file)
  })
  return cards.length
}
