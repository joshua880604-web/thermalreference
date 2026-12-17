const root=document.getElementById('errors'), el=id=>document.getElementById('er-'+id)
const t=(a,b)=>document.documentElement.lang==='en'?a:b
const data=el('data').textContent.trim().split(/\r?\n/).map(r=>r.split(','))
const depths=data.filter(r=>r[0]==='depth').map(r=>r.slice(1,5).map(Number))
const duct=data.filter(r=>r[0]==='duct').map(r=>r.slice(5,8).map(Number))
const tabs=[...root.querySelectorAll('.kn-tabs button')], svg=el('plot')
const colors=['#bd4613','#006678','#6851ab'], ink='#4b6173'
let view=0,temp=false,us=false,pick=()=>{}
function text(id,value){el(id).textContent=value}
function stats(rows){
 el('stats').innerHTML=rows.map(([a,b],i)=>`<div>${a}<strong style="color:${colors[i]}">${b}</strong></div>`).join('')
}
function table(head,rows,index){
 el('table').innerHTML='<thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>`<tr aria-current="${i===index}">${r.map(c=>'<td>'+c+'</td>').join('')}</tr>`).join('')+'</tbody>'
}
function render(){
 const w=Math.round(svg.getBoundingClientRect().width)||650, small=w<440,h=small?220:264
 const L=small?31:39,R=w-17,T=32,B=h-42
 let chart=''
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`)
 const label=(x,y,v,align='middle',c=ink)=>`<text x="${x}" y="${y}" font-size="${small?10:12}" text-anchor="${align}" fill="${c}">${v}</text>`
 const line=(x,y,X,Y,c='#dae4eb',dash='')=>`<line x1="${x}" x2="${X}" y1="${y}" y2="${Y}" stroke="${c}" stroke-dasharray="${dash}"/>`
 const dot=(x,y,c,r)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="white" stroke-width="1.7" fill="${c}"/>`
 const path=(points,c,dash='')=>`<polyline fill="none" stroke="${c}" stroke-width="2.6" stroke-dasharray="${dash}" stroke-linejoin="round" points="${points.join(' ')}"/>`
 const axis=(ticks,y,caption)=>{
  const units=[temp?'°C':'µV',us?'°F':'°C','°C'][view]
  chart+=label(L,13,(view===0?t('Deviation','偏差'):t('Error','误差'))+' ('+units+')','start')
  ticks.forEach(v=>chart+=line(L,y(v),R,y(v),v===0?'#91a5b5':'#e2e9ee')+label(L-7,y(v)+4,v,'end'))
  chart+=label((R+L)/2,h-3,caption)
 }
 const grab=(name,value)=>{el(name).value=value;render()}
 text('tag',[t('Figure estimates · 1','原图估读 · 文献 1'),t('Reported tests · 2','试验报告 · 文献 2'),t('NIST model · 4','分度函数模拟 · 文献 4')][view])
 if(view===0){
  const ix=+el('depth').value, row=depths[ix],unit=temp?'°C':'µV'
  const conv=n=>temp?fromEmf('K',emf('K',420)+n/1000)-420:n
  const show=n=>conv(n).toFixed(temp?2:0)
  text('title',t('Type K deviation at 420 °C','420°C 恒温槽中的 K 型热电偶偏差'))
  text('sub',t('Three used probes, Ø 1.6 mm. Select a depth to compare deviations from the reference function.','三支用过的探头，外径均为 1.6 mm。点选测点或拖动滑块，对照各支探头相对分度表的偏差。'))
  text('depthV',row[0]+' mm')
  el('depth').setAttribute('aria-valuetext',row[0]+' mm')
  text('unit',temp?t('Show µV','切换到 µV'):t('Show °C','切换到 °C'))
  stats(colors.map((c,i)=>[['●','◆','▲'][i]+' K #0'+(i+1), '+'+show(row[i+1])+' '+unit]))
  const x=i=>L+(R-L)*i/5,y=v=>B-(B-T)*v/(temp?4:170)
  axis(temp?[0,1,2,3,4]:[0,40,80,120,160],y,t('Immersion depth (mm)','插入深度 (mm)'))
  chart+=line(x(ix),T,x(ix),B,'#5d7084','3 3')
  depths.forEach((d,i)=>chart+=label(x(i),B+17,d[0],'middle',i===ix?colors[0]:ink))
  colors.forEach((c,j)=>{
   chart+=path(depths.map((r,i)=>[x(i),y(conv(r[j+1]))]),c,['','7 3','3 3'][j])
   depths.forEach((d,i)=>{
    const a=x(i),b=y(conv(d[j+1])),r=i===ix?6:4
    if(i===ix)chart+=`<circle cx="${a}" cy="${b}" r="10" fill="${c}" opacity=".13"/>`
    chart+=j===0?dot(a,b,c,r):`<path d="${j===1?`M${a} ${b-r}l${r} ${r} -${r} ${r} -${r} -${r}Z`:`M${a} ${b-r}l${r} ${2*r}h-${2*r}Z`}" fill="${c}" stroke="white" stroke-width="1"/>`
   })
  })
  const change=conv(row[3])-conv(depths[5][3])
  text('note',ix===5?t('Withdraw from 200 to 75 mm. K #03 changes by about 76 µV (1.8 °C), while K #01 changes by just 7 µV in the opposite direction.','从 200 mm 退到 75 mm，K #03 的偏差增大约 76 µV（1.8°C），K #01 则反向变化约 7 µV。'):t('Compared with 200 mm, the deviation of K #03 increases by about ','与 200 mm 相比，K #03 的偏差增大约 ')+change.toFixed(temp?2:0)+' '+unit+t('. Lines connect measured positions only.','。连线仅用于辨认测点。'))
  table(['mm',...colors.map((_,i)=>'K #0'+(i+1)+' ('+unit+')')],depths.map(d=>[d[0],...d.slice(1).map(show)]),ix)
  pick=n=>grab('depth',Math.round((n-L)*5/(R-L)))
 }else if(view===1){
  const i=+el('speed').value,unit=us?'°F':'°C',f=n=>us?n:n*5/9
  const disp=n=>n?('≈ '+f(n).toFixed(1)+' '+unit):'—'
  const shield=n=>n?(us?'0.2 °F':'≈ 0.11 °C'):t('Untested','未测试')
  const a=t('Bare','无屏蔽'),b=t('Shield limit','屏蔽后上界')
  text('title',t('How much do hot walls affect a duct probe?','热壁会让风道测温偏高多少？'))
  text('sub',t('Wall 50 °F (27.8 °C) above the air. The report summarizes three sensor types, including thermocouples.','壁温比气流高 50°F（约 27.8°C）。报告汇总了包括热电偶在内的三类传感器。'))
  text('radunit',us?t('Show °C','切换到 °C'):t('Show °F','切换到 °F'))
  stats([[a,disp(duct[i][1])],[b,shield(duct[i][2])],[t('Air speed','风速'),[1.5,2.5,6.6][i]+' m/s']])
  const step=(R-L)/3,x=j=>L+step*(j+.5),y=n=>B-(B-T)*n/(us?4:2.4),bar=Math.min(step*.29,60)
  axis(us?[0,1,2,3,4]:[0,0.5,1,1.5,2],y,t('Air speed (m/s)','风速 (m/s)'))
  duct.forEach((d,j)=>{
   const v=x(j),top=y(f(d[1])),cap=y(f(d[2]))
   chart+=`<g opacity="${j===i?1:.53}"><rect x="${v-bar-2}" y="${top}" width="${bar}" height="${B-top}" rx="2" fill="${colors[0]}"/>`
   chart+=label(v-bar/2-2,top-6,f(d[1]).toFixed(1))
   if(d[2])chart+=`<rect x="${v+2}" y="${cap}" width="${bar}" height="${B-cap}" fill="#bee2e5"/>`+line(v+2,cap,v+bar+2,cap,colors[1],'3 1')
   else chart+=label(v+bar/2+2,B-5,'—')
   chart+='</g>'+label(v,B+17,[1.5,2.5,6.6][j])
  })
  text('note',i===2?t('The shielded probe was not tested at 6.6 m/s. A dash means missing data.','6.6 m/s 下没有做加屏蔽试验，横线代表缺少测量值。'):t('Orange shows approximate errors. The teal dashed line marks the upper bound. The shielded error was below 0.2 °F (about 0.11 °C).','橙柱表示约值，青色虚线表示报告上界 0.2°F（约 0.11°C）。屏蔽后的具体读数未列出。'))
  table(['fpm',a,b],duct.map(d=>[d[0],disp(d[1]),shield(d[2])]),i)
  pick=n=>grab('speed',Math.max(0,Math.min(2,Math.floor((n-L)/step))))
 }else{
  const hot=+el('hot').value, cold=+el('cold').value,used=+el('used').value
  const raw=emf('K',hot)-emf('K',cold),read=v=>fromEmf('K',raw+emf('K',v)),delta=v=>v===cold?0:read(v)-hot
  const signed=n=>(n>0?'+':'')+n.toFixed(1)
  text('title',t('Type K error from cold junction compensation','K 型热电偶的冷端补偿误差'))
  text('sub',t('The terminal temperature sets the voltage. The instrument uses its own estimate to recover the hot junction temperature.','端子实温决定热电偶输出的电压。仪表按补偿取值换算温度。纵轴为示值误差 (°C)。'))
  text('coldV',cold+' °C');text('usedV',used+' °C')
  stats([[t('Error (°C)','误差 (°C)'),signed(delta(used))],[t('Reading (°C)','仪表示值 (°C)'),read(used).toFixed(1)],[t('Signal (mV)','信号 (mV)'),raw.toFixed(3)]])
  const x=v=>L+(R-L)*v/60,min=Math.floor(delta(0)/20)*20,max=Math.ceil(delta(60)/20)*20,y=v=>B-(B-T)*((v-min)/(max-min))
  const ticks=Array.from({length:(max-min)/20+1},(_,i)=>min+i*20)
  axis(ticks,y,t('CJC input (°C)','仪表补偿取值 (°C)'))
  for(let v=0;v<=60;v+=10)chart+=label(x(v),B+17,v)
  chart+=path(Array.from({length:61},(_,i)=>[x(i),y(delta(i))]),colors[0])+line(x(used),T,x(used),B,ink,'3 3')+dot(x(used),y(delta(used)),colors[0],6)+dot(x(cold),y(0),colors[1],5)
  text('note',used===cold?t('The CJC contribution is zero in this ideal model. Installation and sensor errors may remain.','补偿取值与端子实温相同，模型中的冷端误差为零。安装和探头本身的误差仍可能存在。'):t('The teal point marks correct compensation. Match the terminal to remove this contribution without changing the measured voltage.','青色点为正确补偿位置。点击“按实温补偿”，观察信号电压不变时，仪表示值如何恢复。'))
  const vals=[...new Set([0,10,20,30,40,50,60,cold,used])].sort((a,b)=>a-b)
  table([t('CJC (°C)','补偿 (°C)'),t('Reading (°C)','示值 (°C)'),t('Error (°C)','误差 (°C)')],vals.map(v=>[v,read(v).toFixed(1),signed(delta(v))]),vals.indexOf(used))
  pick=n=>grab('used',Math.round((n-L)*60/(R-L)))
 }
 svg.innerHTML=chart
 svg.setAttribute('aria-label',el('title').textContent+' · '+el('stats').innerText+' · '+t('Use left and right arrows','可用左右方向键操作'))
}
function select(i){
 view=i
 tabs.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));el('c'+j).hidden=i!==j})
 render()
}
tabs.forEach((b,i)=>b.onclick=()=>select(i))
root.querySelectorAll('input,select').forEach(c=>c.oninput=render)
el('fix').onclick=()=>{el('used').value=el('cold').value;render()}
el('unit').onclick=()=>{temp=!temp;render()}
el('radunit').onclick=()=>{us=!us;render()}
svg.onclick=e=>pick(e.clientX-svg.getBoundingClientRect().left)
svg.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault()
 const control=el(['depth','speed','used'][view])
 const val=+control.value+(e.key==='ArrowLeft'?-1:1)
 control.value=view===1?Math.max(0,Math.min(2,val)):val
 render()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-err]')
 if(a){e.preventDefault();select(+a.dataset.err);tabs[view].focus({preventScroll:true});root.scrollIntoView()}
})
new ResizeObserver(render).observe(root)
render()
