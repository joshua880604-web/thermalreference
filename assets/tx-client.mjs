import {emf} from './math.mjs'
import {tiPoints,repeats} from './tx-data.mjs'
const t=(e,z)=>document.documentElement.lang.startsWith('zh')?z:e
const el=k=>document.getElementById('tx-'+k), say=(k,v)=>el(k).textContent=t(v,typeof v==='string'?v.replace(/\. (?=[\u4e00-\u9fff])/g,'。'):v)
function flag(k,v,warn=false){say(k,v);el(k).classList.toggle('tx-warn',warn)}
function select(k,n){[...el(k).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n))}
function tabs(k,f){[...el(k).children].forEach((b,i)=>b.onclick=()=>{select(k,i);f(i)})}
const fix=(x,n)=>Math.abs(x)<0.5*10**-n?(0).toFixed(n):x.toFixed(n)
const signed=(x,n)=>(x>=0.5*10**-n?'+':'')+fix(x,n)
const small=x=>String(+x.toFixed(3))
const coord=(e,node)=>Math.min(1,Math.max(0,((e.clientX-node.getBoundingClientRect().left)/node.getBoundingClientRect().width*600-76)/486))
function graph(k,pts,f,ticks,units,hint,markers=false){
 const ys=pts.flatMap(v=>v.slice(1)),lo=Math.min(...ys),hi=Math.max(...ys)
 const bottom=lo-(hi-lo)*.08,top=hi+(hi-lo)*.08
 const X=x=>76+x*486,Y=y=>22+180*(top-y)/(top-bottom)
 let s=`<svg viewBox="0 0 600 250" role="img" aria-label="${hint}"><text x="9" y="17">${units}</text>`
 for(let i=0;i<=4;i++){
  const v=lo+i*(hi-lo)/4, y=Y(v)
  s+=`<path d="M76 ${y}H562" stroke="#dae3ea"/><text text-anchor="end" x="68" y="${y+5}" ${small(v).length>6?'textLength="61" lengthAdjust="spacingAndGlyphs"':''}>${small(v)}</text>`
 }
 for(const [frac,label] of ticks)s+=`<text x="${X(frac)}" text-anchor="middle" y="231">${label}</text>`
 const color=['','#087977','#cd5726']
 for(const j of [1,2]){
  s+=`<polyline fill="none" points="${pts.map(p=>X(p[0])+','+Y(p[j])).join(' ')}" stroke="${color[j]}" stroke-width="${j===1?3:2.5}" ${j===2?'stroke-dasharray="8 6"':''}/>`
  if(markers&&j===1)s+=pts.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" fill="#087977" r="${pts.length>10?1.8:4}"/>`).join('')
 }
 s+=`<path d="M${X(f)} 12V206" stroke="#476071" stroke-dasharray="3 3"/>`
 for(const j of [1,2]){
  const v=markers?pts[Math.round(f*(pts.length-1))][j]:pts[0][j]+f*(pts[1][j]-pts[0][j])
  s+=`<circle cx="${X(f)}" cy="${Y(v)}" r="${j===1?7:4}" fill="${color[j]}" stroke="white" stroke-width="1.5"/>`
 }
 el(k).innerHTML=s+'</svg>'
}
const external=el('route').textContent
tabs('power',i=>{
 el('external').style.display=i?'none':''
 el('internal').style.display=i?'':'none'
 say('route',i?t('Module excitation + → TX + → TX − → current return on the same channel. Do not add a second supply.','通道配电正端 → 变送器正极 → 变送器负极 → 同一通道的电流回流端。不要再串入第二个电源。'):external)
})
const spanFields=['low','high','cold','pl','ph','x'].map(el)
const cases=[[0,1000,25,0,1000,500],[0,1000,25,0,800,500],[0,1000,50,0,1000,500],[0,150,25,0,150,75]]
let inv=false,previous=null,span='',targets=[]
const sane=x=>Number.isFinite(x)&&x>=-270&&x<=1372
function draw(){
 const [lo,hi,c,l,h,x]=spanFields.map(e=>e.valueAsNumber)
 sheet(lo,hi)
 const fail=msg=>{el('good').hidden=true;flag('out',msg,true);previous=null}
 if(![lo,hi,c,l,h].every(sane)||lo>=hi||l>=h||!Number.isFinite(x))return fail(t('Fill all fields. Both spans must rise and temperature settings must be within −270 to 1372 °C.','请填全各项，两个量程均须递增。温度设置限 −270 至 1372 °C。'))
 if(inv?(x<4||x>20):(x<lo||x>hi))return fail(inv?t('Outside 4–20 mA. Check overrange and alarm settings before interpreting the signal.','电流超出 4–20 mA。先核对超量程和报警设置。'):t('The tip is outside the configured span.','测量端温度超出变送器量程。'))
 const f=inv?(x-4)/16:(x-lo)/(hi-lo),temp=inv?lo+f*(hi-lo):x,ma=4+16*f,plc=l+f*(h-l),diff=plc-temp
 previous=[temp,ma]
 el('good').hidden=false
 el('travel').value=f*10000
 el('travel').setAttribute('aria-valuetext',fix(ma,3)+' mA')
 say('mv',fix(emf('K',temp)-emf('K',c),3)+' mV')
 say('ma',fix(ma,3)+' mA')
 say('display',fix(plc,2)+' °C')
 graph('scale',[[0,lo,l],[1,hi,h]],f,[[0,'4'],[.25,'8'],[.5,'12'],[.75,'16'],[1,'20 mA']],'°C',t('Tip and PLC temperatures against current','电流对应的测量端温度与 PLC 示值'))
 const match=l===lo&&h===hi
 flag('out',t('Tip ','测量端 ')+fix(temp,2)+' °C · '+t('PLC error ','PLC 偏差 ')+signed(diff,2)+' °C. '+(match?t('The two scales coincide.','两条量程线重合。'):t('Check both PLC endpoints. A match at one point is not enough.','两端量程不一致，单点重合仍须复核上下限。')), !match)
}
function setMode(i){inv=!!i;select('direction',i);say('l-x',i?t('Loop current','回路电流'):t('Tip temperature','测量端温度'));el('x').nextElementSibling.textContent=i?'mA':'°C'}
tabs('direction',i=>{if(i===+inv)return;setMode(i);el('x').value=previous?previous[i]:'';draw()})
tabs('cases',i=>{setMode(0);cases[i].forEach((v,j)=>spanFields[j].value=v);draw()})
function move(f){
 const a=el('low').valueAsNumber,b=el('high').valueAsNumber
 el('x').value=+(inv?4+16*f:a+(b-a)*f).toFixed(10)
 select('cases',-1);draw()
}
el('travel').oninput=()=>move(+el('travel').value/10000)
el('scale').onclick=e=>move(coord(e,el('scale')))
spanFields.forEach(n=>n.oninput=()=>{select('cases',-1);draw()})
const circuit=['supply','need','imax','ai','wire','drop'].map(el)
function budget(){
 const [s,u,i,a,w,d]=circuit.map(x=>x.valueAsNumber)
 if(![s,u,i,a,w,d].every(v=>Number.isFinite(v)&&v>=0&&v<=100000)||!s||!u||i<20||i>100){
  el('budget').innerHTML=''
  return flag('volts',t('Use positive voltages, 20–100 mA design current, and nonnegative resistances and drops.','供电和最低工作电压应为正，校核电流限 20–100 mA，电阻与压降不能为负。'),true)
 }
 const r=a+w,drop=i*r/1000,available=s-drop-d,margin=available-u,max=(s-u-d)*1000/i
 const rows=[[t('TX minimum','变送器最低电压'),u],[t('Resistive drop','电阻压降'),drop],[t('Other drops','其他压降'),d]]
 const bound=Math.max(s,u+drop+d)
 el('budget').innerHTML=rows.map(([label,v])=>`<div class="tx-bar"><span>${label}</span><div><i style="width:${100*v/bound}%"></i></div><b>${fix(v,3)} V</b></div>`).join('')
 flag('volts',t('Voltage budget at TX ','变送器端可用电压 ')+fix(available,3)+' V · '+t('Margin ','余量 ')+signed(margin,3)+' V. '+(max>=0?t('Total resistance limit ','总电阻上限 ')+fix(max,1)+' Ω. ':'')+(margin<=0?t('No positive margin. Recheck supply and loads.','无正余量，检查电源和串联负载。'):t('Check the upper voltage limit separately.','另需校核最大允许端电压。')),margin<=0)
}
circuit.forEach(n=>n.oninput=budget)
let series=0,metric=0
const samples=repeats.map((x,i)=>[i+1,12,x])
const avg=repeats.reduce((a,b)=>a+b)/repeats.length
const sd=Math.sqrt(repeats.reduce((v,y)=>v+(y-avg)**2,0)/(repeats.length-1))
function plot(){
 const pts=series?samples:tiPoints,i=+el('point').value,n=pts.length-1
 const ticks=series?pts.map((_,j)=>[j/n,'#'+(j+1)]):[0,40,80,120,157].map(j=>[j/n,pts[j][0]+(j===157?'°C':'')])
 const [x,a,b]=pts[i]
 say('range',series?'0–1200 °C · 600 °C':'−200–1372 °C · 24 V')
 say('baseline',metric?t('Ideal','理论值'):t('Zero error','零偏差'))
 graph('measured',pts.map(([,ideal,y],j)=>[j/n,metric?y:+((y-ideal)*1000).toFixed(1),metric?ideal:0]),i/n,ticks,metric?'mA':'µA',t('Measured loop output or error by test point','各试验点的回路电流或与理论值之差'),true)
 say('label',series?'600 °C · #'+x:x+' °C')
 el('point').setAttribute('aria-valuetext',el('label').textContent)
 el('prev').disabled=i===0;el('next').disabled=i===n
 say('ideal',a.toFixed(4)+' mA');say('actual',b.toFixed(4)+' mA');say('diff',signed(1000*(b-a),1)+' µA')
 flag('testnote',series?t('Mean ','均值 ')+avg.toFixed(5)+' mA · '+t('Sample standard deviation ','样本标准差 ')+(sd*1000).toFixed(2)+' µA. '+t('These six points repeat the same input.','六次读数对应同一输入。'):t('Largest absolute deviation from the printed ideal column is 3.3 µA at −190 °C. Select a point or use the slider.','按印刷表中理论电流列计算，最大绝对偏差为 3.3 µA，出现在 −190 °C。可点图或拖动滑块。'))
}
tabs('series',i=>{series=i;el('point').max=i?5:157;el('point').value=i?0:80;plot()})
tabs('metric',i=>{metric=i;plot()})
el('point').oninput=plot
el('prev').onclick=()=>{el('point').stepDown();plot()}
el('next').onclick=()=>{el('point').stepUp();plot()}
el('measured').onclick=e=>{el('point').value=Math.round(coord(e,el('measured'))*el('point').max);plot()}
function sheet(lo,hi){
 const tag=lo+'|'+hi
 if(tag===span)return
 span=tag
 if(!sane(lo)||!sane(hi)||hi<=lo){
  targets=[];el('sheet').innerHTML='';say('span','');el('download').disabled=true
  return flag('report',t('Correct the transmitter limits above.','请先修正上方变送器量程。'),true)
 }
 say('span',t('Transmitter span from calculator · ','取自换算器的变送器量程 · ')+lo+' → '+hi+' °C')
 targets=Array.from({length:5},(_,i)=>[lo+i*(hi-lo)/4,4+4*i])
 el('sheet').innerHTML=`<div class="tx-row"><b>°C</b><b>${t('Target','理论')} mA</b><b>${t('Read','实测')} mA</b><b>Δ µA</b></div>`+targets.map(([temp,i],j)=>`<div class="tx-row"><span>${small(temp)}</span><span>${i}</span><input type="number" step="any" placeholder="—" id="tx-check${j}" aria-label="${small(temp)} °C ${t('reading','实测')} mA"><span id="tx-err${j}">—</span></div>`).join('')
 el('sheet').oninput=report
 report()
}
function report(){
 let max=-1,count=0,bad=false
 const lines=['simulated_C,ideal_mA,measured_mA,error_uA']
 targets.forEach(([x,i],j)=>{
  const e=el('check'+j),v=e.valueAsNumber
  const invalid=e.validity.badInput||e.value!==''&&(!Number.isFinite(v)||v<0||v>100)
  bad||=invalid
  const ok=!invalid&&e.value!=='',d=(v-i)*1000
  say('err'+j,invalid?'?':ok?signed(d,2):'—')
  if(ok){max=Math.max(max,Math.abs(d));count++}
  lines.push([x,i,ok?v:'',ok?d.toFixed(4):''].join(','))
 })
 el('download').disabled=bad||!targets.length
 flag('report',bad?t('Use readings between 0 and 100 mA.','读数输入范围为 0–100 mA。'):count?count+'/5 · '+t('Largest absolute difference entered ','已填点最大绝对偏差 ')+fix(max,2)+' µA. '+t('No pass/fail rule applied.','未作合格判定。'):t('Enter readings to compare them with the ideal current.','填入实测电流后，逐点显示与理论值的差。'),bad)
 return lines.join('\r\n')
}
el('clear').onclick=()=>{if(targets.length){el('sheet').querySelectorAll('input').forEach(n=>n.value='');report()}}
el('download').onclick=()=>{const a=document.createElement('a');a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(report());a.download='type-k-five-points.csv';a.click()}
draw();budget();plot()
