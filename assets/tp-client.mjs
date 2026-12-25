import {emf} from './math.mjs'
import {experiments,lookup} from './tp-data.mjs'
const en=document.documentElement.lang==='en',t=(a,b)=>en?a:b
const el=k=>document.getElementById('tp-'+k),put=(k,s)=>el(k).innerHTML=s,say=(k,s)=>el(k).textContent=s
const format=(v,n=3)=>Math.abs(v)<.5*10**(-n)?(0).toFixed(n):v.toFixed(n)
function stats(k,rows){put(k,rows.map(([s,v])=>`<div>${s}<b>${v}</b></div>`).join(''))}
function watch(keys,fn){for(const k of keys.split(' '))el(k).oninput=fn}
function mark(k,i){[...el(k).children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
function tabs(k,fn){[...el(k).children].forEach((b,i)=>b.onclick=()=>{mark(k,i);fn(i)})}
const get=k=>el(k).validity.valid?el(k).valueAsNumber:NaN
const ink='#153b52',red='#ce4b1c',teal='#00796d',blue='#3366ae',palette=[teal,red,blue]
function sketch(v,w,h,body){return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${v}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`}
const lab=(x,y,s,color=ink,align='middle',size=12)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${align}">${s}</text>`
const path=(d,c,w=2,dash='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="1"/>`
function stack(n,flip,w=330){
 let s='',a=20,d=(w-40)/n
 for(let i=0;i<n;i++){
  const x=a+d*i,m=x+d/2,reverse=flip&&i===n-1
  s+=path(`M${x} 68 L${m} 23`,reverse?blue:red,3)+path(`M${m} 23 L${x+d} 68`,reverse?red:blue,3)+dot(m,23,4,red)+dot(x,68,4,blue)
  if(reverse)s+=lab(m,13,'−',red,'middle',20)
 }
 return s+dot(w-20,68,4,blue)
}
function scene(i){
 let [h,desc,url,label]=[
 [t('A pilot can heat both devices','一簇引火火焰可以同时加热两种器件'),t('On the Q382 pilot, the Q335 holds the safety valve open. The Q313 supplies the main valve operator on demand. Match the specified assembly.','以 Q382 引火器为例，Q335 热电偶维持安全阀开启，Q313 热电堆按需为主阀执行机构供电。更换时按规定的组件型号匹配。'),'gas',t('Compare millivolts','查看型号与毫伏数')],
 [t('Use a contact thermocouple','优先考虑接触式热电偶'),t('For a pipe wall or a liquid, select a probe and matching input. Check contact, immersion and reference-junction compensation.','测管壁或液体温度，先选探头和配套输入。再检查贴合程度、浸入深度和参考端补偿。'),'series',t('Calculate probe output','计算探头电压')],
 [t('Use a calibrated IR thermopile','评估经过标定的红外热电堆'),t('For a moving surface, check the spot size, emissivity and detector temperature. A sensor aimed at a vessel sees the outer surface.','测移动物体表面，要核对光斑、发射率和探测器温度。对准容器外壁只能看到外表面。'),'infrared',t('Explore the lookup table','查看红外特性表')],
 [t('Consider a differential thermopile','可考虑差分热电堆'),t('Place every measuring junction on one side and every reference junction on the other. Check wiring polarity and heat conduction through the leads.','测量结集中在一侧，参考结集中在另一侧。核对每一对的极性和导线引起的热传导。'),'series',t('Try reversing a pair','试试反接一对')]
 ][i]
 const fire=`<path d="M38 13C73 39 41 45 65 38Q88 76 45 82C12 82 10 57 24 43Q32 65 38 13" fill="#ffb067"/><path d="M43 44Q74 76 43 80Q22 76 43 44" fill="#e65b24"/>`
 const shape=[
 fire+path('M126 22H92L57 48',red,3)+path('M126 33H94L57 48',blue,3)+dot(57,48,4,ink)+path('M126 69H85L64 63',ink,7)+lab(139,33,'Q335',ink,'start',14)+lab(139,74,'Q313',ink,'start',14),
 '<rect x="12" y="50" width="176" height="25" rx="5" fill="#fac59b"/>'+path('M99 49L52 15H20',blue,4)+path('M99 49L146 15H182',red,4)+dot(99,49,5,ink),
 '<rect x="16" y="73" width="168" height="12" rx="4" fill="#ea692e"/><path d="M86 26L35 73H165L114 26" fill="#fbd5b2"/><rect x="76" y="7" width="48" height="20" rx="5" fill="#24455c"/>'+path('M86 27L35 73M114 27L165 73',red,1,'3 4'),
 stack(5,false,200)
 ][i]
 put('case',`<div class="tp-sketch">${sketch(h,200,95,shape)}</div><div><b>${h}</b><div>${desc}</div><a href="#${url}">${label} ↓</a></div>`)
}
tabs('scene',scene);scene(0)
function plot(k,lines,xs,focus,x,xtitle,pick){
 const node=el(k),w=Math.max(220,node.clientWidth),h=w<420?190:222,L=w<420?42:54,R=w-19,H=h-34
 const vs=lines.flat(),span=Math.max(.001,...vs.map(Math.abs))
 const step=10**Math.floor(Math.log10(span/2)),tick=Math.ceil(span/2/step)*step
 const lo=Math.min(...vs)<0?-2*tick:0,hi=Math.max(...vs)>0||lo===0?2*tick:0
 const X=v=>L+(v-xs[0])/(xs.at(-1)-xs[0])*(R-L),Y=v=>17+(hi-v)/(hi-lo)*(H-17)
 let svg=lab(4,10,'mV',ink,'start')
 for(let j=Math.round(lo/tick);j<=Math.round(hi/tick);j++){
  const y=Y(j*tick)
  svg+=path('M'+L+' '+y+'H'+R,j?'#dfe7eb':'#889dab',1)+lab(L-7,y+4,Number((j*tick).toPrecision(5)),ink,'end',11)
 }
 for(const v of xs.filter(v=>xs.length<=6||v%100===0))svg+=lab(X(v),H+19,v)
 svg+=path('M'+X(x)+' 13V'+H,'#698494',1.3,'3 4')
 for(const j of lines.map((_,i)=>i).sort((a,b)=>(a===focus)-(b===focus))){
  const values=lines[j],color=palette[j]
  svg+=path(values.map((v,i)=>(i?'L':'M')+X(xs[i])+' '+Y(v)).join(''),color,j===focus?3:1.8,j===focus?'':'5 3')
  if(pick)svg+=values.map((v,i)=>dot(X(xs[i]),Y(v),3,color)).join('')
  svg+=dot(X(x),Y(values[xs.indexOf(x)]),j===focus?5.7:3.8,color)
 }
 put(k,`<div class="tp-caption">${xtitle}</div>`+sketch(xtitle,w,h,svg))
 if(pick)node.querySelector('svg').onclick=e=>pick(Math.max(0,Math.min(4,Math.round((e.clientX-e.currentTarget.getBoundingClientRect().left-L)*4/(R-L)))))
}
function series(){
 const n=get('count'),hot=get('hot'),ref=get('ref'),flip=el('flip').checked,type=el('type').value,q=flip?n-2:n
 say('countout',n)
 put('stack',sketch(t('Junction arrangement','串联结点分布'),330,93,stack(n,flip)+lab(flip&&n===1?85:165,13,t('Measuring','测量端'),red)+lab(165,88,t('Reference','参考端'),blue)))
 if(!Number.isFinite(hot+ref)){
  put('sumstats','');put('line','')
  return say('explain',t('Enter both temperatures between −100 and 400 °C.','两端温度均须在 −100～400 °C 之间。'))
 }
 const single=x=>emf(type,x)-emf(type,ref),unit=single(hot),total=q*unit
 stats('sumstats',[[t('One pair','单对电压'),format(unit)+' mV'],[t('Net multiplier','有效倍数'),q+' ×'],[t('Series output','串联电压'),format(total)+' mV']])
 const xs=Array.from({length:101},(_,i)=>-100+i*5)
 if(!xs.includes(hot))xs.push(hot)
 xs.sort((a,b)=>a-b)
 plot('line',[xs.map(v=>single(v)*q),xs.map(single)],xs,0,hot,t('Measuring junction (°C) · solid = series, dashed = single','测量端温度 (°C) · 实线为串联，虚线为单对'))
 say('explain',hot===ref?t('Equal temperatures produce zero net EMF.','两端等温，理想净电势为零。'):flip?t('One reversed pair changes the sum from N to N − 2 contributions.','反接的一对从贡献 +1 变成 −1，净倍数为 N − 2。'):n===1?t('The two curves overlap for a single pair.','只有一对时两条曲线重合。'):t('Move the reference temperature to shift the zero crossing.','改变参考端温度，观察曲线过零点的移动。'))
}
watch('hot ref count type flip',series);series()
let openLoad=false
function circuit(){
 const v=get('voc'),r=get('rs'),l=get('rl'),w=get('rw')
 say('rwout',w.toFixed(1)+' Ω')
 if(!Number.isFinite(v+r+w+(openLoad?0:l))){
  put('loadstats','');put('drops','')
  return say('loadhint',t('Use 0–2000 mV, source 0–10000 Ω and load 0.01–10000 Ω.','开路电压 0～2000 mV，内阻 0～10000 Ω，负载 0.01～10000 Ω。'))
 }
 const i=openLoad?0:v/(r+w+l),volts=openLoad?v:i*l
 const drops=[volts,i*r,i*w],labels=[openLoad?t('Open terminals','开路端子'):t('Load','负载'),t('Internal','内阻'),t('Contacts + wire','接点与导线')]
 put('drops','<div class="tp-meter">'+drops.map((d,j)=>`<i style="width:${v?100*d/v:0}%;background:${palette[j]}"></i>`).join('')+'</div><div class="tp-legend">'+drops.map((d,j)=>`<span style="--dot:${palette[j]}">${labels[j]} ${format(d,2)} mV</span>`).join('')+'</div>')
 stats('loadstats',[[t('Terminal at load','负载端电压'),format(volts,2)+' mV'],[t('Current','电流'),format(i,2)+' mA'],[t('Load power','负载功率'),format(volts*i/1000,2)+' mW']])
 say('loadhint',openLoad?t('The meter reads the open voltage. An ideal voltmeter draws no current.','理想电压表不取电流，开路电压全部出现在端子间。'):t('Voltage lost before the load','负载以外的压降')+' = '+format(i*(r+w),2)+' mV')
}
tabs('preset',i=>{
 openLoad=i===2
 el('rl').disabled=el('rw').disabled=openLoad
 el('voc').value=600;el('rs').value=3;el('rl').value=9;el('rw').value=i===1?3:0
 circuit()
})
watch('voc rs rl rw',()=>{mark('preset',openLoad?2:-1);circuit()});circuit()

const labels={Output:t('Voltage','电压'),Resistance:t('Resistance','电阻'),Pairs:t('Pairs','热电偶对数'),Detectivity:t('Detectivity','比探测率'),Responsivity:t('Responsivity','响应率'),Response:t('Response time','响应时间')}
let study=0
function metric(j){
 const d=experiments[study],r=d.rows[j],a=r[3],b=r[4],change=100*(b-a)/a
 const unit=r[1]==='pairs'?t('pairs','对'):r[1].replace('10^8','10⁸').replace('10^7','10⁷')
 const names=study?[t('Straight','直线型'),t('Spiral','螺旋型')]:[t('Line','分布型'),t('Core','中心型')]
 let s=`<div class="tp-delta"><span>${labels[r[0]]} · ${unit}</span><strong>${change>0?'+':''}${change.toFixed(1)}%</strong></div>`
 for(let i=0;i<2;i++){
  let value=r[i+3]
  s+=`<div class="tp-row"><span>${names[i]}</span><b>${study?value.toFixed(j===4?1:2)+' ± '+r[i+5]:value}</b></div><div class="tp-meter"><i style="width:${100*value/Math.max(a,b)}%;background:${i?teal:blue}"></i></div>`
 }
 put('bars',s)
 const kind=r[2]==='design'?t('Design parameter','设计参数'):r[2]==='derived'?t('Derived in the paper','论文推算指标'):t('Experimental result','实验结果')
 say('benchhint',kind+' · '+(study?t('Xia et al., Table 2, Exp. only. ± as printed.','Xia 等表 2，取 Exp. 行，± 项照录。'):t('Han et al., Table 1 and section 3.','Han 等表 1 和第 3 节。'))+t(' Change relative to the first design, calculated from displayed values.','变化率以第一种结构为基准，由图中数值计算。'))
}
function experiment(i){
 study=i
 put('metrics',experiments[i].rows.map(r=>`<button type="button">${labels[r[0]]}</button>`).join(''))
 tabs('metrics',metric);mark('metrics',0);metric(0)
}
tabs('study',experiment);experiment(0)
let amb=0
const targets=[20,25,30,35,40]
function ir(){
 const obj=get('target'),idx=targets.indexOf(obj)+1
 say('targetout',obj+' °C')
 plot('irchart',lookup.map(row=>row.slice(1)),targets,amb,obj,t('Object (°C) · solid = selected ambient temperature','目标温度 (°C) · 实线为所选环境温度'),i=>{el('target').value=targets[i];ir()})
 stats('irstats',lookup.map((r,i)=>[(i===amb?'● ':'')+t('Ambient ','环境 ')+r[0]+' °C',format(r[idx])+' mV']))
 ;[...el('irstats').children].forEach((x,i)=>x.style.borderColor=palette[i])
 say('irhint',obj===lookup[amb][0]?t('Zero signal here means thermal balance in the table. The target is still at '+obj+' °C.','这张表中温度相等时信号为零，目标仍有 '+obj+' °C。'):obj<lookup[amb][0]?t('The target is cooler than the ambient reference, so this example has negative polarity.','目标比环境冷，这张示例表的输出为负。'):t('Hold the target fixed and switch ambient temperature to see the output change.','保持目标温度不变，切换环境温度，观察输出变化。'))
}
tabs('ambient',i=>{amb=i;ir()});watch('target',ir);ir()
window.addEventListener('resize',()=>{series();ir()})
