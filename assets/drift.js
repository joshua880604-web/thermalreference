(()=>{
const root=document.querySelector('#drift'),get=id=>document.getElementById('kn-'+id)
const t=(en,zh)=>document.documentElement.lang==='en'?en:zh
const tabs=[...root.querySelectorAll('.kn-tabs button')],chart=get('chart')
const rows=get('values').textContent.trim().split(/\r?\n/).slice(1).map(line=>{
 const [name,temp,h,od,design,type,value,sd,evidence,location]=line.split(',')
 return {temp:+temp,h:+h,od:+od,design,type,v:+value,sd:sd?+sd:null,est:evidence==='Graph estimate',failure:evidence.includes('failure'),location}
})
let mode=0,groups=[],index=0,xx=[]
const nice=n=>n.toLocaleString('en-US')
const rowName=x=>[x+' h',typeof x==='number'?nice(x)+' °C':'',x+' mm',x==='Dual-wall'?t('Dual-wall','双壁'):t('Conventional','常规')][mode]
const num=n=>(n>0?'+':'')+n.toFixed(1).replace('-','−')
const fmt=a=>a?(a.est?'≈ ':a.failure?'≈ ':'')+num(a.v)+(a.sd==null?'':' ± '+a.sd.toFixed(1))+(a.failure?' †':''):'—'
function render(target){
 tabs.forEach((el,i)=>el.setAttribute('aria-pressed',i===mode))
 const dia=get('dia'),time=+get('hours').value,exact=get('exact').checked
 get('od').hidden=mode>1;get('duration').hidden=mode!==1;get('only').hidden=mode!==0
 dia.options[2].disabled=mode===1
 if(mode===1&&dia.value==='1.5')dia.value='3'
 const d=+dia.value
 const matches=rows.filter(r=>[
 r.sd==null&&r.temp===1200&&r.od===d&&(!exact||!r.est),
 r.sd==null&&r.h===time&&r.od===d,
 r.sd==null&&r.h===200&&r.temp===1200,
 r.sd!=null][mode])
 const field=['h','temp','od','design'][mode]
 const keys=[...new Set(matches.map(r=>r[field]))]
 if(mode!==3)keys.sort((a,b)=>a-b)
 groups=keys.map(x=>({x,...Object.fromEntries(matches.filter(r=>r[field]===x).map(r=>[r.type,r]))}))
 index=Math.max(0,groups.findIndex(g=>g.x===(target??[200,1200,2,'Conventional'][mode])))
 get('title').textContent=[t('Drift at 1,200 °C','1,200 °C 下的漂移'),t('Drift after '+time+' h','恒温 '+time+' 小时后的漂移'),t('Drift at 1,200 °C after 200 h','1,200 °C 恒温 200 小时的漂移'),t('Mean drift at 1,200 °C after 500 h','1,200 °C 恒温 500 小时的平均漂移')][mode]
 get('meta').textContent=mode===3?t('Tucker et al. (2022)  ·  3 mm probes  ·  Isothermal tests','Tucker 等（2022） · 外径 3 mm · 恒温试验'):t('Scervini (2015)  ·  Inconel 600 sheath  ·  K composition 1  ·  Type S reference','Scervini（2015） · Inconel 600 护套 · K 型配方 1 · S 型参照')
 get('key').textContent=mode===3?t('Whiskers show ±1 standard deviation','误差棒表示均值上下各一个标准差'):mode===0&&!exact?t('Solid markers · published values     /     Open markers · graph estimates','实心为正文数值，空心为曲线读图估值'):t('Values reported in the paper','数值来自论文正文')
 const foot=[d===1.5?t('† The K probe failed at about 250 h. No 400 h K reading exists.','† K 型探头约在 250 小时失效，400 小时时没有 K 型读数。'):d===2?t('The N trace ends near 250 h. Its cause is unspecified.','N 型曲线约在 250 小时结束，原文未说明原因。'):t('Lines connect observations. Use only the marked points for comparisons.','连线仅辅助阅读，请按标记点比较。'),
 time===400?t('The 1,000 °C N test ended at 200 h. A dash marks missing data.','1,000 °C 的 N 型试验在 200 小时结束。横线表示无数据。'):t('Separate furnace tests. Only 2 and 3 mm probes have paired numerical readings across all three temperatures at 200 h.','各温度点来自独立的恒温试验。只有 2 和 3 mm 组在三个温度下都有成对的 200 小时正文数值。'),
 t('Diameter refers to the metal sheath around the probe.','外径指探头的金属护套外径。'),
 t('Mean ± standard deviation, from Table 3. These results belong to a separate experiment.','均值和标准差来自另一项独立试验的表 3。')][mode]
 get('caption').textContent=t('Select a point or use ← →. ','点选数据或用 ← → 切换。')+foot
 get('table').innerHTML='<thead><tr><th>'+[t('Time','时间'),t('Test','温度'),t('Diameter','外径'),t('Design','结构')][mode]+'</th><th>K (°C)</th><th>N (°C)</th><th>'+t('Source','出处')+'</th></tr></thead><tbody>'+groups.map(g=>{
 const entry=[g.K,g.N].find(a=>a?.est)
 const loc=mode===3?t('Table 3','表 3'):(entry?(g.K?.failure?t('Text + ','正文与'):'')+entry.location.replace(/ [gf]$/,'').replace('Fig. ',t('Fig. ','图 ')):t('p. 3','第 3 页'))
 return '<tr><td>'+rowName(g.x)+'</td><td>'+fmt(g.K)+'</td><td>'+fmt(g.N)+'</td><td>'+loc+'</td></tr>'
 }).join('')+'</tbody>'
 draw()
}
function draw(){
 const w=Math.max(220,chart.clientWidth),sm=w<500,h=sm?250:284,l=sm?31:43,r=w-(sm?22:33),bottom=h-44,top=28
 let [low,high,delta]=mode===3?[-5,1,1]:mode===2?[-10,0,2]:mode===1?[-8,4,2]:get('dia').value==='3'?[-8,0,2]:get('dia').value==='2'?[-10,0,2]:[-14,0,2]
 const y=v=>top+(high-v)*(bottom-top)/(high-low)
 const x=v=>l+(r-l)*[v/400,(v-groups[0].x+25)/(1200-groups[0].x+50),(v-1.25)/2,v==='Conventional'?.25:.75][mode]
 const line=(a,b,c,d,color,width=1,dash='')=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+color+'" stroke-width="'+width+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>'
 const text=(a,b,v,anchor='middle',color='#495e73')=>'<text x="'+a+'" y="'+b+'" fill="'+color+'" font-size="'+(sm?11:12)+'" text-anchor="'+anchor+'">'+v+'</text>'
 let s=text(l,13,mode===3?t('Mean drift (°C)','平均漂移 (°C)'):t('Drift (°C)','漂移 (°C)'),'start')
 for(let z=low;z<=high;z+=delta)s+=line(l,y(z),r,y(z),z===0?'#8495a8':'#dce6ee')+text(l-7,y(z)+4,String(z).replace('-','−'),'end')
 const ticks=mode===0?[0,100,200,300,400]:groups.map(g=>g.x)
 for(const v of ticks){
  s+=text(x(v),bottom+18,mode===3?rowName(v):v)
  if(mode!==3)s+=line(x(v),top,x(v),bottom,'#cfdae4',1,'3 5')
 }
 if(mode!==3)s+=text((l+r)/2,h-4,[t('Exposure time (h)','恒温时间 (h)'),t('Test temperature (°C)','试验温度 (°C)'),t('Sheath diameter (mm)','护套外径 (mm)')][mode])
 xx=groups.map(g=>x(g.x));s+='<g id="kn-line"></g>'
 let marks=''
 for(const k of ['N','K']){
  const col=k==='K'?'#c03e0e':'#006989',offset=mode===3?(sm?19:38)*(k==='K'?-1:1):0
  let prev
  groups.forEach((g,i)=>{
   const a=g[k];if(!a){prev=null;return}
   const X=xx[i]+offset,Y=y(a.v)
   if(mode===3){
    const upper=y(a.v+a.sd),lower=y(a.v-a.sd)
    s+=line(X,upper,X,lower,col,2)+line(X-7,upper,X+7,upper,col,2)+line(X-7,lower,X+7,lower,col,2)+text(X,upper-8,num(a.v),'middle',col)
   }else if(prev&&mode===0)s+=line(prev[0],prev[1],X,Y,col,2.5,k==='N'?'7 4':'')
   prev=[X,Y]
   marks+='<g transform="translate('+X+' '+Y+')" stroke="'+col+'" stroke-width="2" fill="'+(a.est?'white':col)+'"><title>'+rowName(g.x)+' · '+k+' '+fmt(a)+' °C</title>'+(k==='K'?'<circle r="3.6"/>':'<path d="M0,-6 L6,0 0,6 -6,0Z"/>')+'</g>'
   if(a.failure)marks+=text(X+6,Y-13,sm?'†':t('Failure †','失效 †'),'start',col)
  })
 }
 chart.setAttribute('viewBox','0 0 '+w+' '+h)
 chart.setAttribute('aria-label',get('title').textContent+'. '+get('caption').textContent)
 chart.innerHTML=s+marks;show(index)
}
function show(i){
 index=i
 const g=groups[i]
 get('inspect').innerHTML='<strong>'+rowName(g.x)+'</strong>'+['K','N'].map(k=>'<b class="kn-'+k.toLowerCase()+'">'+(k==='K'?'●':'◆')+' '+k+' &nbsp;'+fmt(g[k])+(g[k]?' °C':'')+'</b>').join('')
 get('line').innerHTML=mode===3?'':'<line x1="'+xx[i]+'" x2="'+xx[i]+'" y1="23" y2="'+(chart.viewBox.baseVal.height-44)+'" stroke="#637b8d" stroke-width="1.4" stroke-dasharray="3 3"/>'
 ;[...get('table').tBodies[0].rows].forEach((r,j)=>r.style.background=i===j?'#edf5f9':'')
}
function pick(e){
 const x=e.clientX-chart.getBoundingClientRect().left
 show(xx.map(p=>Math.abs(p-x)).reduce((c,n,i,v)=>n<v[c]?i:c,0))
}
chart.onpointermove=pick;chart.onclick=pick
chart.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(Math.max(0,Math.min(groups.length-1,index+(e.key==='ArrowRight'?1:-1))))}}
tabs.forEach((b,i)=>b.onclick=()=>{mode=i;render()})
for(const id of ['hours','dia','exact'])get(id).onchange=()=>render()
window.addEventListener('resize',draw)
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-view]');if(!a)return
 e.preventDefault()
 const v=a.dataset.view
 mode=['time','temperature','diameter','design'].indexOf(v)
 get('dia').value=mode===0?'1.5':'2'
 get('hours').value='200';get('exact').checked=false
 render([250,1000,2,'Dual-wall'][mode])
 chart.focus({preventScroll:true});root.scrollIntoView({block:'start'})
})
render()
})()
