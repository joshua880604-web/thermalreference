(()=>{
const el=id=>document.getElementById('rx'+id), t=(e,c)=>document.documentElement.lang.startsWith('zh')?c:e
const rows=JSON.parse(el('Measured').dataset.rows), buttons=[...document.querySelectorAll('.rRow')]
let med=0,pct=1,idx=3,selected=null
const fmt=x=>x!==0&&Math.abs(x)<0.01?Number(x.toPrecision(3)).toString():x.toFixed(2)
const medium=m=>m?t('Air','空气'):t('Water','水')
function display(){
 const k=1+2*med+pct, x=rows[idx][k],y=rows[idx][k+4],d=rows[idx][0],limit=rows.at(-1)[k]
 for(const [key,n] of [['Media',med],['Pct',pct]]){
  Array.from(el(key).children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
 }
 const p=pct?90:50
 el('Speed').textContent=(med?t('Air · speed disputed (PDF 2.0, web 0.2 m/s)','空气流速待确认（PDF 2.0，网页 0.2 m/s）'):t('Water at 0.2 m/s','水流速 0.2 m/s'))+t(' · Time to '+p+'% of the step',' · 达到温差 '+p+'% 所需时间')
 buttons.forEach((b,i)=>{
  const a=rows[i][k],c=rows[i][k+4]
  b.setAttribute('aria-pressed',String(idx===i))
  b.setAttribute('aria-label',rows[i][0]+' mm, '+t('insulated ','绝缘式 ')+a+' s, '+t('welded ','接壳式 ')+c+' s')
  b.children[2].textContent=fmt(a);b.children[3].textContent=fmt(c)
  ;[a,c].forEach((v,j)=>b.children[1].children[j].style.width=100*v/limit+'%')
 })
 const faster=x>y?t('Welded','接壳式'):t('Insulated','绝缘式')
 const delta=fmt(Math.abs(x-y))
 const insight=x===y?t('Both junctions reach the target in '+fmt(x)+' s.','两种结构均用时 '+fmt(x)+' 秒。'):t(faster+' reaches the target '+delta+' s sooner.',faster+'提前 '+delta+' 秒达到目标。')
 el('Read').innerHTML=`<div><strong>${d} mm · t${p}</strong><div>${insight}</div></div><a href="#calculator">${t('Go to calculator','前往计算器')} ↓</a>`
 el('Pick').textContent=t('Chart selection','图表当前选择')+' · '+d+' mm · '+medium(med)+' · t'+p
 el('A').textContent=t('Use insulated','代入绝缘式')+' '+fmt(x)+' s'
 el('B').textContent=t('Use welded','代入接壳式')+' '+fmt(y)+' s'
}
buttons.forEach((b,i)=>b.onclick=()=>{idx=i;display()})
;['Media','Pct'].forEach((name,k)=>Array.from(el(name).children).forEach((b,i)=>b.onclick=()=>{if(k)pct=i;else med=i;display()}))
const fac=[Math.LN2,1,Math.LN10,Math.log(20)],tags=['t50','τ · t63.2','t90','t95']
let multiple=1
const elapsed=r=>{multiple=r;el('Slide').value=Math.round(r*1000);calculate()}
function importRow(type){
 const k=1+2*med+4*type
 selected={med,pct,d:rows[idx][0],type,other:rows[idx][k+1-pct]}
 el('Known').value=pct?'90':'50';el('Sec').value=rows[idx][k+pct];elapsed(fac[pct?2:0])
}
el('A').onclick=()=>importRow(0);el('B').onclick=()=>importRow(1)
el('Slide').oninput=e=>{multiple=e.target.valueAsNumber/1000;calculate()}
el('Example').onclick=()=>{idx=3;med=0;pct=0;display();el('Start').value=20;el('End').value=80;importRow(0)}
el('Reset').onclick=()=>{selected=null;el('Start').value=20;el('End').value=80;el('Known').value='tau';el('Sec').value=2;elapsed(1)}
for(const key of ['Start','End','Sec','Known'])el(key).oninput=()=>{if(key==='Sec'||key==='Known')selected=null;calculate()}
const marks=tags.map((tag,i)=>{
 const b=document.createElement('button');b.onclick=()=>elapsed(fac[i]);el('Times').appendChild(b);return b
})
function calculate(){
 const [sec,start,end]=['Sec','Start','End'].map(k=>el(k).valueAsNumber)
 const known=el('Known').value
 const error=!(sec>=0.000001&&sec<=1e6)?t('Enter a time from 0.000001 to 1,000,000 s.','请输入 0.000001 至 1,000,000 秒之间的时间。'):
 ![start,end].every(v=>v>=-273.15&&v<=10000)||start===end?t('Use two different temperatures from −273.15 to 10,000 °C.','请输入两个不同的温度值，范围为 −273.15 至 10,000 °C。'):''
 el('Error').hidden=!error;el('Error').textContent=error;el('Result').hidden=!!error
 if(error)return
 const tau=sec/(known==='50'?fac[0]:known==='90'?fac[2]:1)
 const temp=f=>start+(end-start)*f, frac=r=>-Math.expm1(-r)
 const W=Math.max(245,el('Chart').clientWidth),H=244,L=W<430?58:74,R=W-15,T=27,B=210
 const X=r=>L+(R-L)*r/5,Y=f=>T+(B-T)*(end>start?1-f:f)
 const line=(x,y,a,b,s='#dfe6ed',dash='')=>`<path d="M${x},${y} L${a},${b}" stroke="${s}" stroke-dasharray="${dash}" fill="none"/>`
 const label=(x,y,txt,anchor='middle',color='#526476')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}">${txt}</text>`
 let svg=label(L-8,15,'°C','end')
 for(let i=0;i<=4;i++){
  const f=i/4
  svg+=line(L,Y(f),R,Y(f))+label(L-7,Y(f)+4,Number(temp(f).toFixed(2)),'end')
 }
 for(let i=0;i<=5;i++)svg+=label(X(i),B+22,i===0?'0':i===1?'τ':i+'τ')
 let path='M'+X(0)+' '+Y(0)
 for(let i=1;i<=150;i++)path+=' L'+X(i/30)+' '+Y(frac(i/30))
 svg+=`<path d="${path} L${R} ${Y(0)} L${L} ${Y(0)} Z" fill="#138780" opacity=".07"/><path d="${path}" fill="none" stroke="#087d7d" stroke-width="3"/>`
 for(const i of [1,2]){
   let x=X(fac[i]),y=Y(frac(fac[i]))
   svg+=line(x,T,x,B,'#7c95a8','4 4')+label(x,T-10,i===1?'63.2%':'90%')+`<circle cx="${x}" cy="${y}" r="4" fill="#087d7d"/>`
 }
 if(selected){
  const r=selected.other/tau,h=selected.pct?0.5:0.9,x=X(r),y=Y(h)
  svg+=line(X(selected.pct?fac[0]:fac[2]),y,x,y,'#8554b7','2 2')
  svg+=`<path d="M${x} ${y-7} l7 7 -7 7 -7 -7 Z" fill="#7743a1" stroke="white" stroke-width="1.5"/>`
 }
 el('Legend').hidden=!selected
 if(selected)el('Legend').textContent=t('◆ Other measured crossing, scaled to this temperature step','◆ 另一个实测时间点，按输入温差换算示值')+' · t'+(selected.pct?'50':'90')
 const pt=frac(multiple),xx=X(multiple),yy=Y(pt)
 svg+=line(xx,T,xx,B,'#ce471a')+line(L,yy,xx,yy,'#ce471a','3 4')+`<circle cx="${xx}" cy="${yy}" r="6" stroke="white" stroke-width="2" fill="#df501c"/>`
 el('Chart').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('Model temperature over five time constants','五个时间常数内的模拟温度变化')}">${svg}</svg>`
 const val=fmt(multiple*tau)+' s · '+fmt(temp(pt))+' °C · '+(100*pt).toFixed(1)+'%'
 el('Point').textContent=val;el('Slide').setAttribute('aria-valuetext',val)
 marks.forEach((b,i)=>{
  b.innerHTML=`<span>${tags[i]}</span><strong>${fmt(fac[i]*tau)} s</strong>${fmt(temp(frac(fac[i])))} °C`
  b.setAttribute('aria-pressed',String(Math.abs(multiple-fac[i])<0.0005))
 })
 let msg=t('Calculated curve only. Select a response point or drag the slider to inspect the reading.','曲线为一阶模型计算结果。点选响应点或拖动滑块，可查看对应示值。')
 if(selected){
  const {d,type,med:m,pct:p,other}=selected
  const a='t'+(p?90:50),b='t'+(p?50:90),v=fmt(fac[p?0:2]*tau)
  msg=d+' mm · '+medium(m)+' · '+(type?t('Welded','接壳式'):t('Insulated','绝缘式'))+t(' · Fit to '+a+'. Predicted '+b+' = '+v+' s. Measured '+b+' = '+fmt(other)+' s.',' · 按实测 '+a+' 拟合。模型预测 '+b+' 为 '+v+' 秒，实测为 '+fmt(other)+' 秒。')
 }
 el('Diff').textContent=msg
}
display();calculate()
window.addEventListener('resize',calculate)
})();
// Step log
(()=>{
const $=name=>document.getElementById('rx'+name),t=(e,c)=>document.documentElement.lang.startsWith('zh')?c:e
const fractions=[.5,1-1/Math.E,.9,.95],tags=['t50','t63.2','t90','t95']
const f=n=>Number(n.toPrecision(4)).toString()
const demo=[0,2,10,24,39,51,60,66,70,73,75,77,78,79,80]
let example='',version=0
const box=$('LogData')
function demoData(cool){
 $('Ti').value=cool?100:20;$('Tf').value=cool?20:100;$('T0').value=1
 example=box.value='time_s,temperature_C\n0,20\n'.replace(',20',cool?',100':',20')+demo.map((v,i)=>(1+i*.5)+','+(cool?100-v:20+v)).join('\n')
 update()
}
const alertLog=msg=>{$('LogOut').hidden=true;$('LogMsg').textContent=msg;$('LogMsg').className='rxWarn'}
const dec=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i
function update(){
 version++
 const ti=$('Ti').valueAsNumber,tf=$('Tf').valueAsNumber,start=$('T0').valueAsNumber
 const demoMode=example&&box.value===example
 if(!box.value.trim())return alertLog(t('Paste two columns or open a CSV file.','粘贴两列数据，或导入 CSV 文件。'))
 if(!Number.isFinite(start)||!Number.isFinite(ti)||!Number.isFinite(tf)||ti===tf||Math.min(ti,tf)<-273.15||Math.max(ti,tf)>10000)return alertLog(t('Enter a step time and two distinct temperatures from −273.15 to 10,000 °C.','请填写阶跃时刻和两个不同的温度，范围为 −273.15 至 10,000 °C。'))
 const rows=box.value.trim().split(/\r\n?|\n/),data=[]
 if(rows.length>20001)return alertLog(t('Use up to 20,000 data rows.','最多支持 20,000 行数据。'))
 let prev=-Infinity
 for(let i=0;i<rows.length;i++){
  let l=rows[i].trim()
  if(!l)continue
  let a=l.split(/[,，;\t]/).map(v=>v.trim().replace(/^"([^"]*)"$/,'$1'))
  if(i===0&&a.length===2&&a.every(v=>/^[a-zA-Z\u4e00-\u9fff]/.test(v)&&!dec.test(v)))continue
  if(a.length!==2||a.some(v=>!dec.test(v)||!Number.isFinite(+v))||+a[1]<-273.15||+a[1]>10000)return alertLog(t('Check the two numeric columns at row ','第 ')+(i+1)+t('.',' 行有误，请检查时间和温度两列。'))
  const tm=+a[0]-start
  if(!Number.isFinite(tm)||tm<=prev)return alertLog(t('Time must increase at row ','时间必须递增，请检查第 ')+(i+1)+t('.',' 行。'))
  prev=tm
  if(tm>=0)data.push([tm,+a[1],(+a[1]-ti)/(tf-ti)])
 }
 if(data.length<2||data.length>20000)return alertLog(t('Use 2–20,000 samples at or after the step.','阶跃时刻起至少需要 2 个采样点，最多 20,000 个。'))
 const hits=fractions.map(k=>{
  if(data[0][2]>=k)return null
  for(let j=1;j<data.length;j++){
   const [x,,y]=data[j], [x0,,y0]=data[j-1]
   if(y>=k)return x0+(x-x0)*(k-y0)/(y-y0)
  }
  return null
 })
 const tau=hits[1],fit=tau!==null&&tau>0
 const msg=$('LogMsg')
 msg.className=''
 msg.textContent=(demoMode?t('Simulated example','模拟示例'):t('Input data','输入记录'))+' · '+data.length+t(' samples from the step onward',' 个阶跃后采样点')+(data[0][2]>=.5?t(' · Recording starts at or beyond 50%.',' · 首个点已达到或超过 50%。'):'')
 if(data.some((x,i)=>i&&x[2]<data[i-1][2]))msg.textContent+=t(' · Reversal detected. Check the first crossings for noise.',' · 检测到反向变化，请核查噪声是否提前触发读数。')
 $('LogOut').hidden=false;$('LogName').textContent=demoMode?t('Simulated samples','模拟采样'):t('Your samples','输入采样')
 $('FitName').hidden=!fit
 const limits=fractions.map(v=>ti+(tf-ti)*v)
 $('LogValues').innerHTML=hits.map((h,i)=>`<div>${tags[i]}<b>${h===null?'—':f(h)+' s'}</b>${f(limits[i])} °C</div>`).join('')
 let result=t('A dash means no pair of samples brackets this threshold.','横线表示记录中没有可用于确定该响应点的相邻数据。')
 if(fit&&hits[2]!==null){
  const est=tau*Math.LN10
  result=t('Predicted t90 ','模型预测 t90 为 ')+f(est)+' s'+t('. Interpolated t90 ','，插值结果为 ')+f(hits[2])+' s'+t('. Absolute difference ','，相差 ')+f(Math.abs(est-hits[2]))+' s'+t('.','。')
 }
 $('LogCompare').textContent=result
 const output=['input_kind,step_at_s,initial_C,final_C,point,threshold_C,elapsed_s,model_s',...hits.map((v,i)=>[demoMode?'demo':'user',start,ti,tf,tags[i],f(limits[i]),v===null?'':f(v),fit?f(-tau*Math.log1p(-fractions[i])):''].join(','))].join('\r\n')
 $('LogDownload').href='data:text/csv;charset=utf-8,'+encodeURIComponent(output)
 const plot=$('LogPlot'),w=Math.max(236,plot.clientWidth),r=w-26,lo=Math.min(ti,tf,...data.map(a=>a[1])),hi=Math.max(ti,tf,...data.map(a=>a[1])),duration=data.at(-1)[0]
 const X=x=>58+x/duration*(r-58),Y=y=>194-170*(y-lo)/(hi-lo)
 let svg=''
 for(let i=0;i<=4;i++){
  const v=lo+(hi-lo)*i/4,y=Y(v)
  svg+=`<path d="M58 ${y}H${r}" stroke="#dce5ed"/><text x="51" y="${y+4}" text-anchor="end">${f(v)}</text>`
 }
 for(let i=0;i<=4;i+=w<420?2:1){
  const v=duration*(i/4)
  svg+=`<text x="${X(v)}" y="215" text-anchor="middle">${f(v)}${i===4?' s':''}</text>`
 }
 svg+='<text x="51" y="13" text-anchor="end">°C</text>'
 const point=(x,y)=>X(x).toFixed(2)+' '+Y(y).toFixed(2)
 const line=(path,style)=>`<path d="M${path.join(' L')}" fill="none" stroke-width="2.4" ${style}/>`
 if(fit)svg+=line(Array.from({length:201},(_,j)=>{const v=duration*(j/200);return point(v,ti+(tf-ti)*(-Math.expm1(-v/tau)))}),'stroke="#bd501c" stroke-dasharray="5 4"')
 svg+=line(data.map(([x,y])=>point(x,y)),'stroke="#087876"')
 if(data.length<=75)svg+=data.map(([x,y])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="2.6" fill="#087876"/>`).join('')
 for(const j of [1,2])if(hits[j]!==null){
  const x=X(hits[j]),y=Y(limits[j])
  svg+=`<path d="M${x} ${y}V194" stroke="#46627e" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="4.5" fill="#163e5c" stroke="white" stroke-width="1.4"/><text x="${Math.max(76,Math.min(r-16,x))}" y="${j===1?y+19:y-10}" text-anchor="middle">${tags[j]}</text>`
 }
 plot.innerHTML=`<svg role="img" aria-label="${t('Temperature against elapsed seconds','温度随阶跃后时间的变化')}" viewBox="0 0 ${w} 225">${svg}</svg>`
}
$('Heat').onclick=()=>demoData(false);$('Cool').onclick=()=>demoData(true)
$('Clear').onclick=()=>{box.value='';example='';update();box.focus()}
$('Import').onclick=()=>$('File').click()
$('File').onchange=async()=>{
 const file=$('File').files[0]
 if(!file)return
 $('File').value=''
 const now=++version
 if(file.size>2e6)return alertLog(t('Choose a file under 2 MB.','请选择不超过 2 MB 的文件。'))
 try{
  const text=await file.text()
  if(now!==version)return
  box.value=text;example='';update()
 }catch{alertLog(t('Unable to open this file.','文件读取失败。'))}
}
for(const k of ['LogData','Ti','Tf','T0'])$(k).oninput=update
window.addEventListener('resize',()=>{if(!$('LogOut').hidden)update()})
demoData(false)
})()
