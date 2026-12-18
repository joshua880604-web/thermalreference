(()=>{
 const el=id=>document.getElementById('sf-'+id),t=(a,b)=>document.documentElement.lang==='en'?a:b
 const rows=el('data').textContent.trim().split(/\r?\n/).slice(1).map(x=>x.split(','))
 const data=(field,zone)=>rows.filter(x=>x[0]===field&&(!zone||x[1]===zone)).map(x=>+x[3])
 const [a,b]=data('Thickness'),base=data('Hardness','Unaffected'),scc=data('Hardness','Near SCC')
 const tabs=[...document.querySelectorAll('#sheath .kn-tabs button')],blue='#047485',orange='#c44612'
 let view=0,metric=0,zone=0
 function chartBar(label,value,max,str,color){
 return `<div class="sf-bar"><div>${label}<b style="color:${color}">${str}</b></div><div><i style="background:${color};width:${100*value/max}%"></i></div></div>`
 }
 function summary(val,description){return `<div class="sf-focus"><b>${val}</b><span>${description}</span></div>`}
 function table(head,values,i){
 el('table').innerHTML='<thead><tr>'+head.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+values.map((vs,j)=>`<tr aria-current="${i===j}">${vs.map(v=>'<td>'+v+'</td>').join('')}</tr>`).join('')+'</tbody>'
 }
 const signed=(x,n=0)=>(x>0?'+':'')+x.toFixed(n)+'%'
 function render(){
 let title,tag,note,html=''
 el('source').hidden=view===3
 el('details').hidden=false
 if(view===0){
 title=t('How much metal remained?','减薄处还剩多少管壁？')
 tag=t('Measured · Fig. 8','实测 · 图 8')
 const label1=t('Reference · right','右侧参考位置'),label2=t('Thinned · left','左侧减薄位置')
 const fmt=v=>metric?(v/1000).toFixed(4)+' mm':v.toFixed(1)+' µm'
 html=chartBar(label1,a,a,fmt(a),blue)+chartBar(label2,b,a,fmt(b),orange)+summary((100*b/a).toFixed(1)+'%',t('of the reference thickness remains','减薄处厚度占右侧参考值的比例'))
 note=t('Select the image to enlarge it. The white band is the metal between the outer (OD) and inner (ID) surfaces. The two thicknesses on this section differ by '+fmt(a-b)+'. They do not measure a rate.','点图可放大。OD 是外壁，ID 是内壁，白色带状区是两者之间的金属。两处厚度相差 '+fmt(a-b)+'，这是同一截面的对比，无法推算腐蚀速度。')
 table([t('Position','位置'),'µm','mm',t('Ratio','厚度比')],[a,b].map((v,i)=>[i?label2:label1,v.toFixed(1),(v/1000).toFixed(4),(100*v/a).toFixed(1)+'%']))
 }else if(view===1){
 title=t('Hardness around the cracks','裂纹附近的硬度有何变化？')
 tag=t('Measured · Table 5','实测 · 表 5')
 const i=+el('loc').value,labels=[...el('loc').options].map(o=>o.text),ref=t('Unaffected','未受影响区'),near=t('Near cracking','开裂附近')
 const delta=j=>j===3?'—':signed(100*(scc[j]/base[j]-1),1)
 html=chartBar(ref,base[i]||0,230,i===3?t('No match','无对应测点'):base[i]+' HV10',blue)+chartBar(near,scc[i],230,scc[i]+' HV10',orange)
 html+=i===3?summary('215',t('HV10 measured by the crack. No paired reading.','HV10 为紧邻裂纹的单点读数。没有配对值。')):summary(delta(i),t('relative to the matching position','相对未受影响区同一壁厚位置'))
 note=t('The ID arrow marks the inside surface. Branches extend into the metal. The HV10 values come from a separate table. Hardness alone cannot establish residual stress or the cause of cracking.','图中 ID 箭头指向内壁，裂纹向金属内部延伸并出现分叉。硬度值来自论文表 5，测点未在这张照片上标出。不能只用硬度判定残余应力或开裂原因。')
 table([t('Position','测点'),ref+' HV10',near+' HV10',t('Change','差异')],scc.map((v,j)=>[labels[j],base[j]??'—',v,delta(j)]),i)
 }else if(view===2){
 title=t('Chlorine at the damaged areas','损伤区的能谱检测到了多少氯？')
 tag=t('Measured · Table ','实测 · 表 ')+[4,2,3][zone]
 const region=['A','B','B inside'][zone],cl=data('Cl by EDS',region)
 const part=t('Spectrum ','能谱点 ')
 html=cl.map((v,i)=>chartBar(part+(i+1),v,3.2,v.toFixed(2)+'%',v===Math.max(...cl)?orange:blue)).join('')
 note=t('The photograph locates damage zones, not individual spectra. Orange marks the highest reported Cl value in this selection. Local EDS percentages cannot be converted to water chloride in mg/L.','原图标出损伤区，未标注各能谱点。橙色为所选区域中氯读数最高的点。能谱检测的是局部材料，不能把这些百分数换算成水中氯离子浓度（mg/L）。')
 table([t('Region','区域'),t('Spectrum','能谱点'),'Cl (%)'],cl.map((v,i)=>[region,i+1,v.toFixed(2)]))
 }else{
 title=t('How voltage changes the heat load','电压变化会让功率增加多少？')
 tag=t('Model · fixed resistance','定阻计算 · 非实测')
 const d=+el('offset').value,r=+el('v').value,p=+el('p').value,valid=['v','p'].every(k=>el(k).validity.valid)
 const factor=x=>(1+x/100)**2
 const val=p*factor(d),pct=signed((factor(d)-1)*100,1)
 el('actual').textContent=valid?(r*(1+d/100)).toFixed(1)+' V ('+signed(d)+')':signed(d)
 const num=v=>+v.toFixed(2)+' W'
 html=valid?chartBar(t('Rated','额定功率'),1,1.44,num(p),blue)+chartBar(t('Calculated','计算功率'),factor(d),1.44,num(val),orange)+summary(pct,t('power and watt density at fixed area','发热面积相同时的功率和表面负荷变化')):t('Enter 1–1500 V and 1–1,000,000 W.','请输入 1–1500 V 和 1–1,000,000 W。')
 note=t('The axes show percentages of rated values. This model uses the voltage across one resistive element and a constant resistance. It cannot predict temperature, failure probability or safe operating limits.','横轴是元件端电压占额定电压的百分比，纵轴是功率占额定功率的百分比。固定电阻计算只用于复核记录，无法预测管温、爆管概率或安全工作上限。')
 const x=v=>42+(v+20)*7.4,y=v=>192-(v-60)*1.85
 const plot=el('plot')
 let drawing=''
 const label=(a,b,txt,anchor='middle')=>`<text x="${a}" y="${b}" fill="#394f62" font-size="12" text-anchor="${anchor}">${txt}</text>`
 for(let k=60;k<=140;k+=20)drawing+=label(35,y(k)+4,k+'%','end')+`<path d="M42 ${y(k)}H338" stroke="#dae3e9"/>`
 for(let k=-20;k<=20;k+=10)drawing+=label(x(k),211,100+k+'%')
 drawing+=label(42,14,t('Power','功率'),'start')+label(189,232,t('Element voltage','元件端电压'))
 drawing+=`<polyline points="${Array.from({length:41},(_,i)=>[x(i-20),y(100*factor(i-20))]).join(' ')}" fill="none" stroke="${blue}" stroke-width="3"/><circle cx="190" cy="118" r="5" fill="${blue}"/><path d="M${x(d)} 192V${y(100*factor(d))}H42" stroke="${orange}" fill="none" stroke-dasharray="4 3"/><circle cx="${x(d)}" cy="${y(100*factor(d))}" r="6" fill="${orange}" stroke="white" stroke-width="2"/>`
 plot.innerHTML=drawing
 plot.setAttribute('aria-label',title+' · '+signed(d)+' → '+pct)
 el('details').hidden=!valid
 const offsets=[...new Set([-20,-10,0,10,20,d])].sort((a,b)=>a-b)
 if(valid)table([t('Voltage','电压'),t('Element V','端电压 V'),t('Power W','功率 W'),t('Change','功率变化')],offsets.map(n=>[signed(n),(r*(1+n/100)).toFixed(1),+(p*factor(n)).toFixed(2),signed(100*(factor(n)-1),1)]),offsets.indexOf(d))
 }
 el('title').textContent=title
 el('tag').textContent=tag
 el('result').innerHTML=html
 el('note').textContent=note
 }
 function select(i){
 view=i
 tabs.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));el('opts'+j).hidden=el('fig'+j).hidden=i!==j})
 render()
 }
 tabs.forEach((b,i)=>b.onclick=()=>select(i))
 for(const group of [0,2]){
 const opts=[...el('opts'+group).querySelectorAll('button')]
 opts.forEach((b,i)=>b.onclick=()=>{opts.forEach(x=>x.setAttribute('aria-pressed',String(b===x)));if(group===0)metric=i;else zone=i;render()})
 }
 for(const key of ['loc','v','p','offset'])el(key).oninput=render
 el('plot').onclick=e=>{const rect=e.currentTarget.getBoundingClientRect();el('offset').value=Math.round(((e.clientX-rect.left)/rect.width*360-190)/7.4);render()}
 el('plot').onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();el('offset').value=+el('offset').value+(e.key==='ArrowRight'?1:-1);render()}}
 const dlg=el('enlarge')
 el('close').onclick=()=>dlg.close()
 function zoom(on){
 const frame=el('window')
 frame.classList.toggle('actual',on)
 el('zoom').setAttribute('aria-pressed',String(on))
 el('zoom').textContent=on?t('Fit image','适应屏幕'):t('Actual size','原始尺寸')
 frame.scrollTop=(frame.scrollHeight-frame.clientHeight)/2
 frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2
 }
 el('zoom').onclick=()=>zoom(!el('window').classList.contains('actual'))
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
 document.addEventListener('click',e=>{
 const photo=e.target.closest('.sf-photo'),l=e.target.closest('[data-sf]')
 if(photo){
 const picture=photo.querySelector('img'),large=dlg.querySelector('img')
 large.src=picture.src;large.alt=picture.alt
 el('caption').textContent=picture.alt+' · Ibrahim & MacIntyre (2023) · CC BY 4.0'
 dlg.showModal();zoom(false)
 }
 if(l){e.preventDefault();select(+l.dataset.sf);tabs[view].focus({preventScroll:true});document.getElementById('sheath').scrollIntoView()}
 })
 select(0)
})()
