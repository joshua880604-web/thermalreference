import {emf,ranges,density,heat} from './math.mjs'
const one=(s,el=document)=>el.querySelector(s), all=(s,el=document)=>[...el.querySelectorAll(s)]
const zh=document.documentElement.lang.startsWith('zh'), t=(a,b)=>zh?b:a
const base=t('/','/zh/')
function get(key,def){try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}}
function set(key,val){try{localStorage.setItem(key,JSON.stringify(val));return true}catch{return false}}
let timer
function toast(msg){let box=one('.toast');box.textContent=msg;box.hidden=false;clearTimeout(timer);timer=setTimeout(()=>box.hidden=true,2500)}
const lang=one('#lang'),nav=one('#menu')
function closeMenus(){for(let b of [nav,lang])b.setAttribute('aria-expanded','false');one('#langMenu').hidden=true;one('#nav').classList.remove('open')}
function updateLinks(){all('#langMenu a').forEach(link=>{link.hash=location.hash;link.search=location.search})}
document.addEventListener('click',e=>{
 let btn=e.target.closest('#lang,#menu')
 if(e.target.closest('#langMenu a'))return
 const wasOpen=btn?.getAttribute('aria-expanded')==='true'
 closeMenus()
 if(btn&&!wasOpen){btn.setAttribute('aria-expanded','true');if(btn===lang){updateLinks();one('#langMenu').hidden=false}else one('#nav').classList.add('open')}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus();if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)&&one('#q')){e.preventDefault();one('#q').focus()}})
let saved=new Set(get('bookmarks',[]))
const lib=one('#library'), isSaved=lib?.dataset.mode==='saved'
function drawSaved(){
 const count=one('#count')
 count.textContent=saved.size;count.hidden=!saved.size
 for(const b of all('[data-save]')){
 const active=saved.has(b.dataset.save), heading=b.closest('.card')?.querySelector('h3')||one('h1')
 b.setAttribute('aria-pressed',active)
 b.title=active?t('Remove bookmark','取消收藏'):t('Save article','收藏文章')
 b.setAttribute('aria-label',b.title+' '+heading.textContent)
 }
 if(isSaved){all('[data-id]').forEach(card=>card.hidden=!saved.has(card.dataset.id));one('.empty').hidden=!!one('[data-id]:not([hidden])')}
}
for (const btn of all('[data-save]'))btn.onclick=()=>{
 const id=btn.dataset.save,old=saved.has(id)
 old?saved.delete(id):saved.add(id)
 const ok=set('bookmarks',[...saved])
 drawSaved()
 toast(!ok?t('Browser storage unavailable','无法使用浏览器存储'):old?t('Bookmark removed','已取消收藏'):t('Article saved','已收藏文章'))
}
drawSaved()
window.addEventListener('pageshow',()=>{saved=new Set(get('bookmarks',[]));drawSaved()})
window.addEventListener('storage',()=>{saved=new Set(get('bookmarks',[]));drawSaved()})
if(lib){
 const cards=one('#cards')
 function view(mode){cards.classList.toggle('list',mode==='list');all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===mode));set('view',mode)}
 all('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view));view(get('view','grid'))
}
if(one('#q')){
 const q=one('#q'), results=one('#results'), tools=one('.toolsFound')
 let filter='-1'
 const resources=[
  ['reference-tables',t('Thermocouple reference tables','热电偶分度表'),'thermocouples type k type j type t temperature to voltage conversion millivolts NIST its-90 emf K 型 J 型 T 型 热电偶 分度表 毫伏 电压','0'],
  ['calculators#watt-density',t('Watt density calculator','表面功率密度计算器'),'heater power loading tube tubular area calculator formula 加热管 热负荷 表面功率密度 计算器 公式','1'],
  ['calculators#cold-junction',t('Cold junction calculator','冷端补偿计算器'),'thermocouples compensation cjc calculator voltage formula 热电偶 冷端补偿 温度 公式 计算器','0'],
  ['calculators#heat-up',t('Liquid heat-up calculator','液体升温功率计算器'),'tubular heaters power liquid calculation tank formula sizing 加热管 功率 加热时间 计算器 公式 水箱','1']
 ]
 const norm=s=>s.toLowerCase().normalize('NFKC').replace(/(type|型)\s*[-–]?\s*/g,'$1 ').replace(/[\s,?？、\-:]/g,' ').trim()
 function render(){
  const str=q.value.trim(),tokens=norm(str).split(/\s+/)
  const match=(s,k)=>(filter==='-1'||filter===k)&&tokens.every(w=>norm(s).includes(w))
  let n=0
  all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',filter===b.dataset.filter))
  all('[data-id]').forEach(card=>{card.hidden=!match(card.textContent+' '+card.dataset.terms,card.dataset.topic);if(!card.hidden)n++})
  tools.replaceChildren()
  if(str)for(let [slug,label,terms,topic] of resources){
   if(match(label+' '+terms,topic)){let a=document.createElement('a');a.href=base+slug.replace(/^[^#]+/,v=>v+'/');a.textContent=label;tools.append(a);n++}
  }
  tools.hidden=!tools.children.length
  results.hidden=!str
  one('span',results).textContent=t(`${n} result${n===1?'':'s'} for “${str}”`,`“${str}” 的搜索结果共 ${n} 条`)
  one('.empty').hidden=n>0
  one('#explore').textContent=str?t('Search results','搜索结果'):t('Explore articles','浏览文章')
 }
 function update(jump=false){
  let u=new URL(location.href)
  u.search=''
  if(q.value.trim())u.searchParams.set('q',q.value.trim())
  if(filter!=='-1')u.searchParams.set('topic',filter)
  u.hash=jump?'library':''
  history.replaceState(null,'',u)
  render()
  if(jump)lib.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 function load(){
  const params=new URLSearchParams(location.search)
  q.value=params.get('q')||''
  filter=['0','1'].includes(params.get('topic'))?params.get('topic'):'-1'
  render()
 }
 load();window.addEventListener('popstate',load)
 one('.search').onsubmit=e=>{e.preventDefault();if(!q.value.trim()){q.focus();return}filter='-1';update(true)}
 q.oninput=()=>{filter='-1';update()}
 all('[data-query]').forEach(b=>b.onclick=e=>{e.preventDefault();filter='-1';q.value=b.dataset.query;update(true)})
 all('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;update()})
 one('#clear').onclick=()=>{q.value='';filter='-1';update()}
}
if(one('#copy'))one('#copy').onclick=async()=>{
 const meta=JSON.parse(one('script[type="application/ld+json"]').textContent)
 const citation=`ThermalIndex (${meta.dateModified}). ${meta.headline} ${meta.url}`
 try{await navigator.clipboard.writeText(citation);toast(t('Citation copied','引文已复制'))}
 catch{window.prompt(t('Copy citation','复制引文'),citation)}
}
for(const box of all('.tool')){
 const out=one('output',box)
 function compute(){
  let values={},valid=true
  for(const el of all('[data-field]',box)){
   const k=el.dataset.field
   values[k]=k==='type'?el.value:el.valueAsNumber
   if(!el.validity.valid|| (el.min==='0'&&values[k]<=0))valid=false
  }
  const {type,temp,d,l,w,mv,ref,mass,cp,rise,min}=values
  let line='',error=''
  if(!valid)error=type?t('Enter a valid voltage or temperature in the supported range.','请输入有效范围内的电压或温度。'):t('Each input must be a number greater than zero.','各项输入必须为大于零的数值。')
  else if(type){
   const [low,high]=ranges[type]
   let v=emf(type,ref??temp)
   if(!Number.isFinite(v)) error=t(`Type ${type} requires ${low} to ${high} °C.`,`${type} 型温度范围为 ${low} 至 ${high} °C。`)
   else if(temp!=null)line=`${v.toFixed(3)} mV · ${t('Reference junction','参考端')} 0 °C`
   else {
    let goal=v+mv,lo=low,hi=high
    if(goal<emf(type,lo)||goal>emf(type,hi))error=t('Compensated voltage is outside the reference range.','补偿后的电压超出分度范围。')
    else{for(let i=0;i<55;i++){const mid=(lo+hi)/2;if(emf(type,mid)<goal)lo=mid;else hi=mid}
    line=`${((lo+hi)/2).toFixed(2)} °C · ${t('Compensated','补偿后')} ${goal.toFixed(3)} mV`}
   }
  }else if(w){const v=density(w,d,l);line=`${v.toFixed(2)} W/cm² · ${(v*6.4516).toFixed(2)} W/in²`}
  else line=`${heat(mass,cp,rise,min).toFixed(3)} kW · ${(mass*cp*rise).toFixed(1)} kJ`
  if(/Infinity|NaN/.test(line))error=t('Input outside calculation limits.','输入超出计算范围。')
  out.classList.toggle('invalid',!!error);out.textContent=error||line
 }
 box.addEventListener('input',compute);box.addEventListener('change',compute);compute()
}
