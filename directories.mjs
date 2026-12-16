import {examples} from './examples.mjs'
import {calculate} from './assets/engineering.mjs'

export function directories({hubs,tools,tool,articles,txt,t,icon,esc,origin,page,url,image,crumbs,nav,bib}){
 const bySlug=Object.fromEntries(articles.map(a=>[a.slug,a]))
 const hubPath=h=>'topics/'+h.slug
 const calcPath=id=>'calculators/'+id
 const guidePath=slug=>'articles/'+slug
 const list=entries=>({'@type':'ItemList',numberOfItems:entries.length,itemListElement:entries.map(([name,slug],i)=>({'@type':'ListItem',position:i+1,name,url:origin+url(slug)}))})
 const link=(slug,name)=>`<a href="${url(slug)}">${esc(name)}</a>`
 const pic=h=>`<img width="600" height="300" src="${image(bySlug[h.cover])}" alt="">`
 const lead=(title,intro)=>`<h1>${esc(title)}</h1><p class="lead">${esc(intro)}</p>`
 const count=h=>articles.filter(a=>a.subject===hubs.indexOf(h)).length
 const summary=h=>t(`${count(h)} guides`,`${count(h)} 篇指南`)+' · '+t(`${h.tools.length} ${h.tools.length===1?'calculator':'calculators'}`,`${h.tools.length} 个工具`)
 const title=t('Engineering topics','工程专题')
 const intro=t('Find a guide, check a worked example or open a calculator for your measurement or heating task.','按测量或加热任务选择专题，查询技术指南、计算实例和对应工具。')
 page('topics',title,intro,`<div class="wrap content directory">
  ${crumbs(nav.topics)}${lead(title,intro)}
  <div class="shelves">${hubs.map(h=>`<a class="shelf" href="${url(hubPath(h))}">${pic(h)}<div><small>${summary(h)}</small><h2>${h.name}</h2><p>${h.intro}</p></div></a>`).join('')}</div></div>`,
  null,{mainEntity:list(hubs.map(h=>[h.name,hubPath(h)]))})
 const allIds=hubs.flatMap(h=>h.tools)
 const toolLinks=ids=>ids.map(id=>link(calcPath(id),tools[id][0])).join('')
 const grouped=Object.values(bySlug)
 for(const [idx,h] of hubs.entries()){
  const entries=h.groups.flatMap(([,slugs])=>slugs.split(' '))
  if(entries.length!==count(h)||new Set(entries).size!==entries.length||entries.some(s=>bySlug[s]?.subject!==idx))throw new Error('Incomplete guide grouping '+h.slug)
  const sections=h.groups.map(([name,slugs])=>`<section class="guideGroup"><h2>${name}</h2>${slugs.split(' ').map(slug=>link(guidePath(slug),txt(bySlug[slug].title))).join('')}</section>`)
  const others=hubs.filter(x=>x!==h)
  page(hubPath(h),h.title,h.intro,`<div class="wrap content directory">
  ${crumbs(link('topics',nav.topics)+'<span>/</span>'+h.name)}
  <div class="hubHead"><div><div class="eyebrow">${summary(h)}</div>${lead(h.title,h.intro)}</div>${pic(h)}</div>
  <section class="quick"><h2>${h.example}</h2><p>${h.answer}</p>${link(guidePath(h.source),t('Read the worked example','查看完整算例'))}</section>
  <h2>${nav.calculators}</h2><div class="jump">${toolLinks(h.tools)}</div>
  <div class="groups">${sections.join('')}</div>
  <h2>${t('Other topics','其他专题')}</h2><div class="jump">${others.map(x=>link(hubPath(x),x.name)).join('')}</div></div>`,null,
  {mainEntity:list(entries.map(s=>[txt(bySlug[s].title),guidePath(s)])),image:origin+image(bySlug[h.cover])})
 }
 const demos=examples(t)
 if(new Set(allIds).size!==allIds.length||allIds.length!==Object.keys(tools).length-1)throw new Error('Calculator directory does not match toolbox')
 for(const id of allIds){
  const hub=hubs.find(h=>h.tools.includes(id))
  const [name,slug,help,fields]=tools[id]
  const guide=bySlug[slug]
  const [formula,change,explanation]=demos[id]
  const key=Object.keys(change)[0]
  const field=fields.find(f=>f[0]===key)
  if(!field)throw new Error('Unknown example input '+key)
  const defaults=Object.fromEntries(fields.map(([k,,v])=>[k,v]))
  const unit=Array.isArray(field[3])?'':field[3]||({load:defaults.units,x:defaults.scale}[key]||'')
  const cases=[defaults,{...defaults,...change}].map(values=>{
   const {value,detail,error}=calculate(id,values,t)
   if(error)throw new Error(id+' '+error)
   const input=field[1]+' '+values[key]+' '+unit
   const data=esc(JSON.stringify(values))
   return {input,button:`<button type="button" hidden data-example="${data}">${input}</button>`,
    result:`<div><span>${input}</span><strong>${esc(value)}</strong><small>${esc(detail)}</small></div>`}
  })
  const actions=`<div class="presets"><span>${t('Try','试算')}</span>${cases.map(e=>e.button).join('')}<button type="button" hidden data-copy-result>${icon('copy',15)}${t('Copy result','复制结果')}</button></div>`
  const box=tool(id,'detail').replace('</output>','</output>'+actions)
  const desc=help
  const also=grouped.filter(x=>x.slug!==slug&&x.tool==='calculators#'+id).slice(0,2)
  const path=calcPath(id)
  page(path,name,desc,`<div class="wrap content singleCalc">
  ${crumbs(link('calculators',nav.calculators))}
  <h1>${esc(name)}</h1>${box}
  <h2>${t('Formula and examples','公式与算例')}</h2>
  <div class="formula">${esc(formula)}</div>
  <div class="comparison">${cases.map(e=>e.result).join('')}</div>
  <p>${explanation}</p>
  <section class="guideGroup"><h2>${t('Related guides','相关指南')}</h2>${[guide,...also].map(a=>link(guidePath(a.slug),txt(a.title))).join('')}${link(hubPath(hub),hub.title)}</section>
  <h2>${t('Sources','参考资料')}</h2>${bib(guide.refs)}
  <a class="resourceLink" href="${url('calculators#'+id)}">${icon('calc')}${t('Open in all calculators','在全部计算器中查看')}</a>
  </div>`,null,{'@type':'WebApplication',applicationCategory:'UtilitiesApplication',operatingSystem:'Any',browserRequirements:'JavaScript',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},isBasedOn:origin+url(guidePath(slug)),about:{'@type':'Thing',name:hub.name,url:origin+url(hubPath(hub))}})
 }
 return {toolIndex:allIds.map(id=>link('calculators#'+id,tools[id][0])).join(''),toolList:list(allIds.map(id=>[tools[id][0],calcPath(id)]))}
}
