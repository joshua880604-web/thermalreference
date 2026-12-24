import {rules,limit,expr,volts,names} from './accuracy-data.mjs'
const zh=document.documentElement.lang.startsWith('zh'),t=(en,cn)=>zh?cn:en
const $=id=>document.getElementById(id), put=(id,v)=>$(id).textContent=v, labels=names(zh)
const fmt=(n,d=3)=>String(+n.toFixed(d)), sign=n=>(n>0?'+':'')+n.toFixed(2)
const colors=['#00786e','#295aa0','#8c488f','#cc581d','#785918']
const line=(x,y,x2,y2,col='#dce4e9',extra='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${col}" ${extra}/>`
const txt=(x,y,s,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="12" fill="#485e72">${s}</text>`
const buttons=(id,i)=>[...$(id).children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
let C=800,F=false,idx=0,series=400
const temp=c=>F?c*1.8+32:c,delta=c=>c*(F?1.8:1),unit=()=>F?'°F':'°C'
function setTemp(c){
 C=c;$('aTemp').value=Number.isFinite(c)?fmt(temp(c),7):'';render()
}
function render(){
 const k=$('aType').value,m=$('aMIMS').checked&&k==='E',rr=rules(k,m),u=unit()
 $('amims').hidden=k!=='E'
 for(const [i,o] of [...$('aFocus').options].entries())o.disabled=!rr[i].length
 if(!rr[idx].length)idx=rr.findIndex(r=>r.length)
 $('aFocus').value=idx
 const lo=Math.min(...rr.flat().map(q=>q[0])),hi=Math.max(...rr.flat().map(q=>q[1])),range=$('aRange')
 range.min=temp(lo);range.max=temp(hi);range.step='any'
 const valid=C>=lo&&C<=hi
 range.value=valid?temp(C):temp(C>hi?hi:lo)
 range.setAttribute('aria-valuetext',valid?fmt(temp(C))+' '+u:t('Outside range','超出范围'))
 put('aUnit',u)
 const r=rr[idx],v=limit(r,C),a=r.find(([x,y])=>C>=x&&C<=y)
 put('aName',k+' · '+labels[idx]+(valid?' · '+fmt(temp(C))+' '+u:''))
 const unavailable=t('Outside scope','不在适用范围')
 put('aLimit',v===null?unavailable:'±'+delta(v).toFixed(3)+' '+u)
 const intervals=r.map(([x,y])=>temp(x)+' … '+temp(y)).join(' / ')+' '+u
 put('aCalc',v===null?t('Select a point within ','请选择以下温区 ')+intervals:expr(a)+' · t = '+fmt(C)+' °C'+(F?t(' · × 1.8 for °F differences',' · 温差乘 1.8 转为 °F'):''))
 put('aAxis',t('Tolerance magnitude','允差绝对值')+' ('+u+')  /  '+t('Temperature','温度')+' ('+u+')')
 const svg=$('aChart'),w=svg.clientWidth,h=235,left=37,end=w-20,base=h-30
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`)
 svg.setAttribute('aria-label',$('aName').textContent+' '+$('aLimit').textContent)
 const peak=Math.max(...rr.flat().map(q=>delta(Math.max(limit([q],q[0]),limit([q],q[1])))))
 const max=[4,6,8,10,12,16,20,24].find(v=>v>=peak)
 const x=c=>left+(c-lo)/(hi-lo)*(end-left),y=v=>base-delta(v)/max*(base-14)
 let html=''
 for(let i=0;i<=4;i++){
  const b=base-(base-14)*i/4
  html+=line(left,b,end,b)+txt(left-6,b+4,max*i/4,'end')
 }
 const step=[50,100,200,250,400,500,1000].find(z=>(hi-lo)/z<=(w<490?4:7))
 const ticks=[lo]
 for(let c=Math.ceil(lo/step)*step;c<hi;c+=step){
  if((x(c)-x(lo))>46 && (x(hi)-x(c))>50)ticks.push(c)
 }
 ticks.push(hi)
 ticks.forEach(z=>html+=txt(x(z),base+21,fmt(temp(z)),z===lo?'start':z===hi?'end':'middle'))
 if(valid)html+=line(x(C),8,x(C),base,'#47596d','stroke-dasharray="3 3"')
 for(const i of [...rr.keys()].filter(i=>i!==idx).concat(idx)){
  for(const q of rr[i]){
   const [l,b,f,p,d]=q
   const pts=[l,...(d?[d]:[-f/p,0,f/p]).filter(z=>z>l&&z<b),b]
   const path=pts.map(c=>x(c)+','+y(limit([q],c))).join(' ')
   html+=`<polyline points="${path}" fill="none" stroke="${colors[i]}" stroke-width="${i===idx?3.4:2.1}" opacity="${i===idx?1:.65}" stroke-dasharray="${i>=3?'7 4':'none'}"/>`
  }
  const value=limit(rr[i],C)
  if(value!==null)html+=`<circle cx="${x(C)}" cy="${y(value)}" r="${i===idx?5:3.5}" fill="${colors[i]}" stroke="white" stroke-width="1.5"/>`
 }
 svg.innerHTML=html
 const pick=e=>{let z=(e.clientX-svg.getBoundingClientRect().left-left)/(end-left);setTemp(Math.round(lo+(hi-lo)*Math.min(1,Math.max(0,z))))}
 svg.onclick=pick
 $('aLegend').innerHTML=rr.map((row,i)=>{
  const value=limit(row,C)
  return `<button data-row="${i}" aria-pressed="${i===idx}" ${row.length?'':'disabled'}><span><i style="border-color:${colors[i]};border-style:${i>=3?'dashed':'solid'}"></i>${labels[i]}</span><b>${value===null?'—':'±'+delta(value).toFixed(3)+' '+u}</b></button>`
 }).join('')
 put('aHint',!valid?t('Enter a temperature from ','请输入此范围内的温度 ')+temp(lo)+' … '+temp(hi)+' '+u:t('Tap the graph or select a grade. Curves can overlap. A dash means no listed limit at that point.','点选图表可改变温度，选择等级可突出曲线。部分曲线重合，短横线表示该点没有列示限值。'))
}
$('aLegend').onclick=e=>{const b=e.target.closest('button');if(b){idx=+b.dataset.row;render();$('aLegend').children[idx].focus({preventScroll:true})}}
$('aFocus').onchange=e=>{idx=+e.target.value;render()}
$('aType').onchange=$('aMIMS').onchange=render
$('aTemp').oninput=e=>{const v=e.target.valueAsNumber;C=F?+((v-32)/1.8).toFixed(9):v;render()}
$('aRange').oninput=e=>setTemp(+((F?(e.target.valueAsNumber-32)/1.8:e.target.valueAsNumber)).toFixed(1))
$('aRange').onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();const b=e.target;const v=Math.max(+b.min,Math.min(+b.max,+b.value+(['ArrowUp','ArrowRight'].includes(e.key)?1:-1)));setTemp(F?+((v-32)/1.8).toFixed(8):v)}}
;[...$('aUnits').children].forEach((b,i)=>b.onclick=()=>{F=!!i;buttons('aUnits',i);setTemp(C)})
$('aReset').onclick=()=>{idx=0;F=false;$('aType').value='K';$('aMIMS').checked=false;buttons('aUnits',0);setTemp(800)}
function example(){
 const k=$('ck').valueAsNumber,s=$('cs').valueAsNumber,adj=$('cAdj').checked
 const ok=k>=33.120&&k<=33.430&&s>=7.320&&s<=7.374
 $('cMarker').hidden=!ok
 if(!ok){[0,1,2].forEach(i=>put('c'+i,'—'));put('cOut',t('Check both input ranges.','请核对两个输入范围。'));return}
 const a=(k-33.275)/.041,b=adj?(7.347-s)/.011:0,z=a+b,d=3.2-Math.abs(z)
 put('c0',sign(a));put('c1',adj?sign(b):t('Off','未计入'));put('c2',sign(z))
 $('cMarker').style.left=50+z*100/14+'%'
 $('cOut').classList.toggle('over',d<0)
 put('cOut',(k===33.364&&s===7.339?t('Source values','原例读数'):t('Simulation','模拟读数'))+(!adj?t(' · Unadjusted',' · 未修正'):'')+' · '+(d>=0?t('Inside by ','距最近限值还有 '):t('Outside by ','超过限值 '))+Math.abs(d).toFixed(3)+' °C')
}
for(const id of ['ck','cs','cAdj'])$(id).oninput=example
for(const id of ['cDemo','cReset'])$(id).onclick=()=>{$('ck').value=id==='cDemo'?'33.380':'33.364';$('cs').value='7.339';$('cAdj').checked=true;example()}
function scatter(){
 const v=volts[series],n=v.length,m=v.reduce((a,b)=>a+b)/n,d=v.map(a=>a-m),s=Math.sqrt(d.reduce((a,b)=>a+b*b,0)/(n-1)),svg=$('rPlot'),w=svg.clientWidth
 put('rNote',series===1000?t('C · 10 single readings from a separate test','资料 C · 另一项试验的 10 次单独读数'):t('B · 6 group means, 4 readings per group','资料 B · 6 组均值，每组 4 次读数'))
 put('r0',(m/1000).toFixed(5));put('r1',Math.max(...v)-Math.min(...v));put('r2',s.toFixed(2))
 svg.setAttribute('viewBox',`0 0 ${w} 224`)
 let h=''
 for(let j=-6;j<=6;j+=3){let y=104-14*j;h+=line(30,y,w-2,y,j?'#dce5ea':'#667d94')+txt(21,y+4,j,'end')}
 const msg=i=>`#${i+1}　${(v[i]/1000).toFixed(3)} mV　${sign(d[i])} μV`
 v.forEach((a,i)=>{const x=30+(w-32)*(i+.5)/n,y=104-d[i]*14
 h+=line(x,104,x,y,'#9bcac5','stroke-width="4"')+`<circle cx="${x}" cy="${y}" r="7" fill="#00786e" stroke="white" stroke-width="1.5" tabindex="0" aria-label="${msg(i)}"/>`+txt(x,215,i+1)})
 svg.innerHTML=h
 const dots=svg.querySelectorAll('circle'),show=i=>{dots.forEach((p,j)=>p.setAttribute('fill',j===i?'#df501f':'#00786e'));put('rPoint',msg(i))}
 dots.forEach((p,i)=>p.onpointerenter=p.onclick=p.onfocus=()=>show(i));show(0)
}
;[...$('rTabs').children].forEach((b,i)=>b.onclick=()=>{series=[400,600,1000][i];buttons('rTabs',i);scatter()})
for(const id of ['aMain','acCase','acRep'])$(id).hidden=false
render();example();scatter()
window.addEventListener('resize',()=>{render();scatter()})
