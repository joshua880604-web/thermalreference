import {bath,channels,kiln} from './mx-data.mjs'
import {emf} from './math.mjs'
const t=(a,b)=>document.documentElement.lang.startsWith('zh')?b:a
const el=k=>document.getElementById('mx-'+k),say=(k,s)=>el(k).textContent=s
const fmt=x=>Number(x.toFixed(2)).toString()
const diff=x=>(x>0?'+':'')+x.toFixed(2)
const stats=(id,items)=>el(id).innerHTML=items.map(([s,v])=>`<div>${s}<b>${v}</b></div>`).join('')
function mark(k,n){[...el(k).children].forEach((b,j)=>b.setAttribute('aria-pressed',j===n))}
function tabs(k,f){[...el(k).children].forEach((b,i)=>b.onclick=()=>{mark(k,i);f(i)})}
const fields=['lo','hi','rail','period','notch','probe']
const vals=keys=>keys.map(k=>el(k).value===''?NaN:Number(el(k).value))
const presets=[[-50,800,3.3,150,0,0],[0,500,5,300,0,0],[-20,300,3.3,100,0,0],[0,1200,3.3,200,50,0],[0,600,3.3,300,0,1]]
const names=['MAX6675','MAX31855K','MAX31856']
function pick(){
 const [l,h,v,p,n,g]=vals(fields),box=el('advice')
 el('list').innerHTML=''
 if(![l,h,p].every(Number.isFinite)||l>=h||p<=0||p>1e6){box.className='mx-band warn';say('advice',t('Check the temperature limits and enter a positive interval up to 1,000,000 ms.','下限须低于上限，更新间隔需大于零且不超过 1,000,000 ms。'));return}
 const matches=[]
 const rows=names.map((name,j)=>{
  const [a,b,ms]=[[0,1023.75,220],[-200,1350,100],[-200,1372,n===50?110:90]][j]
  const notes=[]
  if(l<a||h>b)notes.push(t('outside range','超出温区'))
  if(v===5&&j)notes.push(t('requires 3.0–3.6 V','须用 3.0–3.6 V'))
  if(n&&j!==2)notes.push(t('no selectable notch','不支持指定工频抑制'))
  if(p<ms)notes.push(t('interval too short','间隔过短'))
  const check=g||(!j&&h>1000)
  if(!notes.length&&!check)matches.push(name)
  const label=notes.length?t('Excluded','不符合'):check?t('Review','需核实'):t('Candidate','可选')
  if(g)notes.push([t('verify ground loop','核对地环路'),t('T− must float from GND','T− 不得直接接地'),t('verify BIAS and isolation','核对 BIAS 与隔离')][j])
  if(!j&&h>1000&&h<=b)notes.push(t('above error table','超出误差表上限'))
  const base=[t('Keep CS high between reads','两次读取间保持 CS 高电平'),t('Use the K suffix','选用 K 后缀'),(n||60)+' Hz · '+t('linearization','内置线性化')][j]
  return `<div class="mx-item"><div><b>${name}</b><small>${a}…${b} °C · ${ms} ms</small></div><span>${notes.join(' · ')||base}</span><em class="${label===t('Candidate','可选')?'yes':''}">${label}</em></div>`
 })
 box.className='mx-band'+(matches.length?'':' warn')
 say('advice',g?t('Check junction isolation first. Do not connect an unknown probe directly.','先确认探头与设备地的关系，再决定是否需要隔离。'):matches.length?t('Candidates under these conditions','满足所选条件的候选')+' · '+matches.join(' / '):t('No direct match. Review the constraints below.','没有可直接推荐的型号，请检查下方限制。'))
 el('list').innerHTML=rows.join('')
}
tabs('preset',i=>{fields.forEach((k,j)=>el(k).value=presets[i][j]);pick()})
fields.forEach(k=>el(k).oninput=()=>{mark('preset',-1);pick()})
function timing(){
 const [hz,n,p]=vals(['hz','avg','poll']),f=hz===50
 const first=(f?169:143)+(n-1)*(f?40:33.33),steady=(f?98:82)+(n-1)*(f?20:16.67)
 const rows=[['MAX6675',170],['MAX31855K',70],['MAX31856 · '+t('first','首个'),first],['MAX31856 · '+t('next','后续'),steady]]
 const top=Math.max(200,first)
 el('time').innerHTML=rows.map(([name,x])=>`<div><span>${name}</span><i><b style="width:${x/top*100}%"></b></i><strong>${fmt(x)} ms</strong></div>`).join('')
 if(!(p>0&&p<=1e6))return say('speed',t('Enter a positive polling interval up to 1,000,000 ms.','请输入大于零且不超过 1,000,000 ms 的间隔。'))
 say('speed',t('MAX31856 · typical steady rate ','MAX31856 稳态典型更新率约 ')+(1000/steady).toFixed(2)+' Hz · '+t('polling ','读取频率 ')+fmt(1000/p)+' Hz. '+(p<steady?t('Expect repeat reads.','可能重复读到同一结果。'):p>steady?t('Polling can skip updates.','可能跳过中间结果。'):t('Allow timing margin.','需留出时序余量。'))+(p<=220?t(' On MAX6675 leave CS high for 220 ms plus margin.','MAX6675 需让 CS 保持高电平 220 ms 并留余量。'):''))
}
;['hz','avg','poll'].forEach(k=>el(k).oninput=timing)
const colors=['#007a76','#c2551e','#996400','#3b57b1','#873c86','#117f9b','#597329','#a33635','#20498c']
function plot(id,data,idx,focus,limits,ticks,caption){
 const node=el(id),w=Math.max(node.clientWidth,235),h=w<490?203:254
 const [low,high,inc]=limits,from=data[0][0],to=data.at(-1)[0],width=w-66
 const X=x=>36+(x-from)/(to-from)*width,Y=y=>16+(high-y)/(high-low)*(h-51)
 let svg=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${caption}">`
 for(let i=low;i<=high;i+=inc)svg+=`<path d="M36 ${Y(i)}h${width}" stroke="${i?'#dce5ec':'#7d929e'}" stroke-dasharray="${i?'0':'5 4'}"/><text x="27" y="${Y(i)+4}" text-anchor="end">${i}</text>`
 for(const x of ticks)svg+=`<text x="${X(x)}" y="${h-11}" text-anchor="middle">${x}</text>`
 const x=X(data[idx][0])
 svg+=`<path d="M${x} 12V${h-30}" stroke="#213d50" stroke-dasharray="3 3"/>`
 const order=data[0].slice(1).map((_,j)=>j).sort((a,b)=>(a===focus)-(b===focus))
 for (const j of order){
  const c=colors[j],sel=j===focus
  svg+=`<g opacity="${sel?1:.33}"><polyline points="${data.map(row=>X(row[0])+','+Y(row[j+1])).join(' ')}" fill="none" stroke="${c}" stroke-width="${sel?2.6:1.5}"/>`
  if(data.length<30&&sel)svg+=data.map(r=>`<circle cx="${X(r[0])}" cy="${Y(r[j+1])}" r="3" fill="${c}"/>`).join('')
  svg+=`<circle cx="${x}" cy="${Y(data[idx][j+1])}" r="${sel?5.2:3.7}" fill="${c}" stroke="white" stroke-width="1.2"/></g>`
 }
 node.innerHTML=svg+'</svg>'
 node.onclick=e=>{
  const goal=from+(e.clientX-node.getBoundingClientRect().left-36)/width*(to-from)
  let i=0;data.forEach((r,j)=>{if(Math.abs(r[0]-goal)<Math.abs(data[i][0]-goal))i=j})
  if(id==='pairs'){el('axis').value=data[i][0];fitPair()}else if(id==='plot'){el('index').value=i;measure()}else{el('temp').value=data[i][0];model()}
 }
}
let set=0,ch=0
function measure(){
 const rows=set?kiln:bath,idx=+el('index').value,[x,...y]=rows[idx]
 const data=rows.map(([r,...z])=>[r,...z.map(v=>v-r)])
 const wide=el('plot').clientWidth>530
 plot('plot',data,idx,ch,set?[-2,6,2]:[-4,4,2],set?[10,200,500,700,1000,1200].filter(k=>wide||![200,1000].includes(k)):rows.filter((r,j)=>wide?true:j%3===0&&j<12||j===14).map(r=>r[0]),t('Indication error versus reference temperature','示值偏差随参考温度的变化'))
 say('origin',set?t('Shi · Table 3','石长华等 · 表 3'):t('Prayudha · Table 2','Prayudha 等 · 表 2'))
 say('point',(idx+1)+' / '+rows.length)
 say('ref',t('Reference ','参考 ')+x+' °C')
 el('index').setAttribute('aria-valuetext',x+' °C')
 el('prev').disabled=idx===0;el('next').disabled=idx===rows.length-1
 el('channels').innerHTML=y.map((v,j)=>`<button aria-pressed="${j===ch}" style="--c:${colors[j]}"><span>${set?'S':'T'+(j+1)} · ${set?'MAX31855':channels[j]}</span><span>${v.toFixed(2)} °C</span><b>${diff(v-x)} °C</b></button>`).join('')
 ;[...el('channels').children].forEach((b,j)=>b.onclick=()=>{ch=j;measure();el('channels').children[j].focus({preventScroll:true})})
 const d=data.map(r=>r[ch+1]),avg=d.reduce((a,v)=>a+v,0)/d.length,mae=d.reduce((a,v)=>a+Math.abs(v),0)/d.length
 stats('stats',[[t('Mean deviation','平均偏差'),diff(avg)+' °C'],[t('Mean absolute','平均绝对偏差'),mae.toFixed(2)+' °C'],[t('Peak absolute','最大绝对偏差'),Math.max(...d.map(Math.abs)).toFixed(2)+' °C']])
 say('caption',set?t('8 voltage inputs at 24 °C ambient. Type S simulation only.','环境 24 °C 下的 8 个 S 型模拟输入点，仅统计这套系统。'):'T'+(ch+1)+t(' · 15-point statistics. Tap a row to highlight a different channel.',' · 统计该通道全部 15 个点。点选其他通道可切换高亮曲线。'))
}
tabs('set',i=>{set=i;ch=0;el('index').max=i?7:14;el('index').value=i?4:6;measure()})
el('index').oninput=measure
el('prev').onclick=()=>{el('index').stepDown();measure()}
el('next').onclick=()=>{el('index').stepUp();measure()}
const slope=x=>emf('K',x)/.041276
const curve=Array.from({length:311},(_,j)=>{const x=j*5-200;return [x,slope(x)-x]})
function model(){
 const x=+el('temp').value
 const i=curve.findIndex(p=>p[0]>=x),a=curve.slice()
 if(a[i][0]!==x)a.splice(i,0,[x,slope(x)-x])
 say('hot',x+' °C')
 plot('curve',a,i,0,[-40,60,20],el('curve').clientWidth>490?[-200,0,250,500,750,1000,1350]:[-200,300,800,1350],t('Fixed-slope error in °C','固定斜率换算偏差，单位 °C'))
 stats('calc',[[t('Type K','K 型电势'),emf('K',x).toFixed(3)+' mV'],[t('Linear estimate','线性换算'),slope(x).toFixed(2)+' °C'],[t('Difference','换算偏差'),diff(slope(x)-x)+' °C']])
}
el('temp').oninput=model
pick();timing();measure();model()
window.addEventListener('resize',()=>{measure();model();fitPair()})
const pairs=[[.9982,-.0388],[.9976,.2083],[.9987,.0629],[.9989,.0424],[1.0016,-.1263],[1.0022,-.0208],[.9968,.0339],[1,.0732],[1.0054,.1715]]
const fitCurve=Array.from({length:31},(_,k)=>[k+35,...pairs.map(([m,c])=>(m-1)*(k+35)+c)])
function fitPair(){
 const [i,x]=vals(['pair','axis']),[m,c]=pairs[i],y=m*x+c
 plot('pairs',fitCurve,x-35,i,[-.25,.75,.25],[35,45,55,65],t('Fitted difference between channels in °C','拟合通道差值，单位 °C'))
 say('eqn','y = '+m+'x '+(c>0?'+ ':'− ')+Math.abs(c))
 stats('fit',[['TC'+(i+1)+' · x',x+' °C'],['TC'+(i+2)+' · '+t('fit','拟合值'),y.toFixed(3)+' °C'],['y − x',(y>x?'+':'')+(y-x).toFixed(3)+' °C']])
}
el('axis').oninput=el('pair').oninput=fitPair
fitPair()
