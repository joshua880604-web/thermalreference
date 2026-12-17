import {topicsFor} from './topics.mjs'
import {toolbox} from './toolbox.mjs'
import {ntcOhms,responseCurve} from './assets/process.mjs'
import {resistance,temperature,loopPoints} from './assets/platinum.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { articles } from './library.mjs'
import { calculate } from './assets/engineering.mjs'
import { createHash } from 'node:crypto'
import { density, heat, emf, fromEmf, ranges, tcTypes } from './assets/math.mjs'

const origin = new URL(process.env.SITE_ORIGIN || 'https://thermalreference.com').origin
const read = p => fs.readFileSync('dist/' + p,'utf8')
const sitemap = read('sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
const expected = new Set()
const topicPaths=topicsFor(a=>a).map(h=>'topics/'+h.slug+'/')
const calcPaths=toolbox(a=>a,a=>a).ids.map(id=>'calculators/'+id+'/')
for (const prefix of ['/', '/zh/']) {
  for (const path of ['', 'topics/', ...topicPaths, ...calcPaths, 'reference-tables/', 'calculators/', 'about/', ...articles.map(a=>'articles/'+a.slug+'/')]) {
    expected.add(origin + prefix + path)
  }
}
assert.equal(urls.length,expected.size)
assert.deepEqual(new Set(urls),expected)
assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
const titles=new Map(), headings=new Map(), links=new Map()
for (const url of [...expected, origin+'/saved/', origin+'/zh/saved/']) {
  const page = read(new URL(url).pathname.slice(1)+'index.html')
  const data = JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])
  assert.equal(data.url,url)
  if(expected.has(url)){
    assert.doesNotMatch(page,/name="robots"[^>]*noindex/i,url)
    // Only count initial links that work without JS or a search interaction.
    const html=page.replace(/<(template|script)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
    for(const [tag,seen] of [['title',titles],['h1',headings]]){
      const matches=[...html.matchAll(new RegExp('<'+tag+'\\b[^>]*>(.*?)</'+tag+'>','gis'))]
      assert.equal(matches.length,1,url+' '+tag)
      const label=matches[0][1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().toLowerCase()
      assert.ok(label&&!seen.has(label),tag+' conflict on '+url+' and '+seen.get(label))
      seen.set(label,url)
    }
    const targets=new Set([...html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)].map(m=>origin+new URL(m[1],url).pathname))
    links.set(url,targets)
    if([origin+'/',origin+'/zh/'].includes(url)){
      assert.equal(data.hasPart.length,new Set(data.hasPart.map(x=>x.url)).size)
      for(const x of data.hasPart)assert.ok(targets.has(x.url),x.url)
      const root=url.slice(origin.length)
      for(const path of topicPaths)assert.ok(targets.has(url+path),url+path)
      assert.ok([...targets].filter(x=>x.startsWith(origin+root+'calculators/')&&x!==url+'calculators/').length>=8)
    }
  }
  const trail=page.match(/<script id="trail" type="application\/ld\+json">(.+?)<\/script>/s)
  if(!url.endsWith('/saved/') && ![origin+'/',origin+'/zh/'].includes(url)){
    assert.ok(trail,url)
    const crumbs=JSON.parse(trail[1]).itemListElement
    assert.equal(crumbs.at(-1).item,url)
    for(const [i,c] of crumbs.entries()){
      assert.ok(c.name && expected.has(c.item),url)
      assert.equal(c.position,i+1)
    }
  }
  const alt=page.match(/hreflang="zh-Hans" href="([^"]+)"/)[1]
  assert.equal(alt,origin+'/zh/'+new URL(url).pathname.replace(/^\/(zh\/)?/,''))
  for(const item of data.mainEntity?.itemListElement||[]){
    assert.ok(expected.has(item.url)&&page.includes('href="'+new URL(item.url).pathname+'"'),item.url)
  }
  if(data['@type']==='Article'){
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(data.datePublished)&&data.dateModified>=data.datePublished,url)
    assert.ok(sitemap.includes('<loc>'+url+'</loc><lastmod>'+data.dateModified+'</lastmod>'),url)
    assert.ok(data.about.name&&data.author.url&&data.publisher.url&&data.abstract)
    for(const source of data.citation)assert.ok(source.name&&source.publisher.name&&page.includes('href="'+source.url+'"'),url)
  }
  if(/\/calculators\/.+\/$/.test(url)){
    const id=url.split('/').at(-2)
    assert.equal(data['@type'],'WebApplication')
    const cases=[...page.matchAll(/data-example="([^"]+)"/g)]
    assert.equal(cases.length,2)
    const en=data.inLanguage==='en'
    const counterpart=read((en?'':'zh/')+'calculators/index.html')
    const result=html=>html.split('<section class="tool" id="'+id+'"')[1].split('<output')[1].split('</output>')[0]
    assert.equal(result(page),result(counterpart))
    const cards=page.split('class="comparison">')[1].split('</div></div>')[0]
    for(const [,raw] of cases){
      const v=JSON.parse(raw.replaceAll('&quot;','"').replaceAll('&amp;','&'))
      const out=calculate(id,v,(a,b)=>en?a:b)
      assert.ok(!out.error&&cards.includes('<strong>'+out.value+'</strong><small>'+out.detail+'</small>'),url)
    }
  }

  assert.ok(page.includes('<link rel="canonical" href="'+url+'">'),url)
  assert.ok(page.includes('hreflang="zh-Hans"') && page.includes('hreflang="en"'),url)
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length,'Duplicate ID on '+url)
  for (const [,fragment] of page.matchAll(/(?:href="#|aria-labelledby=")([^"]+)"/g)) {
    assert.ok(ids.includes(fragment),'Missing #'+fragment+' on '+url)
  }
  if(url.includes('/articles/')) {
    assert.equal(data['@type'],'Article')
    if(url.endsWith('/digital-temperature-controller/')){
      assert.equal((page.match(/<td>[^<]*<a class="storyLink"/g)||[]).length,2)
    }
    assert.doesNotMatch(page,/\{[a-z0-9-]+(?:\||<)/,'Unparsed story link on '+url)
    for (const [,target] of page.matchAll(/<section class="tool" id="([^"]+)"/g)) {
      const start='<section class="tool" id="'+target+'"'
      const standalone=read((data.inLanguage==='en'?'':'zh/')+'calculators/index.html')
      const example=html=>html.split(start)[1].split('<output')[1].split('</output>')[0]
      assert.equal(example(page),example(standalone),url)
    }
    assert.ok(data.citation.length && page.includes('class="answer"'),url)
  }
  for (const [,rel] of page.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const {pathname,hash}=new URL(rel,url)
    const file=pathname.slice(1)+(pathname.endsWith('/')?'index.html':'')
    assert.ok(fs.existsSync('dist/'+file),rel+' on '+url)
    if (hash) assert.ok(read(file).includes('id="'+hash.slice(1)+'"'),rel+' on '+url)
  }
}
for(const root of [origin+'/',origin+'/zh/']){
  const sameLanguage=url=>expected.has(url)&&url.startsWith(origin+'/zh/')===root.endsWith('/zh/')
  const direct=[...links.get(root)].filter(sameLanguage)
  const reachable=new Set([root,...direct,...direct.flatMap(url=>[...links.get(url)])])
  for(const url of expected)if(sameLanguage(url))assert.ok(reachable.has(url),'Over two clicks from '+root+' to '+url)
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
const run=(id,values)=>calculate(id,values,en=>en)
const program={unit:'°C',start:20,target:180,rate:120,dwell:30}
for(const [change,minutes] of [[{},110],[{rate:240},70],[{dwell:0},80],[{start:180},30],[{unit:'°F',start:68,target:356,rate:216},110],[{start:800,target:650,rate:75,dwell:20},140]]){
 assert.equal(run('ramp-soak',{...program,...change}).value,minutes.toFixed(2)+' min')
}
for(const bad of [{rate:0},{rate:-1},{dwell:-3},{start:180,dwell:0},{start:-274},{unit:'°F',target:-460},{target:NaN}])assert.ok(run('ramp-soak',{...program,...bad}).error)
const waterLoop={flow:12,rho:1,cp:4.18,supply:40,back:43}
for(const [change,power] of [[{},2.508],[{back:37},-2.508],[{back:40},0],[{flow:6},1.254],[{rho:0.8,cp:2},0.96]]){
 assert.equal(run('mold-heat',{...waterLoop,...change}).value,power.toFixed(3)+' kW')
}
for(const bad of [{flow:0},{rho:0},{cp:-1},{supply:-275},{back:NaN}])assert.ok(run('mold-heat',{...waterLoop,...bad}).error)
// A step is measured as a fraction of the difference, including on cooling.
const step={initial:20,final:60,tau:2,fraction:90}
assert.deepEqual(run('thermistor-response',step),{value:'4.605 s',detail:'At 56.00 °C · t90 4.605 s · t95 5.991 s'})
assert.equal(run('thermistor-response',{...step,fraction:95}).value,'5.991 s')
for(const invalid of [{initial:60},{tau:0},{tau:-1},{fraction:0},{fraction:100},{fraction:101},{final:-274},{tau:NaN}]){
 assert.ok(run('thermistor-response',{...step,...invalid}).error)
}
for(const v of [step,{...step,initial:60,final:20},{...step,tau:0.01,fraction:99.9}]){
 const curve=responseCurve(v)
 assert.deepEqual(curve[0],[0,v.initial,0])
 assert.ok(curve.length>=101)
 assert.ok(curve.some(([s,c,f])=>Math.abs(f-v.fraction)<1e-8&&Math.abs(c-v.initial-v.fraction/100*(v.final-v.initial))<1e-8))
 for(const [i,[s,c,f]] of curve.entries()){
  if(i)assert.ok(s>curve[i-1][0])
  assert.ok(Math.abs(c-(v.final+(v.initial-v.final)*Math.exp(-s/v.tau)))<1e-9)
  assert.ok(Math.abs(f-100*(1-Math.exp(-s/v.tau)))<1e-9)
 }
}

// Check linear current scaling independently of the Pt100 curve.
const loop={low:-50,high:150,scale:'mA',x:12}
assert.equal(run('temperature-loop',loop).value,'50.000 °C')
for (const [low,high] of [[-50,150],[200,0],[-200,850]]){
 const values={low,high}
 const points=loopPoints(values)
 assert.equal(points.length,5)
 for(const [n,[pct,i,c,r]] of points.entries()){
   assert.equal(pct,n*25)
   assert.equal(i,4+4*n)
   assert.equal(c,low+(high-low)*n/4)
   assert.equal(r,resistance(c))
   assert.equal(run('temperature-loop',{...values,scale:'mA',x:i}).value,c.toFixed(3)+' °C')
   assert.equal(run('temperature-loop',{...values,scale:'°C',x:c}).value,i.toFixed(3)+' mA')
 }
}
for(const bad of [{x:3.9},{x:21},{low:150},{high:851},{low:-201},{scale:'°C',x:151}])assert.ok(run('temperature-loop',{...loop,...bad}).error)
const ratio={sensor:'Pt100',rt:69.25275,refV:1250,refR:2500}
for(const v of [ratio,{...ratio,rt:55.4022,refV:1000},{...ratio,sensor:'Pt1000',rt:692.5275}])assert.equal(run('rtd-ratio',v).value,'100.000 °C')
assert.equal(run('rtd-ratio',{...ratio,rt:50}).value,'0.000 °C')
for (const bad of [{rt:0},{rt:-1},{refR:0},{refV:0},{rt:500}])assert.ok(run('rtd-ratio',{...ratio,...bad}).error)

const cartridge={w:200,d:9.93,l:100,endA:9.5,endB:6.4}
const tank={mass:20,cp:4.18,rise:40,min:30,metal:5,metalCp:0.5,loss:0.3,hold:1.6}
assert.equal(run('heat-up',tank).value,'2.213 kW')
assert.equal(run('heat-up',{...tank,hold:2.8}).value,'2.800 kW')
assert.ok(run('heat-up',{...tank,min:0}).error)
assert.equal(run('cartridge-density',cartridge).value,'7.62 W/cm² · 49.18 W/in²')
assert.ok(run('cartridge-density',{...cartridge,l:15.9}).error)
assert.equal(run('element-resistance',{volts:240,w:3000,applied:208}).value,'19.200 Ω')
assert.ok(run('element-resistance',{volts:0,w:3000,applied:208}).error)
assert.deepEqual(run('temperature-error',{reading:100.8,standard:100.1}),{value:'Error +0.700 °C',detail:'Correction −0.700 °C'})
assert.equal(run('thermocouple-output',{type:'K',tip:100,ref:25}).value,'3.096 mV')
assert.equal(run('thermocouple-output',{type:'K',tip:0,ref:25}).value,'-1.000 mV')
assert.ok(run('thermocouple-output',{type:'T',tip:500,ref:25}).error)
assert.equal(run('cold-junction',{type:'J',ref:0,mv:emf('K',100)}).value,'78.32 °C')
assert.equal(run('cold-junction',{type:'K',ref:0,mv:emf('J',100)}).value,'128.54 °C')
assert.equal(density(200,9.93,84.1).toFixed(2),'7.62')
assert.equal(heat(50,4.18,40,30).toFixed(2),'4.64')
assert.equal((emf('K',100)-emf('K',50)+emf('K',25)).toFixed(3),'3.073')
// SHA-256 of comma-joined three-decimal mV at 1 °C steps, ascending in temperature.
// https://its90.nist.gov/downloadFiles/type_<letter>.tab.txt, duplicates at decade boundaries removed.
const nistColumns={
 K:'54408e73d1442abb1d4c31b192ef0bc511c1baf2be857e24ceea3548a597d34b',
 J:'dfa09cb6d5cfc4f3a0b9eb6f2bd92a86a85bcd59c21c9c5a89ecd92aba602787',
 T:'bda728cbd99a8f5bf5932f20ca987b33e47a5fee78db912a69f64ae37df53d03',
 E:'a6abda18c643ad7d9e4a0c14004648f65118e0c277f8df79211190090cbc2d19',
 N:'323cd5aa2d96a4ff09572fc5ce99766b21ffaba73340624d79677bc93594925c',
 R:'c5fc3506d35914b53f8a31c85c34b2e18e2e12b9f9d09396bed41f51e7826350',
 S:'20abd37d718987af38157fe260b6327d595e0f34788808f9a4d435c36f33ba8d'
}
const [tcHeader,...tcRows]=read('assets/its90-7.csv').trim().split('\n').map(row=>row.split(','))
assert.deepEqual(tcTypes,Object.keys(nistColumns))
assert.deepEqual(tcHeader,['temperature_C',...tcTypes.map(k=>k+'_mV')])
assert.equal(tcRows.length,2039)
for(const [idx,k] of tcTypes.entries()){
 const [min,max]=ranges[k]
 const volts=tcRows.map((row,i)=>{
  assert.equal(+row[0],i-270)
  const v=row[idx+1],c=i-270
  if(c<min||c>max)assert.equal(v,'')
  else assert.ok(Math.abs(fromEmf(k,emf(k,c))-c)<1e-5,k+' '+c)
  return v
 }).filter(Boolean)
 assert.equal(createHash('sha256').update(volts.join(',')).digest('hex'),nistColumns[k],k)
}
const mismatch={type:'K',input:'J',tip:100,ref:25}
assert.equal(run('tc-mismatch',mismatch).value,'83.46 °C')
assert.equal(run('tc-mismatch',{...mismatch,tip:25}).value,'25.00 °C')
assert.equal(run('tc-mismatch',{...mismatch,tip:300}).value,'230.74 °C')
assert.equal(run('tc-mismatch',{...mismatch,type:'S',input:'R',tip:1200}).value,'1107.25 °C')
assert.equal(run('tc-mismatch',{...mismatch,type:'N',input:'K',tip:800}).value,'692.06 °C')
assert.ok(run('tc-mismatch',{...mismatch,input:'T',tip:1000}).error)
for(const [start,end] of [[0,100],[100,0]])assert.equal(run('tc-sensitivity',{type:'E',start,end}).value,'63.189 µV/°C')
assert.ok(run('tc-sensitivity',{type:'E',start:20,end:20}).error)
assert.equal(read('assets/its90.csv').trim().split('\n').length,1644)
for(const [letter,volts] of [['K','4.096'],['J','5.269'],['T','4.279']]) {
  assert.equal(emf(letter,100).toFixed(3),volts)
}
assert.equal(density(1000,10,500).toFixed(2),'6.37')
assert.equal(heat(20,4.18,40,30).toFixed(3),'1.858')
// Nominal platinum values from the TC Ltd IEC 60751 table (rounded to 0.01 Ω).
for (const [c,r] of [[-200,18.52],[-100,60.26],[0,100],[25,109.73],[100,138.51],[850,390.48]]) {
  assert.equal(+resistance(c).toFixed(2),r)
}
const platinum=read('assets/platinum.csv').trim().split('\n').slice(1)
assert.equal(platinum.length,1051)
for (const [i,line] of platinum.entries()) {
  const [c,f,pt100,pt1000]=line.split(',').map(Number)
  assert.equal(c,i-200)
  assert.equal(f,(c*9+160)/5)
  for(const [r0,r] of [[100,pt100],[1000,pt1000]]) {
    assert.equal(r,+resistance(c,r0).toFixed(6))
    assert.ok(Math.abs(temperature(r,r0)-c)<0.000002)
  }
}
for(const prefix of ['','zh/']){
  const page=read(prefix+'articles/type-j-thermocouple/index.html')
  const entries=page.split('id="chart"')[1].split('</tbody>')[0].matchAll(/<tr><td>(.+?)<\/td><td>(.+?)<\/td><td>(.+?)<\/td><\/tr>/g)
  const points=[...entries]
  assert.equal(points.length,10)
  for(const [,c,f,v] of points){
    assert.equal(+f,+c*9/5+32)
    assert.equal(v,emf('J',+c).toFixed(3))
  }
}
const rt={sensor:'Pt100',temp:0}
assert.equal(run('rtd-converter',{sensor:'Pt100',scale:'°F',x:212}).value,'138.5055 Ω')
assert.equal(run('rtd-converter',{sensor:'Pt1000',scale:'Ω',x:602.5584}).value,'-100.000 °C')
assert.ok(run('rtd-converter',{sensor:'Pt100',scale:'Ω',x:391}).error)
assert.ok(run('rtd-converter',{sensor:'Pt100',scale:'°C',x:-201}).error)
assert.equal(run('lead-error',{...rt,lead1:0.5,lead2:0.5}).value,'+2.560 °C')
assert.ok(run('lead-error',{...rt,lead1:-1,lead2:1}).error)
assert.ok(run('lead-error',{...rt,temp:850,lead1:1,lead2:0}).error)
assert.equal(run('rtd-heating',{...rt,current:0.5,dissipation:2.5}).value,'+0.0100 °C')
assert.ok(run('rtd-heating',{...rt,current:0.5,dissipation:0}).error)
// TI SBAA338A, 100 kΩ at 25 °C, B = 3977 K. Values in kΩ.
for (const [c,r] of [[-25,1469.744],[100,6.849]]) {
  assert.equal(+(ntcOhms(c,100000,3977)/1000).toFixed(3),r)
}
const ntc=read('assets/ntc-10k.csv').trim().split('\n').slice(1)
assert.equal(ntc.length,141)
for (const [i,line] of ntc.entries()) {
  const [c,f,r1,r2]=line.split(',').map(Number)
  assert.equal(c,i-40)
  assert.equal(f,(c*9+160)/5)
  for(const [beta,x] of [[3950,r1],[3977,r2]]) {
    assert.equal(x,+ntcOhms(c,10000,beta).toFixed(3))
    assert.equal(run('ntc-beta',{scale:'Ω',x,r25:10000,beta}).value,c.toFixed(2)+' °C')
    assert.equal(run('ntc-beta',{scale:'°F',x:f,r25:10000,beta}).value,x.toFixed(3)+' Ω')
  }
}
assert.ok(run('ntc-beta',{scale:'Ω',x:0,r25:10000,beta:3950}).error)
assert.ok(run('ntc-beta',{scale:'°C',x:151,r25:10000,beta:3950}).error)
assert.equal(run('ntc-divider',{fixed:10000,ntc:10000,supply:3.3}).value,'1.6500 V')
assert.ok(run('ntc-divider',{fixed:0,ntc:10000,supply:3.3}).error)
const fit=run('well-fit',{unit:'in',bore:0.260,probe:0.250})
assert.equal(fit.value,'0.01000 in')
assert.ok(fit.detail.endsWith('0.00500 in'))
assert.ok(run('well-fit',{unit:'mm',bore:6,probe:6}).error)
assert.deepEqual(run('output-cycle',{cycle:10,percent:80}),{value:'On 8.000 s',detail:'Off 2.000 s'})
assert.ok(run('output-cycle',{cycle:10,percent:101}).error)
assert.ok(run('output-cycle',{cycle:0,percent:35}).error)
// Verify every 20 °C wire row independently of the publishing helper.
const wireTable=read('assets/wire-20c.csv').trim().split('\n').slice(1)
assert.equal(wireTable.length,191)
const grades=[['Nikrothal 80',1.09],['Nikrothal 60',1.11],['Kanthal A-1',1.45]]
for (const [i,line] of wireTable.entries()){
  const [diameter,...values]=line.split(',').map(Number)
  assert.equal(diameter,(10+i)/100)
  assert.equal(values.length,6)
  for(const [j,[grade,rho]] of grades.entries()){
    const perM=rho/(Math.PI*(diameter/2)**2)
    assert.ok(Math.abs(values[j*2]-perM)<=0.0000051)
    assert.ok(Math.abs(values[j*2+1]-perM*0.3048)<=0.0000051)
    const result=run('wire-resistance',{grade,diameter,length:2})
    assert.equal(result.value,(2*perM).toFixed(4)+' Ω')
  }
}
assert.ok(run('wire-resistance',{grade:'Kanthal A-1',diameter:0,length:2}).error)
assert.equal(run('cold-range',{nominal:20,minus:5,plus:10}).value,'19.000 Ω – 22.000 Ω')
assert.ok(run('cold-range',{nominal:20,minus:100,plus:10}).error)
for(const [voltage,watts] of [[12,'88.16'],[24,'110.59']]){
  assert.equal(run('dc-drop',{voltage,rated:120,loop:0.2}).value,watts+' W')
  assert.equal(run('dc-drop',{voltage,rated:120,loop:0}).value,'120.00 W')
}
assert.ok(run('dc-drop',{voltage:24,rated:120,loop:-0.5}).error)
const stageCase={kw:36,volts:480,stages:3,on:2}
assert.deepEqual(run('heater-stages',stageCase),{value:'28.87 A',detail:'24.00 kW · All on 43.30 A'})
for(const [on,amps] of [[0,'0.00'],[1,'14.43'],[3,'43.30']])
 assert.equal(run('heater-stages',{...stageCase,on}).value,amps+' A')
const helixCase={od:8.5,wire:0.5,pitch:2,turns:40}
assert.deepEqual(run('coil-length',helixCase),{value:'1.0085 m',detail:'Mean Ø 8.00 mm · Per turn 25.212 mm'})
assert.equal(run('coil-length',{...helixCase,turns:80}).value,'2.0170 m')
// A developed 3-4-5 triangle per turn, including a partial turn.
assert.equal(run('coil-length',{od:3/Math.PI+0.2,wire:0.2,pitch:4,turns:2.5}).value,'0.0125 m')
const depositCase={dia:10,thick:0.5,k:1,flux:4}
assert.deepEqual(run('scale-drop',depositCase),{value:'19.06 K',detail:'Coated diameter 11.00 mm'})
for(const [params,drop] of [[{thick:0},'0.00'],[{flux:0},'0.00'],[{thick:1},'36.46'],[{k:2},'9.53']])
 assert.equal(run('scale-drop',{...depositCase,...params}).value,drop+' K')
const padCase={width:200,height:100,watts:180,excluded:20}
assert.deepEqual(run('flex-density',padCase),{value:'1.000 W/cm²',detail:'180.00 cm² active · Gross 0.900 W/cm²'})
assert.equal(run('flex-density',{...padCase,excluded:50}).value,'1.200 W/cm²')
assert.equal(run('flex-density',{...padCase,excluded:0}).value,'0.900 W/cm²')
for(const [id,valid,changes] of [
 ['heater-stages',stageCase,[{stages:0},{stages:1.5},{on:-1},{on:2.5},{on:4},{kw:0},{volts:0}]],
 ['coil-length',helixCase,[{wire:0},{od:1},{pitch:0.1},{turns:-1},{od:Infinity}]],
 ['scale-drop',depositCase,[{dia:0},{thick:-1},{flux:-1},{k:0},{k:NaN}]],
 ['flex-density',padCase,[{watts:0},{height:0},{width:-1},{excluded:200},{excluded:201},{excluded:-1}]]
])for(const change of changes)assert.ok(run(id,{...valid,...change}).error,id)
const kilnCase={volts:240,base:24,now:26.4}
assert.deepEqual(run('kiln-power',kilnCase),{value:'2181.8 W',detail:'Baseline 2400.0 W · -9.09%'})
for(const [now,expected] of [[24,'0.00%'],[28.8,'-16.67%'],[20,'+20.00%']])
 assert.ok(run('kiln-power',{...kilnCase,now}).detail.endsWith('· '+expected))
const growthCase={grade:'Kanthal A-1',end:'1000 °C',length:500}
for(const [end,a,b] of [[250,1.265,1.6215],[500,2.88,3.576],[750,5.11,5.84],[1000,7.35,8.428]]){
 for(const [grade,delta] of [['Kanthal A-1',a],['Nikrothal 80',b]]){
  const out=run('wire-growth',{...growthCase,end:end+' °C',grade,length:1000})
  assert.equal(out.value,(2*delta).toFixed(3)+' mm')
  assert.ok(out.detail.endsWith((1000+2*delta).toFixed(3)+' mm'))
 }
}
const beltCase={zone:1.2,speed:3,flux:8}
assert.deepEqual(run('ir-exposure',beltCase),{value:'192.00 kJ/m²',detail:'Time under emitters 24.00 s'})
assert.equal(run('ir-exposure',{...beltCase,speed:6}).value,'96.00 kJ/m²')
assert.equal(run('ir-exposure',{...beltCase,flux:0}).value,'0.00 kJ/m²')
const inlineCase={flow:6,rho:1,cp:4.18,rise:20,loss:0.24}
assert.deepEqual(run('inline-duty',inlineCase),{value:'8.60 kW',detail:'0.100 kg/s · To liquid 8.36 kW'})
assert.equal(run('inline-duty',{...inlineCase,flow:12}).value,'16.96 kW')
assert.equal(run('inline-duty',{...inlineCase,loss:0}).value,'8.36 kW')
for(const [id,valid,changes] of [
 ['kiln-power',kilnCase,[{base:0},{now:-1},{volts:0},{volts:1e200}]],
 ['wire-growth',growthCase,[{grade:'toString'},{end:'900 °C'},{length:0},{length:1e308}]],
 ['ir-exposure',beltCase,[{zone:0},{speed:0},{flux:-1},{zone:NaN}]],
 ['inline-duty',inlineCase,[{flow:0},{rho:-1},{cp:NaN},{rise:0},{loss:-1},{flow:Infinity}]]
])for(const change of changes)assert.ok(run(id,{...valid,...change}).error,id)
const dutyCase={watts:2400,volts:240,duty:35,minutes:30}
assert.deepEqual(run('heater-duty',dutyCase),{value:'840.0 W',detail:'0.420 kWh · Full-on current 10.00 A'})
assert.equal(run('heater-duty',{...dutyCase,duty:0}).value,'0.0 W')
assert.equal(run('heater-duty',{...dutyCase,duty:100}).value,'2400.0 W')
for(const x of [{duty:101},{duty:-1},{volts:0},{watts:0},{minutes:0},{duty:NaN}])assert.ok(run('heater-duty',{...dutyCase,...x}).error)
const niCase={grade:'Nikrothal 80',wireTemp:'800 °C',r20:10,volts:24}
assert.equal(run('nichrome-power',niCase).value,'55.38 W')
assert.equal(run('nichrome-power',{...niCase,grade:'Nikrothal 60'}).value,'52.36 W')
for(const [temp,a,b] of [[20,1,1],[100,1.01,1.02],[200,1.02,1.04],[300,1.03,1.05],[400,1.04,1.06],[500,1.05,1.08],[600,1.04,1.09],[700,1.04,1.09],[800,1.04,1.10],[900,1.04,1.10],[1000,1.05,1.11],[1100,1.06,1.12]]){
 for(const [grade,factor] of [['Nikrothal 80',a],['Nikrothal 60',b]]){
  const result=run('nichrome-power',{...niCase,grade,wireTemp:temp+' °C'})
  assert.equal(result.value,(576/(10*factor)).toFixed(2)+' W')
  assert.ok(result.detail.includes((10*factor).toFixed(3)+' Ω'))
 }
}
for(const x of [{r20:0},{volts:-1},{grade:'toString'},{wireTemp:'850 °C'},{wireTemp:'1200 °C'}])assert.ok(run('nichrome-power',{...niCase,...x}).error)
const irPanel={count:4,watts:650,width:520,height:140}
assert.deepEqual(run('ir-array',irPanel),{value:'35.71 kW/m²',detail:'2.600 kW installed · 0.0728 m²'})
assert.equal(run('ir-array',{...irPanel,height:160}).value,'31.25 kW/m²')
for(const x of [{width:0},{height:-1},{count:1.5},{count:0},{watts:NaN}])assert.ok(run('ir-array',{...irPanel,...x}).error)
const measure={target:60,tol:1,low:59.4,high:61.3}
assert.deepEqual(run('temperature-band',measure),{value:'1.30 °C',detail:'Outside by 0.30 °C · Peak to peak 1.90 °C'})
assert.equal(run('temperature-band',{...measure,high:60.9}).detail,'Inside by 0.10 °C · Peak to peak 1.50 °C')
assert.match(run('temperature-band',{...measure,high:61}).detail,/At the limit/)
assert.match(run('temperature-band',{target:-2,tol:0.1,low:-2.1,high:-1.9}).detail,/At the limit/)
assert.equal(run('temperature-band',{...measure,low:57,high:58}).value,'3.00 °C')
assert.equal(run('temperature-band',{...measure,low:62,high:63}).value,'3.00 °C')
for(const x of [{tol:-1},{low:62},{high:NaN},{target:-273},{low:-274}])assert.ok(run('temperature-band',{...measure,...x}).error)
const tankLevel={length:300,width:200,free:40,displaced:1.2,reserve:15}
assert.deepEqual(run('bath-level',tankLevel),{value:'20.00 mm',detail:'Rise 20.00 mm · Reserve met'})
assert.equal(run('bath-level',{...tankLevel,displaced:1.8}).detail,'Rise 30.00 mm · Below requested reserve')
assert.match(run('bath-level',{...tankLevel,displaced:1.5}).detail,/Reserve met/)
assert.equal(run('bath-level',{...tankLevel,displaced:0}).value,'40.00 mm')
for(const x of [{displaced:2.4},{displaced:3},{displaced:-1},{length:0},{width:-1},{reserve:-1},{free:0},{free:NaN}])assert.ok(run('bath-level',{...tankLevel,...x}).error)
for(const [slug,id,answer] of [
 ['ibc-tote-immersion-heater','drum-time','668.8 min'],
 ['metric-cartridge-heater','cartridge-fit','0.0300 … 0.1500 mm'],
 ['miniature-cartridge-heater','cartridge-fit','0.0254 … 0.1520 mm']
]){
 for(const prefix of ['','zh/']){
  const html=read(prefix+'articles/'+slug+'/index.html')
  const preset=JSON.parse(html.match(/data-example='([^']+)'/)[1])
  assert.equal(run(id,preset).value,answer,slug)
 }
}
const boreLimits={bMin:10,bMax:10.02,hMin:9.88,hMax:9.98}
assert.equal(run('cartridge-fit',boreLimits).value,'0.0200 … 0.1400 mm')
assert.equal(run('cartridge-fit',{bMin:3.175,bMax:3.2,hMin:3.048,hMax:3.1496}).value,'0.0254 … 0.1520 mm')
assert.equal(run('cartridge-fit',{...boreLimits,hMax:10.00001}).value,'-0.00001 … 0.1400 mm')
assert.match(run('cartridge-fit',{...boreLimits,hMax:10.01}).detail,/Possible interference/)
assert.match(run('cartridge-fit',{...boreLimits,hMax:10}).detail,/Zero clearance/)
assert.match(run('cartridge-fit',{...boreLimits,hMin:10.05,hMax:10.08}).detail,/Interference at all limits/)
for(const x of [{bMax:9.9},{hMin:10},{hMin:0},{bMin:NaN}])assert.ok(run('cartridge-fit',{...boreLimits,...x}).error)
const drumBatch={unit:'US gal',volume:40,rho:1,cp:4.18,rise:20,kw:2,loss:0.25}
assert.equal(run('drum-time',drumBatch).value,'120.6 min')
assert.equal(run('drum-time',{...drumBatch,volume:55}).value,'165.8 min')
assert.deepEqual(run('drum-time',{...drumBatch,volume:151.41647136,unit:'L'}),run('drum-time',drumBatch))
for(const x of [{unit:'gal'},{volume:0},{loss:2},{loss:2.5},{loss:-1},{loss:null},{cp:0},{rho:-1},{rise:0},{kw:NaN}])assert.ok(run('drum-time',{...drumBatch,...x}).error)
const bundle={kw:12,count:6,d:10,l:1000}
assert.deepEqual(run('bundle-density',bundle),{value:'6.366 W/cm²',detail:'41.072 W/in² · 1885.0 cm² · 2000.0 W per element'})
assert.equal(run('bundle-density',{...bundle,count:4}).value,'9.549 W/cm²')
assert.equal(run('bundle-density',{...bundle,count:12,kw:24}).value,run('bundle-density',bundle).value)
for(const bad of [{count:0},{count:1.5},{count:-1},{d:0},{l:-2},{kw:NaN},{kw:0},{count:1e20},{d:1e308}])
 assert.ok(run('bundle-density',{...bundle,...bad}).error)
const returnBend={leg:400,radius:30,cold:50,d:10}
assert.deepEqual(run('u-bend',returnBend),{value:'794.25 mm heated',detail:'Total 894.25 mm · Arc 94.25 mm · Outside width 70.00 mm'})
for(const [cold,expected] of [[0,'894.25'],[75,'744.25'],[400,'94.25']])
 assert.equal(run('u-bend',{...returnBend,cold}).value,expected+' mm heated')
for(const bad of [{leg:0},{radius:5},{radius:-2},{d:0},{cold:401},{cold:-1},{cold:NaN},{d:62}])
 assert.ok(run('u-bend',{...returnBend,...bad}).error)
assert.equal(run('air-duty',{rise:40,flow:500}).value,'6.270 kW')
assert.ok(run('air-duty',{rise:40,flow:0}).error)
for(const [units,load] of [['W/in²',30],['W/cm²',30/6.4516]]){
  const area=run('active-area',{watts:3000,load,units})
  assert.equal(area.value,'645.16 cm²')
  assert.ok(area.detail.startsWith('100.00 in²'))
}
assert.ok(run('active-area',{watts:3000,load:0,units:'W/in²'}).error)

console.log('Verified',urls.length,'sitemap URLs, two bookmark pages, local resources and calculations.')
