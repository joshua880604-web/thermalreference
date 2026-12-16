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
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length,'Duplicate ID on '+url)
  for (const [,fragment] of page.matchAll(/(?:href="#|aria-labelledby=")([^"]+)"/g)) {
    assert.ok(ids.includes(fragment),'Missing #'+fragment+' on '+url)
  }
  if(url.includes('/articles/')) {
    assert.equal(data['@type'],'Article')
    assert.ok(data.citation.length && page.includes('class="answer"'),url)
  }
  for (const [,rel] of page.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const p = new URL(rel,url).pathname
    assert.ok(fs.existsSync('dist'+p+(p.endsWith('/')?'index.html':'')),rel+' on '+url)
  }
}
// A language switch preserves the fragment, including a question or figure.
for (const a of articles) {
  const [en,zh] = ['','zh/'].map(prefix=>read(prefix+'articles/'+a.slug+'/index.html'))
  const anchors = html=>[...html.matchAll(/<(?:h2|h3|figcaption) id="([^"]+)"/g)].map(m=>m[1])
  assert.deepEqual(anchors(en),anchors(zh),a.slug)
  for (const html of [en,zh]) {
    if (!html.includes('class="diagram"')) continue
    assert.ok(html.includes('id="faq"') && html.includes('id="question-3"'),a.slug)
    for (const key of a.refs) assert.ok(html.includes('href="#source-'+key+'"'),a.slug+' '+key)
    for(const [,key] of html.matchAll(/<figcaption id="(caption-[^"]+)"/g)) {
      assert.ok(html.includes('aria-labelledby="'+key+'"'),a.slug+' '+key)
    }
  }
}

// Check both published tables against the calculator, including unit conversions.
for (const prefix of ['','zh/']) {
  const html=read(prefix+'articles/type-k-thermocouple/index.html')
  const chart=html.split('id="chart"')[1].split('</tbody>')[0]
  const rows=[...chart.matchAll(/<tr><td>(.+?)<\/td><td>(.+?)<\/td><td>(.+?)<\/td><\/tr>/g)]
  assert.equal(rows.length,11)
  for (const row of rows) {
    const [c,f,mv]=row.slice(1).map(s=>s.replaceAll(',','').replace('−','-'))
    assert.equal(Number(f),Number(c)*9/5+32)
    assert.equal(mv,emf('K',Number(c)).toFixed(3))
  }
}
assert.equal(density(200,9.93,84.1).toFixed(2),'7.62')
assert.equal(heat(50,4.18,40,30).toFixed(2),'4.64')
assert.equal((emf('K',100)-emf('K',50)+emf('K',25)).toFixed(3),'3.073')
assert.equal(read('assets/its90.csv').trim().split('\n').length,1644)
for(const [letter,volts] of [['K','4.096'],['J','5.269'],['T','4.279']]) {
  assert.equal(emf(letter,100).toFixed(3),volts)
}
assert.equal(density(1000,10,500).toFixed(2),'6.37')
assert.equal(heat(20,4.18,40,30).toFixed(3),'1.858')
console.log('Verified',urls.length,'sitemap URLs, two bookmark pages, local resources and calculations.')
