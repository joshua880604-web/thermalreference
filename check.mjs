import assert from 'node:assert/strict'
import fs from 'node:fs'
import { articles } from './library.mjs'
import { density, heat, emf } from './assets/math.mjs'

const origin = new URL(process.env.SITE_ORIGIN || 'https://thermalreference.com').origin
const read = p => fs.readFileSync('dist/' + p,'utf8')
const sitemap = read('sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
const expected = new Set()
for (const prefix of ['/', '/zh/']) {
  for (const path of ['', 'reference-tables/', 'calculators/', 'about/', ...articles.map(a=>'articles/'+a.slug+'/')]) {
    expected.add(origin + prefix + path)
  }
}
assert.equal(urls.length,expected.size)
assert.deepEqual(new Set(urls),expected)
assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
for (const url of [...expected, origin+'/saved/', origin+'/zh/saved/']) {
  const page = read(new URL(url).pathname.slice(1)+'index.html')
  const data = JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])
  assert.equal(data.url,url)
  assert.ok(page.includes('<link rel="canonical" href="'+url+'">'),url)
  assert.ok(page.includes('hreflang="zh-Hans"') && page.includes('hreflang="en"'),url)
  if(url.includes('/articles/')) {
    assert.equal(data['@type'],'Article')
    assert.ok(data.citation.length && page.includes('class="answer"'),url)
  }
  for (const [,rel] of page.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const p = new URL(rel,url).pathname
    assert.ok(fs.existsSync('dist'+p+(p.endsWith('/')?'index.html':'')),rel+' on '+url)
  }
}
assert.equal(read('assets/its90.csv').trim().split('\n').length,1644)
for(const [letter,volts] of [['K','4.096'],['J','5.269'],['T','4.279']]) {
  assert.equal(emf(letter,100).toFixed(3),volts)
}
assert.equal(density(1000,10,500).toFixed(2),'6.37')
assert.equal(heat(20,4.18,40,30).toFixed(3),'1.858')
console.log('Verified',urls.length,'sitemap URLs, two bookmark pages, local resources and calculations.')
