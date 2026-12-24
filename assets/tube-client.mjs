import {tubes,furnace,shock,presets,assess} from './tube-data.mjs'
const t=(e,z)=>document.documentElement.lang.startsWith('zh')?z:e
const el=k=>document.getElementById('tt-'+k)
const [env,normal,peak,unit,cycle,seal,feedback,plot]=['env','normal','peak','unit','cycle','seal','result','plot'].map(el)
let imperial=!!unit.selectedIndex
const read=node=>node.value===''?NaN:imperial?(node.valueAsNumber-32)/1.8:node.valueAsNumber
const round=x=>+x.toFixed(6)
const degree=x=>round(imperial?32+x*1.8:x)
const gap=x=>(x>0?'+':'')+round(x*(imperial?1.8:1))+' '+unit.value
const presetBtns=[...document.querySelectorAll('.tt-presets button')]
const statuses={
 review:t('Review','待核'),over:t('Over limit','超温'),gas:t('Gas data','需腐蚀数据'),melt:t('Melt data','需浸蚀数据'),seal:t('Seal data','查气密'),cycle:t('Shock data','查热震')
}
function update(){
 const m=+env.value, a=round(read(normal)), b=round(read(peak)), fast=cycle.checked, tight=seal.checked
 presetBtns.forEach((btn,i)=>btn.setAttribute('aria-pressed',presets[i].every((v,j)=>v===[m,a,b,fast,tight][j])))
 plot.innerHTML=''
 plot.hidden=true
 feedback.classList.add('tt-hold')
 if(m===3){
  feedback.textContent=t('Pressure boundary — stop the temperature screen. Verify the well construction, design pressure, flow, unsupported length and vibration analysis with a qualified engineer. See [2].','承压边界须单独设计。请工程师核对套管结构、设计压力、流速、无支撑长度及振动校核范围，见 [2]。此处不输出推荐材料。')
  return
 }
 if(![a,b].every(Number.isFinite)||a<0||b>2500||a>b){
  feedback.textContent=t('Enter both temperatures between ','请填写两个温度，输入范围为 ')+degree(0)+'–'+degree(2500)+' '+unit.value+t('. Peak must be at least normal.','，峰值不能低于常用温度。')
  return
 }
 const rows=tubes.map(r=>({r,state:assess(r,m,a,b,fast,tight)}))
 const hits=rows.filter(x=>x.state==='review')
 const advice=[t('Confirm the atmosphere, unsupported span and hot-end temperature.','核对气氛、无支撑长度与热端实际温度。'),t('For molten aluminum, the first material to investigate is Si₃N₄. Check the actual alloy, flux, porosity and preheat. Obtain separate SiAlON grade data.','铝液工况先查氮化硅的耐浸蚀记录。核对铝合金、熔剂、开口气孔率及预热，SiAlON 另查牌号。'),t('For sulfur, investigate SUH446 first. Request test data at the actual sulfur concentration and oxygen potential.','含硫工况先查 SUH446 的适用条件。按实际硫浓度和氧势索取腐蚀试验。')][m]
 const names=list=>list.map(({r})=>t(r[1],r[2])).join(t(', ','、'))
 const steady=hits.filter(({r})=>b<r[3])
 const boundary=hits.filter(({r})=>b>=r[3])
 const normalLimit=hits.filter(({r})=>a===r[3])
 const peakLimit=hits.filter(({r})=>b===r[4])
 const context=[rows.every(x=>x.state==='over')?t('All ten entries exceed at least one catalog limit.','10 种管材均至少有一项温度超限。'):advice,fast?t('Verify heating and cooling rates and thermal shock tests.','核对升降温速率与热震试验。'):'',tight?t('Only PT0 and PT1 carry the explicit gas-tightness note here. Verify leakage for the complete assembly.','此表只把明确标注高气密性的 PT0、PT1 纳入初选，须验证组件泄漏率。'):'',normalLimit.length?names(normalLimit)+t(' at the usual limit.',' 已达常用上限。'):'',peakLimit.length?names(peakLimit)+t(' at the maximum.',' 已达最高值。'):'',hits.some(({r})=>r[3]<b)?t('For excursions above usual, confirm duration and frequency.','峰值超过常用值时，须核对允许时长及频次。'):''].filter(Boolean).join(' ')
 feedback.classList.toggle('tt-hold',!steady.length)
 const group=(label,list)=>list.length?'<strong>'+label+names(list)+'</strong>':''
 feedback.innerHTML=(hits.length?group(t('Peak below usual rating · ','峰值低于常用值 · '),steady)+group(t('At or above usual rating · ','达到或超过常用值 · '),boundary):'<strong>'+t('No shortlist under these filters','当前条件下未列出候选')+'</strong>')+context
 const max=Math.max(2000,b)
 plot.hidden=false
 plot.innerHTML=`<div class="tt-legend"><span><i></i>${t('Usual','常用')}</span><span><i class="tt-tail"></i>${t('To maximum','至最高值')}</span><span><i class="tt-rule"></i>${t('Process','工况')} ${degree(a)}</span><span><i class="tt-rule tt-peak"></i>${t('Peak','峰值')} ${degree(b)}</span></div>
 <div class="tt-line tt-axis"><span>${t('Material','材质')}</span><span>${degree(0)}<span>${degree(max/2)}</span>${degree(max)}</span><span>${t('Usual / max','常用 / 最高')} ${unit.value}</span><span>${t('Check','初选')}</span></div>`+
 rows.map(({r,state})=>{
  const [,e,z,u,v,ne,nz]=r
  return `<details class="tt-item"><summary class="tt-line"><b>${t(e,z)}</b><span class="tt-track"><i style="width:${100*v/max}%"></i><i style="width:${100*u/max}%"></i><u style="left:${100*a/max}%"></u><u style="left:${100*b/max}%"></u></span><span>${degree(u)} / ${degree(v)}</span><em class="tt-${state}">${state==="review"&&b>=u?t("Check duty","查工况"):statuses[state]}</em></summary><div><strong>${t('Usual minus normal ','常用值减工况 ')}${gap(u-a)} · ${t('Maximum minus peak ','最高值减峰值 ')}${gap(v-b)}</strong>${t(ne,nz)} ${a>u||b>v?t('Exclude at the stated temperatures.','已超表列温度，排除。'):[a===u?t('No margin at normal duty.','常用温度无余量。'):'',b>u?t('Verify peak duration.','核对允许峰值时长。'):'',b===v?t('No peak margin.','峰值无余量。'):''].join(' ')}</div></details>`
 }).join('')
}
function enter(a,b){
 for(const [node,x] of [[normal,a],[peak,b]])node.value=Number.isFinite(x)?degree(x):''
 update()
}
unit.addEventListener('change',()=>{
 const a=read(normal),b=read(peak)
 imperial=!!unit.selectedIndex
 enter(a,b)
})
presetBtns.forEach((btn,i)=>btn.onclick=()=>{
 const [m,a,b,f,s]=presets[i]
 env.value=m;cycle.checked=f;seal.checked=s
 enter(a,b)
})
for(const node of [env,normal,peak,cycle,seal])node.addEventListener('input',update)
update()
function toggle(k,fn){
 const btns=[...el(k).children]
 btns.forEach((btn,i)=>btn.onclick=()=>{
  btns.forEach(b=>b.setAttribute('aria-pressed',b===btn))
  fn(i)
 })
}
const mean=v=>v.reduce((x,y)=>x+y,0)/v.length
const bar=(x,max,label,color='')=>`<div class="tt-bar"><div><i class="${color}" style="width:${100*x/max}%"></i></div><b>${label}</b></div>`
let mode=0,metric=0
function draw(){
 const j=1+mode*4+(metric?0:2),max=metric?7:200
 const fmt=x=>metric?x.toFixed(3):x+''
 const data=furnace.filter(v=>v[j]!=null)
 const av=[j,j+1].map(i=>mean(data.map(r=>r[i])).toFixed(metric?3:1))
 el('furnace').innerHTML=furnace.map(r=>`<div class="tt-pair"><strong>${r[0]} °C</strong><div>${r[j]==null?t('Time not reported','未报告时间'):bar(r[j],max,fmt(r[j]))+bar(r[j+1],max,fmt(r[j+1]),'tt-warm')}</div></div>`).join('')+
 `<div class="tt-summary">${t('Mean of ','均值取 ')}${data.length}${t(' points',' 个节点')} · 301 <b>${av[0]}</b> / 302 <b>${av[1]}</b> ${metric?'°C':'s'}</div>`
}
toggle('mode',i=>{mode=i;draw()})
toggle('metric',i=>{metric=i;draw()})
draw()
function strength(rate){
 const base=mean(shock[0].slice(1))
 el('shock').innerHTML=`<div class="tt-legend">${rate?t('Group mean ÷ unshocked mean (%)','组均值 ÷ 未热震组均值（%）'):t('Group means (MPa) · Individual readings below each bar','组均值（MPa）· 条形下方为各试样实测值')}</div>`+shock.map(([n,...v])=>{
  const avg=mean(v),x=rate?100*avg/base:avg
  return `<div class="tt-pair"><strong>${n?n+t(' cycles',' 次'):t('Initial','未热震')}</strong><div>${bar(x,rate?100:850,x.toFixed(1)+(rate?'%':''))}<small>${rate?avg.toFixed(2)+' / '+base.toFixed(2)+' MPa':v.join(' · ')}</small></div></div>`
 }).join('')
}
toggle('strength',strength)
strength(0)
const info=el('exposed').textContent
toggle('layers',i=>{
 el('shell').style.display=i?'none':''
 document.querySelector('.tt-key span').style.textDecoration=i?'line-through':''
 el('exposed').textContent=i?t('With the outer tube removed in this drawing, the metal sheath is exposed. Check its own compatibility and rating before considering direct exposure.','图中隐藏外管后，金属护套直接接触介质。若考虑直接使用，需按护套自身的材料和额定条件重新评估。'):info
})
