const ns=id=>document.getElementById('ns'+id)
const local=(en,zh)=>document.documentElement.lang.startsWith('zh')?zh:en
const write=(id,v)=>ns(id).textContent=v
const read=id=>ns(id).querySelector('[aria-pressed=true]').textContent
function pick(id,i){
 Array.from(ns(id).children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
}
function units(){
 const equiv=read('Units')!=='nV'
 const slope=(emf('T',25.01)-emf('T',24.99))*50000
 ns('Bench').querySelectorAll('[data-nv]').forEach(b=>b.textContent=equiv?(+b.dataset.nv/slope).toFixed(2)+' m°C':b.dataset.nv+' nV')
 write('Scale',equiv?local('Calculated at 25 °C using the Type T slope of 40.68 µV/°C. 1 m°C = 0.001 °C. These are estimates of input noise only, excluding cold-junction error.','按 T 型在 25 °C 时的灵敏度 40.68 µV/°C 折算。1 m°C = 0.001 °C。仅估算输入噪声对应的温度波动，不含冷端误差。'):local('Same linear scale for both tests. SPS means output samples per second.','两组共用同一线性刻度。SPS 表示每秒输出的样本数。'))
}
const neat=(x,n=2)=>String(+x.toFixed(n))
function traces(el,a,b,end,xlabel,desc,center=false){
 const w=Math.max(245,Math.round(el.getBoundingClientRect().width)),h=218
 const low=Math.min(...a,...b),high=Math.max(...a,...b)
 const mid=center?0:(low+high)/2
 const half=Math.max(0.005,(center?Math.max(Math.abs(low),Math.abs(high)):(high-low)/2)*1.09)
 const ticks=[mid+half,mid+half/2,mid,mid-half/2,mid-half].map(x=>neat(x,half<.01?4:half<.5?3:2))
 const l=Math.max(44,10+Math.max(...ticks.map(x=>x.length))*7),r=w-14
 const X=x=>l+(r-l)*x,Y=v=>94-76*(v-mid)/half
 const path=arr=>arr.map((v,i)=>(i?'L':'M')+X(i/(arr.length-1)).toFixed(2)+' '+Y(v).toFixed(2)).join('')
 const marks=[...new Set([0,1,2,3,4].map(i=>center?end*i/4:Math.round(end*i/4)))]
 el.innerHTML=`<svg width="100%" viewBox="0 0 ${w} ${h}" role="img" aria-label="${desc}" fill="#466177" font-size="12" text-anchor="middle">
 ${ticks.map((v,i)=>`<path d="M${l} ${18+i*38}H${r}" stroke="${i===2?'#b3c5cf':'#e2ebef'}"/><text x="${l-8}" y="${22+i*38}" text-anchor="end">${v}</text>`).join('')}
 ${marks.map(v=>`<text x="${X(v/end)}" y="189">${v}</text>`).join('')}
 <g fill="none" stroke-linejoin="round"><path d="${path(a)}" stroke="#c14e21" stroke-dasharray="5 3" stroke-width="2"/><path d="${path(b)}" stroke="#007976" stroke-width="2.4"/></g>
 <text x="${(l+r)/2}" y="212">${xlabel}</text></svg>`
}
function model(){
 const type=read('Type'),freq=parseInt(read('Hz')),win=+ns('Win').value,temp=ns('Temp').valueAsNumber,pp=ns('Volt').valueAsNumber
 write('Ms',win+' ms')
 for(const btn of ns('Presets').children)btn.setAttribute('aria-pressed',String(+btn.dataset.win===win))
 const valid=temp>=-100&&temp<=350&&pp>=0&&pp<=1000
 ns('Result').hidden=!valid
 write('Alert',valid?'':local('Enter −100 to 350 °C and 0 to 1,000 µV.','请输入 −100 至 350 °C 的温度和 0 至 1,000 µV 的峰峰值。'))
 if(!valid)return
 const phi=Math.PI*freq*win/1000
 const gain=!win?1:Math.abs(Math.sin(phi))<1e-12?0:Math.sin(phi)/phi
 const mv=emf(type,temp),convert=x=>fromEmf(type,mv+x*pp/2000)
 const span=x=>convert(x)-convert(-x)
 const fmt=x=>x>0&&x<.001?'<0.001':x.toFixed(3)
 const pct=(Math.abs(gain)*100).toFixed(1)
 const out=[fmt(span(1))+' °C',fmt(span(Math.abs(gain)))+' °C',pct+'%']
 ns('Result').querySelectorAll('b').forEach((b,i)=>b.textContent=out[i])
 const wave=(g,phase)=>Array.from({length:361},(_,i)=>convert(g*Math.sin(2*Math.PI*freq*.05*i/360-phase))-temp)
 traces(ns('Wave'),wave(1,0),wave(gain,phi),50,local('Time (ms)','时间 (ms)'),local('Temperature deviations before and after averaging','平均前后温度相对热端的偏差'),true)
 const endpoints=convert(-1).toFixed(3)+' – '+convert(1).toFixed(3)+' °C'
 write('Info',local('Vertical axis shows deviation in °C. The dashed line spans '+endpoints+'. The solid line shows the trailing average in steady state.','纵轴为相对热端的温差（°C）。虚线对应原始读数 '+endpoints+'，实线为稳态下的滑动平均结果。'))
}
for(const id of ['Units','Type','Hz'])Array.from(ns(id).children).forEach((b,i)=>b.onclick=()=>{pick(id,i);id==='Units'?units():model()})
for(const id of ['Temp','Volt','Win'])ns(id).oninput=model
for(const btn of ns('Presets').children)btn.onclick=()=>{ns('Win').value=btn.dataset.win;model()}
ns('Reset').onclick=()=>{pick('Type',0);pick('Hz',0);for(const id of ['Temp','Volt','Win'])ns(id).value=ns(id).defaultValue;model()}
let logs=null
const demo=[1,.12].map((k,j)=>Array.from({length:60},(_,i)=>(100+.06*Math.sin(i*.2)+k*(.21*Math.cos(i*3)+(i%20===5?.8:0))+j*.08).toFixed(3)).join('\n'))
function clearPlot(){logs=null;write('Output','');write('Msg','')}
function drawLogs(){
 if(logs)traces(ns('Plot'),...logs,logs[0].length-1,local('Sample index','采样序号'),local('Before and after readings in °C','整改前后读数，单位 °C'))
}
function compare(){
 clearPlot()
 const raw=['A','B'].map(id=>ns(id).value.trim())
 const data=raw.map(s=>s.split(/\r?\n/).map(v=>/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(v.trim())?Number(v):NaN))
 if(data.some(d=>d.length<3||d.length>5000||d.some(x=>!(x>=-273.15&&x<=3000)))||data[0].length!==data[1].length){
  write('Msg',local('Use two equal columns of 3–5,000 values between −273.15 and 3,000 °C. Remove blank rows, units and headers.','请粘贴两列等长数据，每列 3 至 5,000 行，范围 −273.15 至 3,000 °C。去掉空行、单位和表头。'));return
 }
 logs=data
 const stats=data.map(d=>{
  const mean=d.reduce((s,v)=>s+v,0)/d.length,lo=Math.min(...d),hi=Math.max(...d)
  return [mean,hi-lo,Math.sqrt(d.reduce((s,x)=>s+(x-mean)**2,0)/(d.length-1)),lo,hi]
 })
 const [a,b]=stats
 const example=raw.some((s,i)=>s===demo[i])
 write('Msg',(example?local('Includes simulated data','含模拟数据'):local('User input','自填数据'))+' · '+data[0].length+local(' samples per series',' 个点 / 组'))
 const labels=[local('Mean','平均值'),local('Peak to peak','峰峰值'),local('Sample SD','样本标准差'),local('Minimum','最小值'),local('Maximum','最大值')]
 ns('Output').innerHTML=`<div class="nsStats"><div>${local('Before','整改前')} (°C)</div><div>${local('After','整改后')} (°C)</div></div><div id="nsPlot"></div><table><thead><tr><th>°C</th><th>${local('Before','整改前')}</th><th>${local('After','整改后')}</th><th>Δ</th></tr></thead><tbody>${labels.map((v,i)=>`<tr><th>${v}</th>${[a[i],b[i],b[i]-a[i]].map(x=>`<td>${neat(x,3)}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="nsNote">${local('Δ = after − before. Sample standard deviation uses n − 1.','Δ = 整改后 − 整改前。样本标准差使用 n − 1 作分母。')}</div>`
 drawLogs()
}
ns('Run').onclick=compare
ns('Clear').onclick=()=>{ns('A').value=ns('B').value='';clearPlot()}
ns('Demo').onclick=()=>{
 if(['A','B'].some((id,i)=>ns(id).value.trim()&&ns(id).value.trim()!==demo[i])){
  write('Msg',local('Clear your readings before loading the simulated example.','已有自填数据。如需试用模拟数据，请先清空。'))
  return
 }
 ns('A').value=demo[0];ns('B').value=demo[1];compare()}
ns('A').oninput=ns('B').oninput=clearPlot
units();model()
window.addEventListener('resize',()=>{model();drawLogs()})
