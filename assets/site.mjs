import {responseCurve,stepTime,rampTimes} from './process.mjs'
import {loopPoints} from './platinum.mjs'
import {calculate} from './engineering.mjs'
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
 if(isSaved){
  all('[data-id]').forEach(card=>card.hidden=!saved.has(card.dataset.id))
  one('.empty').hidden=!!one('[data-id]:not([hidden])')
  one('#cards').hidden=false
 }
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-save]')
 if(!btn)return
 const id=btn.dataset.save,old=saved.has(id)
 old?saved.delete(id):saved.add(id)
 const ok=set('bookmarks',[...saved])
 drawSaved()
 toast(!ok?t('Browser storage unavailable','无法使用浏览器存储'):old?t('Bookmark removed','已取消收藏'):t('Article saved','已收藏文章'))
})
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
 const grid=one('#cards'), more=one('#moreCards').content
 const featuredCount=grid.children.length
 let filter='-1',showAll=false
 const resources=[
  ['calculators#temperature-loop',t('4–20 mA temperature calculator','4–20 mA 温度换算器'),'4-20ma 4 20 ma Pt100 RTD output signal temperature transmitter current loop scaling 温度变送器 输出电流 温度 计算器','2'],
  ['calculators#rtd-ratio',t('RTD voltage ratio calculator','RTD 电压比换算器'),'pt100 pt1000 rtd sensor measurement voltage circuit adc reference resistor mV 比率 电路 铂电阻 参考电阻 电压 计算器','2'],
  ['calculators#thermistor-response',t('Thermistor response time calculator','热敏电阻响应时间计算器'),'fast thermal lag time constant t63 t90 t95 transient thermistor 温度阶跃 快速响应 热敏电阻 时间常数 计算器','3'],
  ['calculators#wire-resistance',t('Resistance wire calculator','电阻丝阻值计算器'),'nichrome wire kanthal a1 resistance calculator chart ohm per foot Ω 镍铬丝 铁铬铝 电阻率','1'],
  ['calculators#cold-range',t('Cold resistance tolerance','冷态电阻公差范围'),'heating element resistance test interval ohm calculator 加热管 测试 误差','1'],
  ['calculators#dc-drop',t('DC cartridge heater power','直流单头加热管实际功率'),'voltage drop resistance power loss lead dc cartridge heater calculator 直流 压降 单头加热棒','1'],
  ['calculators#heater-stages',t('Three-phase heater line current calculator','三相分级加热器线电流计算器'),'industrial immersion heater staged bank amp load amps current 电流 三相 分级负荷','1'],
  ['calculators#coil-length',t('Heating coil wire length calculator','螺旋电热丝展开长度计算器'),'heating element coil helix mean diameter turns pitch 电热丝 圈数 节距 螺旋线','1'],
  ['calculators#scale-drop',t('Temperature drop across scale on a heater','加热管垢层温差计算器'),'stainless steel heating element scale deposit sheath wall conduction fouling resistance 热阻 水垢 护套 导热','1'],
  ['calculators#flex-density',t('Flexible heater watt density calculator','柔性加热片功率密度计算器'),'flexible heating elements silicone rubber polyimide heating pad cutout wattage active area 硅橡胶 聚酰亚胺 柔性 加热膜 开孔','1'],
  ['calculators#kiln-power',t('Kiln element power change calculator','电窑元件功率变化计算器'),'kiln heating element resistance increase power loss watts fixed voltage 支路 电阻 功率变化','1'],
  ['calculators#wire-growth',t('Heater wire thermal expansion calculator','电热丝自由热膨胀计算器'),'thermal expansion elongation high temperature heating element kanthal nikrothal 伸长量 热膨胀 丝温','1'],
  ['calculators#ir-exposure',t('Infrared conveyor exposure calculator','输送带红外辐射曝量计算器'),'infrared IR radiant exposure conveyor line speed irradiance residence time 热辐射 辐照度 输送带 速度','1'],
  ['calculators#inline-duty',t('Inline liquid heater sizing calculator','管道液体加热器功率计算器'),'inline immersion heater flow through circulation water process kW L/min 循环 流量 温升 在线加热','1'],
  ['calculators#heater-duty',t('Heater duty cycle and average power','加热器占空比与平均功率计算器'),'PID controller heating element electrical energy full load current duty cycle watts kWh 平均功率 加热器 电能 占空比','5'],
  ['calculators#nichrome-power',t('Nichrome hot resistance and power calculator','镍铬丝热态电阻与功率计算器'),'nickel chromium NiCr Nikrothal 80 60 hot resistance factor wire temperature rated power 热态电阻 镍铬丝 功率 丝温','1'],
  ['calculators#ir-array',t('Infrared heater array power density','红外加热阵列装机功率密度计算器'),'ceramic quartz heater infrared emitter array panel installed power density kW/m² 红外 陶瓷 石英 阵列 装机功率密度','1'],
  ['calculators#temperature-band',t('Temperature tolerance band calculator','温度允许偏差计算器'),'immersion heater control maximum deviation peak to peak temperature limits process tolerance 温控 允许偏差 峰峰值 读数 上下限','1'],
  ['calculators#bath-level',t('Bath liquid level and freeboard calculator','浴槽液位与剩余空高计算器'),'laboratory immersion heater displacement bath level rise water freeboard liquid 实验室 浴槽 液位 空高 排液体积','1'],
  ['calculators#cartridge-fit',t('Cartridge heater bore fit calculator','单头加热棒孔径配合计算器'),'hole size fit tolerance diametral clearance interference rod cartridge heater bore gap 单头加热管 公差 孔径 棒径 间隙 过盈','1'],
  ['calculators#drum-time',t('Drum heater warm-up time calculator','桶内液体升温时间计算器'),'55 gallon drum heater blanket heat up how long to heat liquid volume kW US gal 桶加热器 加热毯 液量 升温时间','1'],
  ['calculators#bundle-density',t('Immersion heater bundle watt density calculator','浸入式管束表面功率密度计算器'),'flanged immersion heater elements surface load tube bundle watt density 法兰 管束 热负荷 面功率','1'],
  ['calculators#u-bend',t('U-shaped tubular heater length calculator','U 形加热管展开长度计算器'),'custom tubular heating element developed length centerline bend radius U-shaped tube U形管 发热长度 定制 弯曲半径 弧长','1'],
  ['calculators#air-duty',t('Air heater power from SCFM','标准风量与加热功率'),'finned tubular heater heating air duty flow SCFM calculator 翅片 加热器 空气 风量','1'],
  ['calculators#active-area',t('Heated area from watt density','由功率密度反算发热面积'),'heater surface area watt density conversion calculator W/in² W/cm² 低功率密度 换算','1'],
  ['calculators#ntc-beta',t('NTC resistance and temperature','NTC 电阻与温度换算'),'thermistor 10k chart ohm beta calculator resistance 3950 3977 热敏电阻 对照表 温度 计算器','3'],
  ['calculators#ntc-divider',t('NTC voltage divider','NTC 分压计算'),'thermistor divider ADC calculator voltage resistor 热敏电阻 分压 计算器','3'],
  ['calculators#well-fit',t('Thermowell diametral clearance','保护套管直径间隙'),'thermowell sizing bore clearance calculator probe 护套 孔径 计算器','4'],
  ['calculators#ramp-soak',t('Ramp and soak time calculator','升降温与保温时间计算器'),'oven PID kiln ramp hold time firing schedule controller heating cooling rate 电窑 温控器 程序 升温 降温 保温时间 曲线','5'],
  ['calculators#mold-heat',t('Mold heat transfer calculator','模温机回路换热量计算器'),'mould temperature controller mold cooling heat transfer water flow rate delta T injection molding kW 模温机 回路 供回水 冷却功率 温差','5'],
  ['calculators#output-cycle',t('Time-proportional output','时间比例输出计算'),'pid controller duty cycle output time calculator on off 控制周期 占空比 计算器','5'],
  ['calculators#rtd-converter',t('Pt100 & Pt1000 converter','Pt100 与 Pt1000 双向换算'),'platinum rtd temperature resistance chart table ohm calculator 铂电阻 温度 电阻 对照表 分度表 计算器','2'],
  ['calculators#lead-error',t('2-wire RTD lead error','二线制 RTD 引线误差'),'pt100 pt1000 wiring calculator 二线 接线 计算器','2'],
  ['calculators#rtd-heating',t('RTD self-heating estimate','RTD 自热温升估算'),'pt100 pt1000 calculator excitation current 计算器 激励电流','2'],
  ['calculators#tc-mismatch',t('Thermocouple type mismatch calculator','热电偶分度号错选计算器'),'wrong input thermocouple type setting mismatch error K J T E N R S troubleshooting reading low 热电偶 分度号 错选 读数 偏低 故障','0'],
  ['calculators#tc-sensitivity',t('Thermocouple sensitivity calculator','热电偶灵敏度计算器'),'average thermocouple sensitivity Seebeck coefficient µV per degree K J T E N R S 热电偶 灵敏度 塞贝克系数 微伏','0'],
  ['reference-tables',t('Thermocouple reference tables','热电偶分度表'),'thermocouples type k type j type t type e type n type r type s temperature to voltage conversion millivolts NIST its-90 emf K 型 J 型 T 型 E 型 N 型 R 型 S 型 热电偶 分度表 毫伏 电压','0'],
  ['calculators#watt-density',t('Watt density calculator','表面功率密度计算器'),'heater power loading tube tubular area calculator formula 加热管 热负荷 表面功率密度 计算器 公式','1'],
  ['calculators#cold-junction',t('Cold junction calculator','冷端补偿计算器'),'thermocouples compensation cjc calculator voltage formula 热电偶 冷端补偿 温度 公式 计算器','0'],
  ['calculators#heat-up',t('Immersion heater sizing calculator','浸入式加热器功率计算器'),'tubular heaters power liquid heat up calculation tank formula sizing water immersion heater calculator 加热管 液体升温功率计算器 浸入式加热器 加热时间 水箱','1'],
  ['calculators#element-resistance',t('Heating element resistance calculator','加热管电阻计算器'),'heating element resistance calculator ohm volts power current heater 发热管电阻 电流 欧姆','1'],
  ['calculators#cartridge-density',t('Cartridge heater watt density calculator','单头加热棒表面功率密度计算器'),'cartridge heater watt density active area formula cold ends 单头加热管 加热棒功率密度 冷段','1'],
  ['calculators#temperature-error',t('Temperature error calculator','温度示值误差计算器'),'thermocouple calibration error correction calculator 热电偶校准 修正值 示值误差','0'],
  ['calculators#thermocouple-output',t('Thermocouple voltage calculator','热电偶输出电压计算器'),'how to test a thermocouple voltage output millivolt type k type j type t type e type n type r type s multimeter 热电偶测试 毫伏 测量 输出电压','0']
 ]
 const norm=s=>s.toLowerCase().normalize('NFKC').replace(/pt[ -]+(1000?)/g,'pt$1').replace(/(type|型)\s*[-–]?\s*/g,'$1 ').replace(/[\s,?？、\-:]/g,' ').trim()
 function render(){
  const str=q.value.trim(),tokens=norm(str).split(/\s+/)
  const match=(s,k)=>(filter==='-1'||filter===k)&&tokens.every(w=>norm(s).includes(w))
  const expanded=!!str||filter!=='-1'||showAll
  if(expanded&&more.childElementCount){
   grid.append(more)
   drawSaved()
  }else if(!expanded&&grid.children.length>featuredCount){
   more.append(...[...grid.children].slice(featuredCount))
  }
  one('#homeNav').hidden=expanded
  one('#searchFilters').hidden=!expanded
  one('#showFeatured').hidden=!expanded
  one('.outline.browse').hidden=expanded
  let n=0
  all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',filter===b.dataset.filter))
  all('[data-id]').forEach(card=>{card.hidden=!match(card.textContent+' '+card.dataset.terms,card.dataset.topic);if(!card.hidden)n++})
  tools.replaceChildren()
  if(str)for(let [slug,label,terms,topic] of resources){
   if(match(label+' '+terms,topic)){let a=document.createElement('a');a.href=base+slug.replace('calculators#','calculators/')+'/';a.textContent=label;tools.append(a);n++}
  }
  tools.hidden=!tools.children.length
  results.hidden=!str
  one('span',results).textContent=t(`${n} result${n===1?'':'s'} for “${str}”`,`“${str}” 的搜索结果共 ${n} 条`)
  one('.empty').hidden=n>0
  one('#explore').textContent=str?t('Search results','搜索结果'):expanded?t('All guides','全部指南'):t('Featured guides','精选指南')
 }
 function update(jump=false){
  let u=new URL(location.href)
  u.search=''
  if(q.value.trim())u.searchParams.set('q',q.value.trim())
  if(filter!=='-1')u.searchParams.set('topic',filter)
  else if(!q.value.trim()&&showAll)u.searchParams.set('topic','all')
  u.hash=jump?'library':''
  history.replaceState(null,'',u)
  render()
  if(jump)lib.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 function load(){
  const params=new URLSearchParams(location.search)
  showAll=params.get('topic')==='all'
  q.value=params.get('q')||''
  filter=['0','1','2','3','4','5'].includes(params.get('topic'))?params.get('topic'):'-1'
  render()
 }
 load();window.addEventListener('popstate',load)
 one('.search').onsubmit=e=>{e.preventDefault();if(!q.value.trim()){q.focus();return}filter='-1';update(true)}
 q.oninput=()=>{showAll=false;filter='-1';update()}
 all('.browse').forEach(link=>link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault();showAll=true;update(true)
  one('#searchFilters button').focus({preventScroll:true})
 })
 all('[data-query]').forEach(b=>b.onclick=e=>{e.preventDefault();filter='-1';q.value=b.dataset.query;update(true)})
 all('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;showAll=true;update()})
 one('#clear').onclick=()=>{showAll=false;q.value='';filter='-1';update()}
}
if(one('#copy'))one('#copy').onclick=async()=>{
 const meta=JSON.parse(one('script[type="application/ld+json"]').textContent)
 const citation=`${meta.author.name} (${meta.dateModified}). ${meta.headline}. ${meta.url}`
 try{await navigator.clipboard.writeText(citation);toast(t('Citation copied','引文已复制'))}
 catch{window.prompt(t('Copy citation','复制引文'),citation)}
}
for(const box of all('.tool')){
 const out=one('output',box), fields=all('[data-field]',box), reset=one('.resetTool',box)
 const plot=box.id==='ramp-soak'?rampPlot(box):box.id==='thermistor-response'?responsePlot(box):box.id==='temperature-loop'?loopTable(box):null
 function compute(){
  const values=Object.fromEntries(fields.map(el=>[el.dataset.field,el.tagName==='SELECT'?el.value:el.valueAsNumber]))
  const {value,detail,error}=calculate(box.id,values,t)
  if(plot)plot(values,error)
  if(copy)copy.disabled=!!error
  out.classList.toggle('invalid',!!error)
  if(error){out.textContent=error;return}
  const main=document.createElement('strong'),note=document.createElement('span')
  main.textContent=value;note.textContent=detail
  out.replaceChildren(main,note)
 }
 const copy=one('[data-copy-result]',box)
 if(copy){
  copy.hidden=false
  copy.onclick=async()=>{
   if(out.classList.contains('invalid'))return
   const pairs=fields.map(el=>el.closest('label').firstChild.textContent+' = '+el.value+' '+(el.nextElementSibling?.textContent||''))
   const note=[one('h1').textContent,...pairs,out.innerText,one('link[rel=canonical]').href].join('\n')
   try{await navigator.clipboard.writeText(note);toast(t('Calculation copied','已复制计算记录'))}
   catch{window.prompt(t('Copy calculation','复制计算记录'),note)}
  }
 }
 for(const btn of all('[data-example]',box)){
  btn.hidden=false
  btn.onclick=()=>{
   const values=JSON.parse(btn.dataset.example)
   for(const el of fields)el.value=values[el.dataset.field]
   compute()
  }
 }
 reset.hidden=false
 reset.onclick=()=>{
  for(const el of fields)if(el.tagName==='SELECT')el.selectedIndex=Math.max(0,[...el.options].findIndex(o=>o.defaultSelected));else el.value=el.defaultValue
  compute()
 }
 box.addEventListener('input',compute)
 box.addEventListener('change',compute)
 compute()
}

function responsePlot(box){
 const panel=document.createElement('div')
 panel.className='stepPlot'
 const chart=document.createElement('div')
 const download=document.createElement('button')
 download.type='button'
 download.textContent=t('Download curve as CSV','下载响应曲线 CSV')
 panel.append(chart,download)
 box.append(panel)
 let rows
 download.onclick=()=>{
  const data=['time_s,sensor_C,step_percent',...rows.map(row=>row.map(x=>Number(x.toPrecision(12))).join(','))]
  const href=URL.createObjectURL(new Blob([data.join('\r\n')],{type:'text/csv'}))
  const a=document.createElement('a')
  a.href=href
  a.download='thermistor-response.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(href),10000)
 }
 return (values,error)=>{
  panel.hidden=Boolean(error)
  if(error)return
  rows=responseCurve(values)
  const {initial,final,fraction,tau}=values
  const end=rows.at(-1)[0]
  const x=s=>68+392*(s/end), y=f=>initial<final?168-136*f:32+136*f
  const px=x(stepTime(tau,fraction/100)), py=y(fraction/100)
  const fmt=n=>String(Number(n.toPrecision(4)))
  const title=t('Estimated sensor temperature over time','传感器温度随时间的估算曲线')
  const path=rows.map(([s,,percent])=>x(s)+','+y(percent/100)).join(' ')
  // All interpolated data here are validated numbers or static translations.
  chart.innerHTML=`<svg role="img" aria-label="${title}" viewBox="0 0 486 218" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#b6cad6" fill="none"><path d="M68 32H460M68 100H460M68 32V168H460"/></g>
    <g font-size="16" fill="#30465b"><text x="60" y="18" text-anchor="end">°C</text>
    ${[0,0.5,1].map(f=>`<text x="60" y="${y(f)+5}" text-anchor="end">${fmt(initial+(final-initial)*f)}</text>`).join('')}
    ${[0,0.5,1].map(f=>`<text x="${x(end*f)}" y="191" text-anchor="${f===1?'end':'middle'}">${fmt(end*f)}</text>`).join('')}
    <text x="264" y="213" text-anchor="middle">${t('Time (s)','时间 (s)')}</text></g>
    <polyline points="${path}" fill="none" stroke="#126287" stroke-width="3"/>
    <path d="M68 ${py}H${px}V168" stroke="#bf461e" fill="none" stroke-dasharray="5 4"/>
    <circle cx="${px}" cy="${py}" r="5" fill="#bf461e"/>
    <text x="${px}" y="${py<106?py+26:py-14}" text-anchor="${px>358?'end':'start'}" fill="#96350d" font-size="17" font-weight="600">${fmt(fraction)}%</text>
   </svg>`
 }
}

function loopTable(box){
 const block=document.createElement('div')
 block.className='loopTable'
 block.innerHTML=`<div class="loopTitle"><strong>${t('Five-point check','五点核对表')}</strong>
 <button type="button">${t('Download CSV','下载 CSV')}</button></div>
 <div class="tableWrap"><table aria-label="${t('Nominal Pt100 checkpoints','Pt100 标称核对点')}">
 <thead><tr><th scope="col">%</th><th scope="col">mA</th><th scope="col">°C</th><th scope="col">Pt100 Ω</th></tr></thead><tbody></tbody></table></div>`
 box.append(block)
 let data
 one('button',block).onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([data],{type:'text/csv'}))
  a.download='pt100-loop.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 return (values,error)=>{
  block.hidden=Boolean(error)
  if(error)return
  const rows=loopPoints(values).map(([f,i,c,r])=>[f,i,+c.toFixed(6),r.toFixed(4)])
  data=['span_percent,current_mA,temperature_C,nominal_Pt100_ohm',...rows.map(row=>row.join(','))].join('\r\n')
  const body=one('tbody',block)
  body.replaceChildren()
  for(const fields of rows){
   const tr=body.insertRow()
   for(const field of fields)tr.insertCell().textContent=field
  }
 }
}

function rampPlot(box){
 const panel=document.createElement('div')
 panel.className='stepPlot rampPlot'
 panel.innerHTML=`<div></div><button type="button">${t('Download schedule CSV','下载设定值时间表 CSV')}</button>`
 box.append(panel)
 let csv
 one('button',panel).onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}))
  a.download='ramp-soak.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 return (v,error)=>{
  const {start,target,unit,dwell}=v
  for(const key of ['start','target','rate']){
   one('[data-field="'+key+'"]',box).nextElementSibling.textContent=unit+(key==='rate'?'/h':'')
  }
  panel.hidden=!!error
  if(error)return
  const {ramp,total}=rampTimes(v)
  const rows=[[0,start,'start']]
  if(ramp)rows.push([ramp,target,'ramp_end'])
  if(dwell)rows.push([total,target,'hold_end'])
  csv=['elapsed_min,setpoint_'+unit.slice(1)+',event',...rows.map(row=>row.join(','))].join('\r\n')
  const x=96+370*(ramp/total),y1=start>target?44:158,y2=start<target?44:158
  const num=n=>String(Number(n.toPrecision(5)))
  const name=t('Programmed setpoint','程序设定值')
  one('div',panel).innerHTML=`<svg role="img" aria-label="${name}" viewBox="0 0 486 218" xmlns="http://www.w3.org/2000/svg">
   <path d="M96 44H466M96 44V158H466M${x} 44V158" stroke="#c3d5e0" stroke-dasharray="4 4" fill="none"/>
   <g fill="#1b3448" font-size="19">
    <text x="96" y="22" font-weight="600">${name} (${unit})</text>
    <text x="86" y="${y1+5}" text-anchor="end">${num(start)}</text>
    ${ramp?`<text x="86" y="${y2+5}" text-anchor="end">${num(target)}</text>`:''}
    <text x="96" y="186" text-anchor="middle">0</text>
    ${x>124+num(ramp).length*6&&x<452-num(total).length*11-num(ramp).length*6?`<text x="${x}" y="186" text-anchor="middle">${num(ramp)}</text>`:''}
    <text x="466" y="186" text-anchor="end">${num(total)}</text>
    <text x="281" y="211" text-anchor="middle">${t('Elapsed time','经过时间')} (min)</text>
   </g>
   <path d="M96 ${y1}L${x} ${y2}" fill="none" stroke="#126287" stroke-width="4"/>
   <path d="M${x} ${y2}H466" stroke="#087367" stroke-width="4"/>
   <circle cx="${x}" cy="${y2}" r="5" fill="#bf461e"/>
  </svg>`
 }
}
