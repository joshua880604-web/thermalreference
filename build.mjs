import {tpUI,writeTpCSV,exportTp} from "./tp-ui.mjs"
import {mxUI,writeMxCSV,exportMx} from "./mx-ui.mjs"
import {txUI,writeTxCSV,exportTx} from './tx-ui.mjs'
import {tubeUI,writeTubeCSV,exportTube} from './tube-ui.mjs'
import {accuracyUI,makeCSV,exportAccuracy} from './accuracy-ui.mjs'
import {noiseChart,noiseModel,noiseLog} from './noise-ui.mjs'
import {measured,model,logger} from './response-ui.mjs'
import {sheathBlock,sheathLink,sheathPair} from './sheath-ui.mjs'
import {errorBlock,errorLink} from './error-ui.mjs'
import {lifeBlock,lifeLink} from './life-ui.mjs'
import {driftBlock,driftButton,offline} from './drift-markup.mjs'
import {topicsFor} from './topics.mjs'
import {directories} from './directories.mjs'
import {wireRows} from './assets/heaters.mjs'
import {ntcOhms} from './assets/process.mjs'
import fs from 'node:fs'
import {articles,sources} from './library.mjs'
import {resistance} from './assets/platinum.mjs'
import {figure,thumbnail} from './diagrams.mjs'
import {toolbox} from './toolbox.mjs'
import {emf,tcTypes} from './assets/math.mjs'
const origin = new URL(process.env.SITE_ORIGIN || 'https://thermalreference.com').origin
if (!origin.startsWith('https://')) throw new Error('SITE_ORIGIN must use HTTPS')
// Only the generated dist directory is deployed. Rebuild it from source on each run.
fs.rmSync('dist', { recursive: true, force: true })
fs.cpSync('assets', 'dist/assets', { recursive: true })
makeCSV()
writeTubeCSV()
writeMxCSV()
writeTpCSV()
writeTxCSV()
fs.writeFileSync('dist/assets/tc-errors.js','(()=>{\n'+fs.readFileSync('assets/math.mjs','utf8').replace(/^export /gm,'')+'\n'+fs.readFileSync('error-client.js','utf8')+'\n})()')
fs.writeFileSync('dist/assets/tc-noise.js','(()=>{\n'+fs.readFileSync('assets/math.mjs','utf8').replace(/^export /gm,'')+'\n'+fs.readFileSync('noise-client.js','utf8')+'\n})()')
const initialDate='2026-12-16'
const modifiedPages=new Map()
const revisions={
 '':'2026-12-25',topics:'2026-12-25',calculators:'2026-12-17',
 'topics/electric-heaters':'2026-12-18','topics/thermocouples':'2026-12-25',
 'calculators/heater-stages':'2026-12-17',
 'calculators/coil-length':'2026-12-17',
 'calculators/scale-drop':'2026-12-17',
 'calculators/flex-density':'2026-12-17',
 'calculators/kiln-power':'2026-12-17','calculators/ir-exposure':'2026-12-17',
 'calculators/wire-growth':'2026-12-17','calculators/inline-duty':'2026-12-17',
 'topics/pid-control':'2026-12-17','calculators/heater-duty':'2026-12-17',
 'calculators/nichrome-power':'2026-12-17','calculators/ir-array':'2026-12-17',
 'calculators/temperature-band':'2026-12-17','calculators/bath-level':'2026-12-17',
 'calculators/cartridge-fit':'2026-12-17','calculators/drum-time':'2026-12-17',
 'calculators/bundle-density':'2026-12-17','calculators/u-bend':'2026-12-17'
}
const articleDate=a=>a.modified??a.published??initialDate
const day=(date,lang)=>new Date(date+'T00:00:00Z').toLocaleDateString(lang?'zh-CN':'en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})
const iconPaths={
 bookmark:'<path d="M6 4a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 4v17l-6-4-6 4z"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c-5.5 5-5.5 14 0 19 5.5-5 5.5-14 0-19Z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.8M3 12h.8M3 19h.8"/>',
 thermo:'<path d="M9 13.5V5a3 3 0 0 1 6 0v8.5a4.8 4.8 0 1 1-6 0Z"/><path d="M12 10v7M18 5h2M18 9h1"/><circle cx="12" cy="17" r="1.3"/>',
 heat:'<path d="M5 21c6-7-5-9 1-18M11.5 21c6-7-5-9 1-18M18 21c6-7-5-9 1-18"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 check:'<path d="m4 12 5 5L20 6"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16H3V3h13v1"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 4v16"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.5M12 11h.5M16 11h.5M8 15h.5M12 15h.5M16 15v4M8 19h.5M12 19h.5"/>',
 download:'<path d="M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5"/>'
}
const icon=(k,n=20)=>`<svg class="ico i-${k}" aria-hidden="true" width="${n}" height="${n}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconPaths[k]}</svg>`
const mark=`<svg width="38" height="40" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 40" fill="#f05223"><path d="M15.9 1.4c1.2 7.4-12.8 13.7-12.8 23.1 0 6.7 4.6 12.1 10.8 13.7C3.8 24 29.3 16 15.9 1.4Z"/><path d="M24.6 6.4c4.4 11.2-11.8 16.7-9.9 26.3.5 2.6 2.1 4.7 4.4 6C15.3 27.4 40.4 20 24.6 6.4Z"/><path d="M33.9 18c-.5 8.4-12.3 12.2-11.7 20.4C32.8 36.8 38.5 27.2 33.9 18Z"/></svg>`
fs.writeFileSync('dist/assets/logo.svg',mark)
const save=(file,data)=>{fs.mkdirSync('dist/'+file.substring(0,file.lastIndexOf('/')),{recursive:true});fs.writeFileSync('dist/'+file,data)}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
// Related article ordering is independent of the home page selection.
const relatedOrder=['type-t-thermocouple','type-r-vs-type-s-thermocouple','type-k-thermocouple-wiring','type-e-thermocouple','type-n-thermocouple','thermocouple-failure-symptoms','electric-kiln-temperature-controller','mold-temperature-controller','digital-temperature-controller','pid-oven-temperature-controller','band-heater-temperature-controller','dual-pt100','pt100-output-signal','rtd-thermowell','fast-response-thermistor','thermistor-assembly','thermistor-symbol','nichrome-wire-resistance','dc-cartridge-heater','oil-immersion-heater','10k-thermistor-chart','thermowell','pid-temperature-controller','rtd-wiring','thermocouple-connectors','pt100-resistance-chart','thermocouple-wire-color-code','thermocouple-calibration','heating-element-resistance','thermocouple-vs-rtd','cartridge-heater-watt-density','how-to-test-a-thermocouple','type-k-j-t-thermocouples','immersion-heater-sizing','thermocouple-junction-types','type-k-thermocouple','immersion-heater','thermocouple-extension-wire','cartridge-heater-mounting','thermocouple-millivolts']
const ranked=slug=>relatedOrder.includes(slug)?relatedOrder.indexOf(slug):relatedOrder.length
const libraryOrder=[...articles].sort((a,b)=>ranked(a.slug)-ranked(b.slug))
const spotlight=[
 'type-k-j-t-thermocouples','tubular-heater-watt-density','pt100-resistance-chart',
 'type-k-thermocouple','immersion-heater-sizing','rtd-wiring',
 'thermocouple-wire-color-code','cartridge-heater-watt-density','heating-element-resistance',
 '10k-thermistor-chart','thermowell','pid-temperature-controller'
].map(slug=>articles.find(a=>a.slug===slug))
const remaining=libraryOrder.filter(a=>!spotlight.includes(a))
const latest=[...articles].reverse().filter(a=>!spotlight.includes(a))
 .sort((a,b)=>articleDate(b).localeCompare(articleDate(a))).slice(0,4)
const homeTools=['thermocouple-output','cold-junction','rtd-converter','watt-density','cartridge-density',
 'element-resistance','heat-up','ntc-beta','well-fit','ramp-soak']
// Prefer guides that cross-reference one another, then fill the row from the same topic.
function relatedTo(a){
 const mentions=(a,b)=>a.body[0].includes('{'+b.slug+'|')
 const relevance=b=>2*Number(mentions(a,b))+Number(mentions(b,a))
 return libraryOrder.filter(b=>b!==a&&b.subject===a.subject).sort((b,c)=>relevance(c)-relevance(b)).slice(0,3)
}
const paths=[]
const wireData=wireRows()
save('assets/wire-20c.csv',['diameter_mm,Nikrothal80_ohm_m,Nikrothal80_ohm_ft,Nikrothal60_ohm_m,Nikrothal60_ohm_ft,KanthalA1_ohm_m,KanthalA1_ohm_ft',...wireData.map(row=>row.join(','))].join('\n'))
const ntcRow=c=>[c,(c*9+160)/5,...[3950,3977].map(b=>ntcOhms(c,10000,b).toFixed(3))]
save('assets/ntc-10k.csv',['temperature_C,temperature_F,estimated_ohm_B3950K,estimated_ohm_B3977K',...Array.from({length:141},(_,i)=>ntcRow(i-40).join(','))].join('\n'))
const chartRow=c=>[c,(c*1.8+32).toFixed(1),...([100,1000].map(r0=>resistance(c,r0).toFixed(6)))]
save('assets/platinum.csv',['temperature_C,temperature_F,Pt100_ohm,Pt1000_ohm',...Array.from({length:1051},(_,i)=>chartRow(i-200).join(','))].join('\n'))
for (const lang of [0,1]) {
 const t=(a,b)=>lang?b:a, txt=a=>a[lang], prefix=t('/','/zh/'), url=(slug='')=>prefix+slug.replace(/^[^#?]+/,v=>v.replace(/\/?$/,'/')), locale=t('en','zh-Hans'), alt=t('/zh/','/')
 const image=a=>a.visual?'/assets/'+a.visual+(lang?'-zh':'')+'.svg':'/assets/guide-'+a.img+'.webp'
 for (const a of articles)if(a.visual)save(image(a).slice(1),thumbnail(a.visual,t))
 const hubs=topicsFor(t), topics=hubs.map(h=>h.name), hubPath=i=>'topics/'+hubs[i].slug, kinds=[t('Selection guide','选型指南'),t('Calculation','计算方法'),t('Fundamentals','基础原理')]
 const nav={'':t('Knowledge Base','知识库'),topics:t('Topics','专题'),'reference-tables':t('Reference Tables','分度表'),'calculators':t('Calculators','计算器'),'about':t('About','关于本站')}
 const saved=t('Saved','收藏'),brand=`<a href="${url()}" class="brand"><img src="/assets/logo.svg" alt="" width="38" height="40">ThermalIndex</a>`
 function page(path,title,desc,html,a,extra={}){
 const hub=a?hubs[a.subject]:null
 const parent=path.split('/')[0]
 const hierarchy=a?['','topics',hubPath(a.subject),path]:path.includes('/')?['',parent,path]:['',path]
 const crumbsData=hierarchy.map((part,i)=>({'@type':'ListItem',position:i+1,name:part===path?title:nav[part]||hub?.name,item:origin+url(part)}))
 const trail=!path||path==='saved'?'':`<script id="trail" type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbsData})}</script>`
 const full=origin+url(path), active=a?'topics':parent, localPath=url(path).slice(prefix.length)
 const meta={'@context':'https://schema.org','@type':a?'Article':path==='about'?'AboutPage':path==='reference-tables'?'WebPage':'CollectionPage',name:title,url:full,inLanguage:locale,description:desc}
 Object.assign(meta,{'@id':a?full+'#article':full,isPartOf:{'@type':'WebSite',name:'ThermalIndex',url:origin+url('')},...extra})
 if(a) Object.assign(meta,{publisher:{'@type':'Organization',name:'ThermalIndex',url:origin+url('about'),logo:origin+'/assets/logo.svg'},about:{'@type':'Thing',name:hub.name,url:origin+url(hubPath(a.subject))},abstract:desc,headline:title,image:origin+image(a),datePublished:a.published??initialDate,dateModified:articleDate(a),author:{'@type':'Organization',name:'ThermalIndex',url:origin+url('about')},citation:a.refs.map(k=>({'@type':'CreativeWork',name:sources[k][1],url:sources[k][2],publisher:{'@type':'Organization',name:sources[k][0]}})),mainEntityOfPage:full,articleSection:topics[a.subject]})
 if(!path)meta.hasPart=[...spotlight,...latest].map(x=>({'@type':'Article',headline:txt(x.title),url:origin+url('articles/'+x.slug)}))
 const links=Object.entries(nav).map(([slug,name])=>`<a href="${url(slug)}" ${slug===active?'aria-current="page"':''}>${name}</a>`).join('')
 save(url(path).slice(1)+'index.html',`<!DOCTYPE html>
<html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | ThermalIndex</title><meta name="description" content="${esc(desc)}">${path==="saved"?'<meta name="robots" content="noindex">':""}
<link rel="canonical" href="${full}"><link rel="alternate" hreflang="en" href="${origin}/${localPath}"><link rel="alternate" hreflang="zh-Hans" href="${origin}/zh/${localPath}"><link rel="alternate" hreflang="x-default" href="${origin}/${localPath}">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="${a?'article':'website'}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${full}"><meta property="og:image" content="${meta.image||origin+'/assets/hero.webp'}">
<link rel="icon" href="/assets/logo.svg"><link rel="preload" href="/assets/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">${a?.slug==="thermopile-vs-thermocouple"?'<link rel="stylesheet" href="/assets/tp-guide.css">':""}${a?.slug==="max6675-vs-max31855-vs-max31856"?'<link rel="stylesheet" href="/assets/mx-guide.css">':""}${a?.slug==="thermocouple-transmitter"?'<link rel="stylesheet" href="/assets/tx-guide.css">':""}${a?.slug==="thermocouple-protection-tubes"?'<link rel="stylesheet" href="/assets/tube-guide.css">':""}${a?.slug==="thermocouple-accuracy"?'<link rel="stylesheet" href="/assets/accuracy.css">':""}<script type="application/ld+json">${JSON.stringify(meta)}</script>${trail}<script type="module" src="/assets/site.mjs"></script></head>
<body><a class="skip" href="#main">${t('Skip to content','跳到正文')}</a>
<header class="header"><div class="wrap bar">${brand}<nav id="nav" aria-label="${t('Main','主导航')}">${links}</nav>
<div class="utility"><a class="saved" href="${url('saved')}" ${path==='saved'?'aria-current="page"':''} aria-label="${saved}">${icon('bookmark',19)}<span>${saved}</span><b hidden id="count"></b></a>
<div class="languages"><button id="lang" aria-expanded="false" aria-label="${t('Language','语言')}" aria-controls="langMenu">${icon('globe',19)}${t('EN','中文')}${icon('down',15)}</button>
<div id="langMenu" hidden><a lang="en" href="/${localPath}">English ${t(icon('check',16),'')}</a><a lang="zh-Hans" href="/zh/${localPath}">简体中文 ${t('',icon('check',16))}</a></div></div>
<button id="menu" aria-label="${t('Navigation','导航')}" aria-expanded="false" aria-controls="nav">${icon('menu',23)}</button></div>
</div></header><main id="main">${html}</main>
<footer><div class="wrap foot">${brand}<a href="${url('about')}#sources">${t('Sources & methodology','参考资料与编写方法')}</a><a href="${url('about')}#usage">${t('Use of this site','使用说明')}</a><span>© 2026 ThermalIndex</span></div></footer>
<div role="status" class="toast" hidden></div></body></html>`)
 paths.push(full)
 modifiedPages.set(full,a?articleDate(a):revisions[path]??initialDate)
 }
 function bib(keys,linked=false){return `<ol class="refs">${keys.map(k=>`<li id="source-${k}"><a href="${sources[k][2]}" target="_blank" rel="noopener"><b>${sources[k][0]}</b> · ${sources[k][1]}</a>${linked?` <a class="backRef" href="#cite-${k}" aria-label="${t('Back to first citation','返回首处引用')} ${keys.indexOf(k)+1}">↩</a>`:''}</li>`).join('')}</ol>`}
 const markBtn=(a)=>`<button type="button" class="save" aria-pressed="false" data-save="${a.slug}" aria-label="${t('Save','收藏')} ${txt(a.title)}" title="${t('Save article','收藏文章')}">${icon('bookmark',18)}</button>`
 const tag=(a)=>`<div class="meta"><span class="topic t${a.subject}">${icon(a.subject===1?'heat':'thermo',16)}${topics[a.subject]}</span><span class="dot"></span>${kinds[a.kind]}</div>`
 const cards=(items)=>items.map((a,i)=>`<article class="card" data-id="${a.slug}" data-topic="${a.subject}" data-terms="${esc(a.tags+' '+a.title.join(' ')+' '+a.body.flatMap(b=>b.split('\n').filter(l=>l.startsWith('? '))).join(' '))}">
 <div class="picture"><img width="762" height="506" src="${image(a)}" alt="" ${i>2?'loading="lazy"':''}></div>${markBtn(a)}
 <div class="caption">${tag(a)}<h3><a href="${url('articles/'+a.slug)}">${txt(a.title)}</a></h3><p>${txt(a.intro)}</p></div></article>`).join('')
 const hero=`<section class="hero"><div class="wrap heroInner"><div class="heroText">
 <div class="eyebrow">${t('Engineering Knowledge Base','工业热工知识库')}</div>
 <h1>${t('Temperature<br>Sensors <em>&amp;</em> Heaters','温度传感器 <em>与</em> 加热器')}</h1>
 <p>${t('Practical guides, reference data, and calculators for industrial temperature sensing and electric heating.','为工业测温与电加热提供选型指南、参考数据和实用计算工具。')}</p>
 <form class="search" role="search" action="#library">${icon('search',22)}<input id="q" type="search" autocomplete="off" name="q" aria-label="${t('Search the knowledge base','搜索知识库')}" placeholder="${t('Search guides and tools…','搜索指南和计算器…')}"><button class="primary">${t('Search','搜索')}</button></form>
 <div class="popular">${t('Popular','热门搜索')}<span>${[t('Type K','K 型'),t('Watt density','表面功率密度'),'Pt100'].map(q=>`<a data-query="${q}" href="?q=${encodeURIComponent(q)}#library">${q}</a>`).join('')}</span></div>
 </div>
 <div class="product"><img width="1536" height="1024" src="/assets/hero.webp" fetchpriority="high" alt="${t('Steel thermocouple probe above a U-shaped tubular heating element','不锈钢热电偶探头与 U 形加热管')}">
 <svg viewBox="0 0 600 400" aria-hidden="true"><path d="M232 101 179 48H61M371 248l62 63h116"/><g><circle cx="232" cy="101" r="5"/><circle cx="371" cy="248" r="5"/></g></svg>
 <span class="label one">${t('Thermocouple','热电偶')}</span><span class="label two">${t('Tubular heater','管状加热器')}</span></div>
 </div></section>`
 const switches=`<div class="views"><button aria-pressed="true" data-view="grid" title="${t('Grid view','网格显示')}" aria-label="${t('Grid view','网格显示')}">${icon('grid',19)}</button><button aria-pressed="false" data-view="list" title="${t('List view','列表显示')}" aria-label="${t('List view','列表显示')}">${icon('list',21)}</button></div>`
 const {names:toolNames,ids:toolIds,render:tool,tools}=toolbox(t,url)
 const articleTitle=t('Featured guides','精选指南')
 const browse=t(`All ${articles.length} guides`,`全部 ${articles.length} 篇指南`)
 const homeNav=`<nav class="filters" id="homeNav" aria-label="${nav.topics}">
 <a class="filter browse" href="${url('topics')}">${browse}</a>
 ${topics.map((name,i)=>`<a class="filter" href="${url(hubPath(i))}">${name}</a>`).join('')}</nav>`
 const homeResources=`<div class="wrap homeResources">
 <section><h2>${nav.calculators}</h2><div class="toolLinks">${homeTools.map(id=>`<a href="${url('calculators/'+id)}">${icon('calc',17)}${esc(tools[id][0])}</a>`).join('')}</div>
 <a class="moreLink" href="${url('calculators')}">${t(`All ${toolIds.length} calculators`,`全部 ${toolIds.length} 个计算器`)} →</a></section>
 <section><h2>${t('Latest guides','最新指南')}</h2>
 ${latest.map(a=>`<a class="recent" href="${url('articles/'+a.slug)}"><time datetime="${articleDate(a)}">${day(articleDate(a),lang)}</time>${esc(txt(a.title))}</a>`).join('')}
 <a class="moreLink" href="${url('topics')}">${t('Browse by topic','按专题浏览')} →</a></section></div>`
 function library(s=false){return `<section id="library" class="wrap library" data-mode="${s?'saved':'all'}"><div class="toolbar">
 ${s?`<h1>${t('Saved articles','收藏的文章')}</h1>`:`<h2 id="explore">${articleTitle}</h2>${homeNav}<div class="filters" id="searchFilters" hidden>${[t('All articles','全部文章'),...topics].map((name,i)=>`<button class="filter" data-filter="${i-1}" aria-pressed="${!i}">${name}</button>`).join('')}</div>`}
 ${switches}</div>${s?`<p>${t('Bookmarks are stored in this browser.','收藏保存在当前浏览器中。')}</p>`:''}
 ${s?'':`<a class="moreLink" id="showFeatured" href="${url()}#library" hidden>← ${articleTitle}</a>`}
 <div id="results" hidden><span aria-live="polite"></span><button id="clear">${icon('close',16)}${t('Clear search','清除搜索')}</button></div>
 <div class="toolsFound" hidden></div>
 <div class="cards" id="cards"${s?' hidden':''}>${cards(s?libraryOrder:spotlight)}</div>
 ${s?`<noscript>${t('Enable JavaScript to view bookmarks saved in this browser.','请启用 JavaScript 查看保存在当前浏览器中的收藏。')}</noscript>`:`<template id="moreCards">${cards(remaining)}</template>
 <a class="outline browse" href="${url('topics')}">${browse} →</a>`}
 <div class="empty" hidden>${icon(s?'bookmark':'search',36)}<h3>${s?t('No saved articles yet','暂无收藏'):t('No matches found','未找到匹配内容')}</h3><p>${s?t('Use the bookmark on any article to save it here.','点击文章上的书签图标即可收藏。'):t('Try a shorter term or choose another topic.','试试更短的关键词或其他分类。')}</p><a class="outline" href="${url()}#library">${articleTitle}</a></div>
 </section>`}
 page('',t('Temperature Sensors, PID Control & Electric Heaters','温度传感器、PID 温控与电加热器'),t('Explore thermocouple, RTD, thermistor, thermowell, PID and heater guides with sources, ITS-90 reference tables and practical calculators.','查阅有据可查的铂电阻、热敏电阻、热电偶、保护套管、PID 与电加热技术指南、ITS-90 分度表与计算器。'),hero+library()+homeResources)
 page('saved',saved,t('Your bookmarked ThermalIndex articles.','你收藏的 ThermalIndex 文章。'),library(true))

 const crumbs=last=>`<div class="crumb"><a href="${url()}">${nav['']}</a><span>/</span>${last}</div>`
 const inner=(path,title,intro)=>`<div class="wrap content">${crumbs(nav[path])}<h1>${title}</h1><p class="lead">${intro}</p>`
 const table=(cells)=>`<div class="tableWrap"><table><thead><tr>${cells[0].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${cells.slice(1).map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
 // Article text uses numbered citations, {article-slug|label}, named sections,
 // diagrams and questions. Everything remains readable with JavaScript disabled.
 function markup(a){
  const seen=new Set()
  const inline=s=>esc(s)
   .replace(/\{([a-z0-9-]+(?:#[a-z0-9-]+)?)\|([^}]+)\}/g,(_,slug,label)=>`<a class="storyLink" href="${url('articles/'+slug)}">${label}</a>`)
   .replace(/\[(\d+)\]/g,(_,k)=>{
     if(!a.refs[k-1]) throw new Error('Invalid source in '+a.slug)
     const anchor=seen.has(k)?'':` id="cite-${a.refs[k-1]}"`
     seen.add(k)
     return `<sup><a href="#source-${a.refs[k-1]}"${anchor}>[${k}]</a></sup>`
   })
  let parts=[], tab=[], q=0
  for(const line of [...txt(a.body).split('\n'),'']){
   if(line.startsWith('|')){
    // A story link inside a cell contains its own separator.
    const cells=line.slice(1).split(/\|(?![^|{}]*\})/).map(inline)
    if(tab.length&&cells.length!==tab[0].length)throw new Error('Uneven table row in '+a.slug+' '+line)
    tab.push(cells)
    continue
   }
   if(tab.length){parts.push(table(tab));tab=[]}
   if(!line) continue
   const text=line.slice(2)
   if(line.startsWith("!tp-"))parts.push(tpUI(line.slice(4),t))
   else if(line.startsWith("!mx-"))parts.push(mxUI(line.slice(4),t))
   else if(line.startsWith("!tx-"))parts.push(txUI(line.slice(4),t))
   else if(line.startsWith('!tube-'))parts.push(tubeUI(line.slice(6),t))
   else if(line.startsWith('!acc-'))parts.push(accuracyUI(line.slice(5),t))
   else if(line==='!nchart')parts.push(noiseChart(t))
   else if(line==='!nmodel')parts.push(noiseModel(t))
   else if(line==='!nlog')parts.push(noiseLog(t))
   else if(line==='!response')parts.push(measured(t))
   else if(line==='!readlog')parts.push(logger(t))
   else if(line==='!tau')parts.push(model(t))
   else if(line==='!sheath')parts.push(sheathBlock(t))
   else if(line==='!pitphotos')parts.push(sheathPair(t))
   else if(line.startsWith('!shell '))parts.push(sheathLink(line.slice(7),t))
   else if(line==='!errors')parts.push(errorBlock(t))
   else if(line.startsWith('!jump '))parts.push(errorLink(line.slice(6),t))
   else if(line==='!heater-life')parts.push(lifeBlock(t))
   else if(line.startsWith('!case '))parts.push(lifeLink(line.slice(6),t))
   else if(line==='!drift')parts.push(driftBlock(t))
   else if(line.startsWith('!view '))parts.push(driftButton(line.slice(6),t))
   else if(line==='!platinum-chart')parts.push(platinumChart())
   else if(line==='!wire-chart')parts.push(`<div class="tableHead"><strong>${t('20 °C · Ω/m','20 °C · Ω/m')}</strong><a class="outline" href="/assets/wire-20c.csv" download>${icon('download',17)}${t('Ω/m & Ω/ft CSV','Ω/m 与 Ω/ft 数据表')}</a></div>`+
     table([['mm','NiCr 80','NiCr 60','A-1'],...wireData.filter((_,i)=>[0,5,10,15,20,30,40,50,70,90,110,140,190].includes(i)).map(([d,a,,b,,c])=>[d,...[a,b,c].map(v=>(+v).toFixed(3))])]))
   else if(line==='!ntc-chart')parts.push(`<div class="tableHead"><strong>${t('10 kΩ estimates','10 kΩ 估算值')}</strong><a class="outline" href="/assets/ntc-10k.csv" download>${icon('download',17)}${t('1 °C CSV','1 °C 数据表')}</a></div>`+
     table([['°C','°F','3950 K (Ω)','3977 K (Ω)'],...[-40,-20,0,10,20,25,30,40,50,60,75,85,100].map(c=>ntcRow(c).map((v,i)=>i<2?v:(+v).toFixed(1)))]))
   else if(line.startsWith('# ')){
    const [id,label]=text.split('|')
    parts.push(label ? `<h2 id="${id}">${esc(label)}</h2>` : `<h2>${esc(text)}</h2>`)
   }else if(line.startsWith('! ')) parts.push(tool(text,true,a.slug))
   else if(line.startsWith('@ ')){
    const divider=text.indexOf('|')
    if(divider<1)throw new Error('Missing figure caption in '+a.slug)
    parts.push(figure(text.slice(0,divider),t,inline(text.slice(divider+1))))
   }else if(line.startsWith('? ')) parts.push(`<h3 id="question-${++q}">${esc(text)}</h3>`)
   else if(line.startsWith('= ')) parts.push(`<div class="formula">${esc(text)}</div>`)
   else parts.push('<p>'+inline(line)+'</p>')
  }
  return parts.join('\n')
 }
 function platinumChart(){
  const points=[-200,-150,-100,-50,-20,0,20,25,37,50,75,100,150,200,250,300,400,500,600,650,750,850]
  return `<div class="tableHead"><strong>${t('Nominal resistance','标称电阻')}</strong><a class="outline" href="/assets/platinum.csv" download>${icon('download',17)}${t('1 °C CSV','1 °C 数据表')}</a></div>`+
    table([['°C','°F','Pt100 (Ω)','Pt1000 (Ω)'],...points.map(c=>chartRow(c).map((n,i)=>i<2?Number(n):n.replace(/0{1,4}$/,'')))])
 }
 const refHeader=t('Sources','参考资料')
 for (const a of articles){
  const headline=txt(a.title)
  const sections=txt(a.body).split('\n').filter(s=>s.startsWith('# ')&&s.includes('|')).map(s=>s.slice(2).split('|'))
  const index=sections.length?`<nav class="storyNav" aria-label="${t('On this page','本页目录')}">${sections.map(([id,label])=>`<a href="#${id}">${id==='faq'?t('FAQ','常见问题'):esc(label)}</a>`).join('')}</nav>`:''
  page('articles/'+a.slug,headline,txt(a.intro),`<article class="wrap story">
  ${crumbs(`<a href="${url('topics')}">${nav.topics}</a><span>/</span><a href="${url(hubPath(a.subject))}">${topics[a.subject]}</a>`)}
  <div class="articleHead">${tag(a)}<h1>${headline}</h1><div class="byline"><div><a href="${url('about')}">ThermalIndex</a> · ${t('Updated ','更新于 ')+day(articleDate(a),lang)}</div>
  <div class="actions">${markBtn(a)}<button id="copy">${icon('copy',17)}${t('Copy citation','复制引文')}</button></div></div></div>
  <p class="answer">${txt(a.intro)}</p>${a.visual||a.slug==="thermopile-vs-thermocouple"||a.slug==="max6675-vs-max31855-vs-max31856"||a.slug==='thermocouple-transmitter'||a.slug==='thermocouple-protection-tubes'||a.slug==='thermocouple-accuracy'||a.slug==='thermocouple-noise'||a.slug==='thermocouple-response-time'||a.slug==='tubular-heater-sheath-failure'||a.slug==='thermocouple-measurement-errors'||a.slug==='tubular-heater-watt-density-vs-service-life'||a.slug==='type-k-vs-type-n-thermocouple-drift'?'':a.slug==='type-k-j-t-thermocouples'?`<figure id="plug-colors" class="plugKey"><img class="leadPhoto" src="/assets/guide-0.webp" alt="${t('Miniature plugs, black at the back, blue in the middle and yellow at the front','从左后到右前依次为黑色、蓝色和黄色微型插头')}" width="762" height="506"><figcaption><div><strong>${t('ANSI plug colors','ANSI 插头色标')}</strong><span>${t('From left to right','从左到右')}</span></div><div class="plugTypes">${[['#18222e','J','Black','黑色'],['#0063b7','T','Blue','蓝色'],['#ffce19','K','Yellow','黄色']].map(([color,k,en,zh])=>`<b><i style="background:${color}"></i>${t('Type '+k,k+' 型')} <span>${t(en,zh)}</span></b>`).join('')}</div>${t('IEC uses green for K and brown for T. Confirm the type and polarity from the markings on the plug and the probe documentation.','IEC 色标中，K 型为绿色，T 型为棕色。接线前请对照探头资料，核实分度号和极性。')} <a class="storyLink" href="${esc(sources.CC[2])}">${t('OMEGA color chart','色标来源')}</a></figcaption></figure>`:`<img class="leadPhoto" src="/assets/guide-${a.img}.webp" alt="${a.alt?esc(txt(a.alt)):''}" width="762" height="506">`}${index}
  ${markup(a)}<a class="resourceLink" href="${url(a.tool.replace('calculators#','calculators/'))}">${icon(a.tool.includes('calc')?'calc':'table',23)}${toolNames[a.tool]}</a><h2>${refHeader}</h2>${bib(a.refs,true)}</article>
  <aside class="wrap related"><h2>${t('Related articles','相关文章')}</h2><div class="cards">${cards(relatedTo(a))}</div></aside>`,a)
  if(a.slug==='tubular-heater-watt-density-vs-service-life')save('assets/heater-life-'+t('en','zh')+'.html',offline(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang,'heater-life','heater-life'))
  if(a.slug==='thermocouple-measurement-errors')save('assets/tc-errors-'+t('en','zh')+'.html',offline(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang,'tc-errors','tc-errors'))
  if(a.slug==='thermocouple-response-time')save('assets/tc-response-'+t('en','zh')+'.html',offline(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang,'tc-response','tc-response'))
  if(a.slug==='thermocouple-accuracy')save('assets/tc-accuracy-'+t('en','zh')+'.html',exportAccuracy(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang))
  if(a.slug==='thermocouple-protection-tubes')save('assets/tc-tubes-'+t('en','zh')+'.html',exportTube(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang))
  if(a.slug==='max6675-vs-max31855-vs-max31856')save('assets/max-compare-'+t('en','zh')+'.html',exportMx(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang))
  if(a.slug==='thermopile-vs-thermocouple')save('assets/thermopile-'+t('en','zh')+'.html',exportTp(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang))
  if(a.slug==='thermocouple-transmitter')save('assets/tc-transmitter-'+t('en','zh')+'.html',exportTx(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang))
  if(a.slug==='thermocouple-noise')save('assets/tc-noise-'+t('en','zh')+'.html',offline(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang,'tc-noise','tc-noise'))
  if(a.slug==='tubular-heater-sheath-failure')save('assets/sheath-failure-'+t('en','zh')+'.html',offline(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang,'sheath-failure','sheath-failure'))
  if(a.slug==='type-k-vs-type-n-thermocouple-drift')save('assets/k-n-drift-'+t('en','zh')+'.html',offline(fs.readFileSync('dist'+url('articles/'+a.slug)+'index.html','utf8'),!lang))
 }
 const tableTitle=toolNames['reference-tables'],tableDesc=t('Look up Type K, J, T, E, N, R and S thermoelectric voltages in millivolts, using the ITS-90 reference functions and a 0 °C reference junction.','按 ITS-90 参考函数查询 K、J、T、E、N、R、S 型热电偶的热电势，参考端为 0 °C，单位为毫伏。')

 const temps=[-270,-210,-200,-150,-100,-50,0,25,50,75,100,125,150,175,200,250,300,350,400,450,500,550,600,650,700,750,760,800,850,900,950,1000,1050,1100,1150,1200,1250,1300,1350,1372,1400,1500,1600,1700,1768,1768.1]
 page('reference-tables',tableTitle,tableDesc,inner('reference-tables',tableTitle,tableDesc)+`<a class="resourceLink" href="${url('articles/pt100-resistance-chart')}#table">${icon('table')}${t('Pt100 & Pt1000 resistance table and CSV','Pt100 与 Pt1000 电阻表及 CSV 下载')}</a><a class="resourceLink" href="${url('articles/10k-thermistor-chart')}#table">${icon('table')}${t('10 kΩ NTC chart and CSV','10 kΩ 热敏电阻表及 CSV 下载')}</a><a class="resourceLink" href="${url('articles/nichrome-wire-resistance')}#table">${icon('table')}${t('NiCr & FeCrAl wire resistance chart and CSV','镍铬与铁铬铝电阻丝对照表及 CSV 下载')}</a>${tool('lookup')}
 <div class="tableHead"><h2>${t('Selected ITS-90 values','ITS-90 分度表节选')}</h2><a class="outline" href="/assets/its90-7.csv" download>${icon('download',17)}${t('1 °C CSV','1 °C 数据表')}</a></div>
 <p>${t('A dash marks a value outside the reference function. Check the operating limits of the assembled sensor separately.','横线表示超出参考函数范围。成品传感器的工作温度范围需要单独核对。')}</p>
 <div class="tcGrid">${table([[t('Temp.','温度')+' °C',...tcTypes.map(k=>k+' (mV)')],...temps.map(v=>[v,...tcTypes.map(k=>Number.isNaN(emf(k,v))?'—':emf(k,v).toFixed(3))])])}</div>
 <a class="textlink" href="/assets/its90.csv" download>${t('Original K, J and T CSV','原版 K、J、T 型 CSV')}</a>
 <div class="jump">${['tc-sensitivity','tc-mismatch','cold-junction'].map(id=>`<a href="${url('calculators/'+id)}">${toolNames['calculators#'+id]}</a>`).join('')}</div>
 <h2>${refHeader}</h2>${bib(['M','N'])}<a href="${url('articles/type-k-j-t-thermocouples')}" class="resourceLink">${icon('thermo')}${txt(articles[0].title)}</a></div>`)
 const {toolIndex,toolList}=directories({hubs,tools,tool,articles,txt,t,icon,esc,origin,page,url,image,crumbs,nav,bib})
 const calTitle=t('Engineering calculators','工程计算器'), calDesc=t('Change any input to recalculate. Each tool includes the assumptions behind its result.','修改数值即可重新计算。每项工具均列出计算所依据的假设。')
 page('calculators',calTitle,calDesc,inner('calculators',calTitle,calDesc)+`<div class="jump">${toolIndex}</div>
 ${toolIds.map(id=>tool(id)).join('')}
 <h2>${refHeader}</h2>${bib(['SK','C321','REG','OMEC','TR10','XTR','TDK','RT','M','E','Q','FIT','CR','EU','N80','N60','A1','FW','NTM','TT','W1','omtech'])}</div>`,null,{mainEntity:toolList})
 const about=t('About ThermalIndex','关于 ThermalIndex'),desc=t('ThermalIndex is a bilingual engineering library for people selecting temperature sensors and electric tubular heaters.','ThermalIndex 是一个中英双语工程知识库，为温度传感器及管状电加热元件的选型与使用提供参考。')
 page('about',about,desc,inner('about',about,desc)+`<h2 id="sources">${t('Sources & methodology','参考资料与编写方法')}</h2>
 <p>${t('Reference voltages are calculated from the equations in NIST Monograph 175. Sensor explanations draw on instrumentation literature. Heater calculations use published manufacturer equations with the units and active dimensions shown. Worked examples use illustrative inputs.','分度表电压由 NIST 第 175 号专著的参考方程计算得到。测量原理参考仪表技术资料。加热器算例采用厂商公布的公式，注明单位和有效尺寸，输入参数用于演示。')}</p>
 <p>${t('Each article links its evidence to a numbered source. English and Chinese pages share the same examples and references. Article dates indicate when the text was last revised.','每篇文章通过编号链接标明依据，中英文版本采用相同的算例与出处。文章日期标明正文最近修订的时间。')}</p>
 ${bib(Object.keys(sources))}
 <h2 id="usage">${t('Use of this site','使用说明')}</h2>
 <p>${t('This edition uses AI-assisted writing, translation and illustrative images. Images are conceptual. Verify ratings, wiring, installation and safety requirements against your equipment documentation and a qualified engineer’s review. No independent engineering review or product certification is claimed.','本版文字和翻译由 AI 辅助完成，配图为 AI 生成的示意图。额定值、接线、安装和安全要求须结合设备资料并由合格工程师复核。本站内容尚未经独立工程审核，不构成产品认证。')}</p>
 <p>${t('Saved articles and the preferred layout use local browser storage. Calculations run on your device.','收藏和显示方式保存在本地浏览器中，所有计算均在设备端完成。')}</p></div>`)
}
save('assets/its90.csv','temperature_C,K_mV,J_mV,T_mV\n'+Array.from({length:1643},(_,i)=>[i-270,...['K','J','T'].map(k=>Number.isNaN(emf(k,i-270))?'':emf(k,i-270).toFixed(3))].join(',')).join('\n'))
save('assets/its90-7.csv',['temperature_C',...tcTypes.map(k=>k+'_mV')].join(',')+'\n'+
 Array.from({length:2039},(_,i)=>[i-270,...tcTypes.map(k=>Number.isNaN(emf(k,i-270))?'':emf(k,i-270).toFixed(3))].join(',')).join('\n'))
save('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.filter(u=>!u.endsWith('/saved/')).map(u=>`<url><loc>${u}</loc><lastmod>${modifiedPages.get(u)}</lastmod></url>`).join('\n')+'\n</urlset>')
save('robots.txt',`User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`)
save('404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | ThermalIndex</title><link rel="stylesheet" href="/assets/site.css"><div class="wrap content"><h1>Page not found</h1><p><a class="textlink" href="/">ThermalIndex · Knowledge Base</a></p><p><a class="textlink" href="/zh/">ThermalIndex · 中文知识库</a></p></div></html>')
console.log('Built',paths.length,'pages')
