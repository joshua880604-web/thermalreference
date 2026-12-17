(()=>{
 const root=document.getElementById('life')
 const el=id=>document.getElementById('hl-'+id)
 const t=(a,b)=>document.documentElement.lang==='en'?a:b
 const data=el('data').textContent.trim().split(/\r?\n/).slice(1).map(row=>row.split(','))
 const air=data.filter(row=>row[3]).map(r=>[+r[1],+r[3]])
 const q=[5.1,11,20.5],series=q.map(v=>data.filter(r=>+r[1]===v&&r[2]).map(r=>+r[4]))
 const tabs=[...root.querySelectorAll('.kn-tabs button')],plot=el('plot')
 const blue='#07658a',orange='#bf420c',green='#087865',red='#b22636',ink='#52687c',cols=[blue,green,orange]
 let mode=0,us=false,avg=false,points=[]
 const n=id=>+el(id).value
 const unit=()=>us?'W/in²':'W/cm²',deg=()=>us?'°F':'°C'
 const temp=v=>Math.round(us?v*1.8+32:v),density=v=>(us?v*6.4516:v).toFixed(1)
 const fmt=v=>v.toLocaleString('en-US'),signed=v=>(v>0?'+':'')+v
 const mean=vs=>vs.slice(-5).reduce((a,b)=>a+b,0)/5
 function stats(list){
  el('stats').innerHTML=list.map(([k,v,c])=>`<div><span>${k}</span><strong style="color:${c}">${v}</strong></div>`).join('')
 }
 function table(head,rows,highlight=[]){
  el('table').innerHTML='<thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map((row,i)=>`<tr class="${highlight.includes(i)?'hl-selected':''}">${row.map(x=>'<td>'+x+'</td>').join('')}</tr>`).join('')+'</tbody>'
 }
 function paint(){
  const w=Math.max(plot.clientWidth,210),sm=w<500,h=sm?234:252,L=sm?36:47,R=w-(sm?19:26),T=26,B=h-44
  const text=(x,y,v,c=ink,anchor='middle',size=sm?10.5:12,bold=470)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${c}" font-weight="${bold}">${v}</text>`
  const line=(x,y,a,b,c,width=1,dash='')=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash}"/>`
  const dot=(x,y,c,r,fill='white')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="2"/>`
  const path=(pts,c,dash='')=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" stroke="${c}" fill="none" stroke-linejoin="round" stroke-width="2.5" stroke-dasharray="${dash}"/>`
  const rect=(x,y,ww,hh,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="${fill}" rx="${rx}"/>`
  let svg=''
  plot.setAttribute('viewBox',`0 0 ${w} ${h}`)
  el('unit').hidden=mode!==0
  el('unit').textContent=us?'°C · W/cm²':'°F · W/in²'
  el('details').hidden=mode===2
  plot.setAttribute('tabindex',mode===2?'-1':'0')
  const info=(title,meta,foot)=>{
   el('heading').textContent=title;el('meta').textContent=meta;el('foot').textContent=foot
   plot.setAttribute('aria-label',title+' · '+meta+'. '+foot)
  }
  if(mode===2){
   const p=n('power'),d=n('od'),total=n('total'),a=n('active')
   const valid=[p,d,total,a].every(v=>Number.isFinite(v)&&v>=0.01&&v<=1e6)&&a<=total
   info(t('Where does the heat leave the tube?','热量从哪一段散出？'),t('Calculated example · Uniform power over the active section','几何算例 · 假定发热段功率均匀分布'),valid?t('Only the colored section counts toward heated area. The cold ends are drawn symmetrically. No temperature or lifetime is inferred.','只计入橙色发热段。示意图将两端冷区等分，不推算温度或寿命。'):t('Use positive values from 0.01 to 1,000,000. Heated length cannot exceed total length.','请输入 0.01 至 1,000,000 之间的正数，发热长度不能超过全长。'))
   plot.hidden=false
   if(!valid){el('stats').textContent='';plot.innerHTML='';plot.style.display='none';return}
   plot.style.display=''
   const load=len=>100*p/(Math.PI*d*len),fixed=v=>(v<0.01||v>9999)?v.toExponential(2):v.toFixed(2)
   stats([[t('Using full length','按全长'),fixed(load(total)),ink],[t('Active only','按发热段'),fixed(load(a)),orange],[t('Correction','修正幅度'),signed(+((total/a-1)*100).toFixed(1))+'%',blue]])
   const x=15,end=w-15,length=end-x,hot=length*a/total,start=(w-hot)/2,y=h/2-14
   svg+=text(w/2,19,'W/cm²',ink)+rect(x,y-23,length,46,'#dbe6ee',6)+rect(start,y-23,hot,46,'#ffe1bf',2)
   svg+=line(0,y,x,y,ink,4)+line(end,y,w,y,ink,4)+line(x,y,start,y,ink,2)+line(start+hot,y,end,y,ink,2)
   let coil=[[start,y]],turns=Math.max(1,Math.floor(hot/12))
   for(let i=0;i<turns;i++)coil.push([start+hot*(i+.25)/turns,y-12],[start+hot*(i+.75)/turns,y+12])
   svg+=path([...coil,[start+hot,y]],orange)
   for(const [a1,b1,yy,c,v] of [[start,start+hot,y-40,orange,t('Heated','发热段')+' · '+a+' mm'],[x,end,y+42,ink,t('Overall','全长')+' · '+total+' mm']]){
    svg+=line(a1,yy,b1,yy,c,1.5)+line(a1,yy-6,a1,yy+6,c)+line(b1,yy-6,b1,yy+6,c)+text(w/2,yy+(yy>y?21:-10),v,c,'middle',13,650)
   }
   svg+=text(w/2,h-13,t('Heated area','发热面积')+'  '+fixed(Math.PI*d*a/100)+' cm²',blue,'middle',13,630)
  }else{
   plot.style.display=''
   const water=mode===1
   const scale=water?[0,10000,2000]:us?[1000,1800,200]:[550,950,100]
   const [lo,hi,step]=scale
   const X=i=>L+(R-L)*i/(water?19:11),Y=v=>B-(B-T)*(v-lo)/(hi-lo)
   points=Array.from({length:water?20:12},(_,i)=>X(i))
   svg+=text(L,12,water?t('Holding Rp (Ω·cm²)','保温态 Rp (Ω·cm²)'):t('Sheath temperature','管表温度')+' ('+deg()+')',ink,'start')
   if(water&&avg)svg+=rect(X(14.5),T,R-X(14.5),B-T,'#edf4fb')
   for(let z=lo;z<=hi;z+=step)svg+=line(L,Y(z),R,Y(z),'#dbe5eb')+text(L-6,Y(z)+4,water&&sm&&z?z/1000+'k':z,ink,'end')
   points.forEach((x,i)=>{
    if(water?i===0||((i+1)%(sm?5:2)===0):!sm||[0,3,6,9,11].includes(i))svg+=text(x,B+18,water?i+1:density(air[i][0]))
   })
   svg+=text((R+L)/2,h-3,water?t('Heating cycle','加热循环次数'):t('Watt density','表面负荷')+' ('+unit()+')')
   if(!water){
    const a=n('a'),b=n('b'),A=air[a],D=air[b],delta=temp(D[1])-temp(A[1])
    info(t('Surface load and sheath temperature','表面负荷与管表温度'),t('Nippon Heater · SUS304 · 12 mm OD · Still air at ','日本ヒーター · SUS304 · 外径 12 mm · 静止空气 ')+temp(20)+deg(),t('Select a point to move B. The red cross marks the only reported open circuit, about 2 min after the final reading.','点选曲线可移动 B 点。红叉表示唯一有断线记录的测点，最后一次读数约 2 分钟后断线。'))
    el('units').textContent=unit()
    for(const id of ['a','b'])[...el(id).options].forEach((o,i)=>{o.textContent=density(air[i][0])})
    stats([['A · '+density(A[0])+' '+unit(),temp(A[1])+' '+deg(),blue],['B · '+density(D[0])+' '+unit(),temp(D[1])+' '+deg(),orange],[t('Change B − A','温差 B − A'),signed(delta)+' '+deg(),ink]])
    const yy=i=>Y(temp(air[i][1]))
    svg+=`<defs><linearGradient id="hl-grad" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#f07b35" stop-opacity=".20"/><stop offset="1" stop-color="#f07b35" stop-opacity=".015"/></linearGradient></defs>`
    const xy=points.map((x,i)=>[x,yy(i)])
    svg+=`<polygon points="${[[L,B],...xy,[R,B]].map(a=>a.join(',')).join(' ')}" fill="url(#hl-grad)"/>`
    svg+=path(xy.slice(0,-1),orange)+path(xy.slice(-2),red,'4 4')
    xy.slice(0,-1).forEach(([x,y])=>svg+=dot(x,y,orange,sm?3:4))
    ;[...new Set([a,b])].forEach(i=>{
     const c=i===a?blue:orange,x=X(i),y=yy(i)
     svg+=line(x,y+6,x,B,c,1.3,'3 3')+dot(x,y,c,8,'white')+dot(x,y,c,4,c)
     const dy=i===11?29:-14
     svg+=text(x,y+dy,a===b?'A/B':i===a?'A':'B',c,'middle',12,750)
    })
    const y=yy(11)
    svg+=dot(R,y,red,7,'white')+line(R-4,y-4,R+4,y+4,red,2.5)+line(R+4,y-4,R-4,y+4,red,2.5)
    const tag=sm?t('≈ 2 min','约 2 分钟'):t('Open circuit · ≈ 2 min','断线 · 约 2 分钟')
    svg+=text(R-17,13,tag,red,'end',sm?11:12,630)+line(R-12,10,R,10,red)+line(R,10,R,y-10,red,1.2)
    table([unit(),deg(),t('Failure record','失效记录')],air.map(([q,v],i)=>[density(q),temp(v),i===11?t('Open after ≈ 2 min','约 2 分钟后断线'):t('Unreported','未报告')]),[a,b])
   }else{
    const j=n('cycle')-1
    el('avg').setAttribute('aria-pressed',avg)
    el('no').textContent=avg?'16–20':j+1
    info(t('Water heater corrosion test','水中加热管腐蚀试验'),t('310S · After power-off at 75 °C · Estimates from Qu et al., Fig. 1','310S · 75°C 断电后保温态 · 曲绍鹤等图 1 读图估值'),t('Select a cycle or compare the means for cycles 16–20. Rp indicates the condition of the metal surface. Its unit is Ω·cm², not hours.','可逐次查看或比较末五次均值。Rp 反映金属表面状态，单位为 Ω·cm²，不能换算成寿命小时。'))
    stats(series.map((vs,i)=>[['● ','◆ ','▲ '][i]+q[i]+' W/cm²','≈ '+fmt(avg?mean(vs):vs[j]),cols[i]]))
    if(!avg)svg+=line(X(j),T,X(j),B,ink,1.3,'3 3')
    series.forEach((vs,i)=>{
     let c=cols[i]
     svg+=path(vs.map((v,k)=>[X(k),Y(v)]),c,['','6 3','2 2'][i])
     vs.forEach((v,k)=>{
      const x=X(k),y=Y(v),r=(avg?k>=15:k===j)?4.7:2.3
      svg+=i?`<path transform="translate(${x} ${y}) scale(${r})" fill="${c}" d="${i===1?'M0 -1.25L1.25 0 0 1.25 -1.25 0Z':'M0 -1.3L1.2 1 -1.2 1Z'}"/>`:dot(x,y,c,r,'white')
     })
    })
    table([t('Cycle','循环'),...q.map(v=>v+' W/cm²')],points.map((_,i)=>[i+1,...series.map(vs=>fmt(vs[i]))]),avg?[15,16,17,18,19]:[j])
   }
  }
  plot.innerHTML=svg
 }
 function view(m){
  mode=m
  tabs.forEach((b,i)=>{b.setAttribute('aria-pressed',i===m);el(['air','water','length'][i]).hidden=i!==m})
  el('details').open=false;paint()
 }
 function at(i){
  if(mode===2)return
  if(mode===0)el('b').value=i
  else{el('cycle').value=i+1;avg=false}
  paint()
 }
 plot.onclick=e=>{
  const x=e.clientX-plot.getBoundingClientRect().left
  at(points.reduce((b,v,i)=>Math.abs(v-x)<Math.abs(points[b]-x)?i:b,0))
 }
 plot.onkeydown=e=>{
  if(mode===2||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  at(Math.min(points.length-1,Math.max(0,(mode===1?n('cycle')-1:n('b'))+(e.key==='ArrowLeft'?-1:1))))
 }
 tabs.forEach((b,i)=>b.onclick=()=>view(i))
 el('unit').onclick=()=>{us=!us;paint()}
 el('avg').onclick=()=>{avg=!avg;paint()}
 root.querySelectorAll('input,select').forEach(e=>e.oninput=()=>{avg=false;paint()})
 document.addEventListener('click',e=>{
  const jump=e.target.closest('[data-life]');if(!jump)return
  e.preventDefault()
  const id=jump.dataset.life
  if(id==='failure'){us=false;el('a').value=10;el('b').value=11}
  if(id==='water')avg=true
  view(['failure','water','geometry'].indexOf(id))
  tabs[mode].focus({preventScroll:true});root.scrollIntoView({block:'start'})
 })
 window.addEventListener('resize',paint)
 view(0)
})()
