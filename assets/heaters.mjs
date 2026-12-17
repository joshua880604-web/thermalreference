// Nominal resistivity at 20 °C in Ω·mm²/m. See N80, N60 and A1 in library.mjs.
export const alloys={'Nikrothal 80':1.09,'Nikrothal 60':1.11,'Kanthal A-1':1.45}
export const ohmsPerMetre=(grade,diameter)=>4*alloys[grade]/(Math.PI*diameter**2)
export const wireRows=()=>Array.from({length:191},(_,i)=>{
 const d=(i+10)/100
 return [d.toFixed(2),...Object.keys(alloys).flatMap(grade=>{
  const r=ohmsPerMetre(grade,d)
  return [r.toFixed(5),(r*0.3048).toFixed(5)]
 })]
})
// Kanthal N80/N60 resistivity factors at common published wire temperatures.
// The estimate holds geometry fixed. No interpolation beyond the tabulated points.
export const niCrTemps=[20,100,200,300,400,500,600,700,800,900,1000,1100]
export const niCrFactors={
 'Nikrothal 80':[1,1.01,1.02,1.03,1.04,1.05,1.04,1.04,1.04,1.04,1.05,1.06],
 'Nikrothal 60':[1,1.02,1.04,1.05,1.06,1.08,1.09,1.09,1.10,1.10,1.11,1.12]
}
// Mean expansion coefficients in µm/(m·K) from 20 °C to each endpoint, Kanthal A1 and N80.
export const growthData={
 'Kanthal A-1':[11,12,14,15],
 'Nikrothal 80':[14.1,14.9,16,17.2]
}
export const growthEnds=[250,500,750,1000]
export function heaterTool(id,v,t){
 const fail=(en,zh)=>({error:t(en,zh)})
 const pos=(...xs)=>xs.every(x=>x>0&&Number.isFinite(x))
 const show=(n,unit,d=3)=>(n>0&&n<10**(-d)?'<'+(10**(-d)).toFixed(d):n.toFixed(d))+' '+unit
 const rangeError=()=>fail('Check input magnitudes.','请核对输入数量级。')
 if(id==='heater-stages'){
  const {kw,volts,stages,on}=v
  if(!pos(kw,volts,stages)||!Number.isSafeInteger(stages)||!Number.isSafeInteger(on)||on<0||on>stages)
   return fail('Use positive kW and voltage. Enter whole stages with 0 to all stages on.','功率与电压须为正，总级数须为正整数，投入级数须为零至总级数之间的整数。')
  const full=kw*1000/(Math.sqrt(3)*volts),load=kw*(on/stages),amps=full*(on/stages)
  if(!pos(full)||on>0&&!pos(load,amps))return rangeError()
  return {value:show(amps,'A',2),detail:show(load,'kW',2)+t(' · All on ',' · 全投入 ')+show(full,'A',2)}
 }
 if(id==='coil-length'){
  const {od,wire,pitch,turns}=v
  if(!pos(od,wire,pitch,turns)||od<=2*wire||pitch<wire)
   return fail('Use positive values, outside diameter greater than twice wire diameter and pitch at least one wire diameter.','各值须为正，线圈外径须大于丝径的两倍，节距不得小于丝径。')
  const mean=od-wire,perTurn=Math.hypot(Math.PI*mean,pitch),length=turns*perTurn/1000
  if(!pos(length,perTurn))return rangeError()
  return {value:show(length,'m',4),detail:t('Mean Ø ','中径 ')+show(mean,'mm',2)+t(' · Per turn ',' · 每圈 ')+show(perTurn,'mm',3)}
 }
 if(id==='scale-drop'){
  const {dia,thick,k,flux}=v
  if(!pos(dia,k)||![flux,thick].every(n=>Number.isFinite(n)&&n>=0))
   return fail('Use positive diameter and conductivity. Thickness and heat flux cannot be negative.','外径和导热系数须为正，垢厚和热流密度不能为负。')
  const outer=dia+2*thick,delta=flux*(5*dia)*Math.log1p(2*thick/dia)/k
  if(!pos(outer)||!Number.isFinite(delta)||thick>0&&flux>0&&delta<=0)return rangeError()
  return {value:show(delta,'K',2),detail:t('Coated diameter ','含垢外径 ')+show(outer,'mm',2)}
 }
 if(id==='flex-density'){
  const {watts,width,height,excluded}=v
  const gross=width*height/100,net=gross-excluded
  if(!pos(watts,width,height)||!Number.isFinite(excluded)||excluded<0||net<=0)
   return fail('Use positive watts and dimensions. Excluded area must be nonnegative and smaller than the footprint.','功率与尺寸须为正，扣除面积须非负且小于矩形总面积。')
  if(!pos(gross,net,watts/net,watts/gross))return rangeError()
  return {value:show(watts/net,'W/cm²'),detail:show(net,'cm²',2)+t(' active · Gross ',' 有效 · 按总面积 ')+show(watts/gross,'W/cm²')}
 }
 if(id==='kiln-power'){
  const {volts,base,now}=v
  if(!pos(volts,base,now))return fail('Use positive voltage and resistance values.','电压和两次电阻值须为正。')
  const watts=volts**2/now,first=volts**2/base,change=100*(base-now)/now
  if(!pos(first,watts)||!Number.isFinite(change))return rangeError()
  return {value:show(watts,'W',1),detail:t('Baseline ','基准 ')+show(first,'W',1)+' · '+(change>0?'+':'')+change.toFixed(2)+'%'}
 }
 if(id==='wire-growth'){
  const {grade,end,length}=v
  const index=growthEnds.findIndex(x=>end===x+' °C')
  if(index<0||!Object.hasOwn(growthData,grade)||!pos(length))
   return fail('Select a listed grade and endpoint. Use positive length.','选择表内牌号和终温，长度须为正。')
  const alpha=growthData[grade][index],delta=length*alpha*(growthEnds[index]-20)/1e6
  if(!pos(delta,length+delta))return rangeError()
  return {value:show(delta,'mm'),detail:'α = '+alpha+' µm/(m·K) · '+t('Final ','终长 ')+show(length+delta,'mm')}
 }
 if(id==='ir-exposure'){
  const {zone,speed,flux}=v
  if(!pos(zone,speed)||!Number.isFinite(flux)||flux<0)
   return fail('Use positive length and speed. Irradiance must be zero or higher.','长度和速度须为正，辐照度不能为负。')
  const seconds=60*zone/speed,dose=flux*seconds
  if(!pos(seconds)||flux>0&&!pos(dose))return rangeError()
  return {value:show(dose,'kJ/m²',2),detail:t('Time under emitters ','照射时间 ')+show(seconds,'s',2)}
 }
 if(id==='inline-duty'){
  const {flow,rho,cp,rise,loss}=v
  if(!pos(flow,rho,cp,rise)||!Number.isFinite(loss)||loss<0)
   return fail('Use positive flow, density, heat capacity and rise. Loss cannot be negative.','流量、密度、比热容和温升须为正，热损失不能为负。')
  const mass=flow*rho/60,net=mass*cp*rise
  if(!pos(mass,net,net+loss))return rangeError()
  return {value:show(net+loss,'kW',2),detail:show(mass,'kg/s')+t(' · To liquid ',' · 液体吸热 ')+show(net,'kW',2)}
 }
 if(id==='heater-duty'){
  const {watts,volts,duty,minutes}=v
  if(!pos(watts,volts,minutes)||!Number.isFinite(duty)||duty<0||duty>100)
   return fail('Enter positive on-state watts, volts and time. Duty must be 0 to 100%.','接通功率、电压与时间须为正，占空比为 0% 至 100%。')
  const avg=watts*(duty/100),energy=avg*minutes/60000,amps=watts/volts
  if(!pos(amps)||duty>0&&!pos(avg,energy))return fail('Check the input magnitudes.','请核对输入数量级。')
  return {value:show(avg,'W',1),detail:show(energy,'kWh')+t(' · Full-on current ',' · 全接通电流 ')+show(amps,'A',2)}
 }
 if(id==='nichrome-power'){
  const {grade,wireTemp,r20,volts}=v
  const i=niCrTemps.findIndex(c=>wireTemp===c+' °C')
  if(!Object.hasOwn(niCrFactors,grade)||i<0||!pos(r20,volts))
   return fail('Select an alloy and wire temperature. Enter positive resistance and voltage.','选择牌号与丝温，电阻和电压须为正。')
  const factor=niCrFactors[grade][i],r=r20*factor,amps=volts/r,watts=volts*amps
  if(!pos(r,amps,watts))return fail('Check the input magnitudes.','请核对输入数量级。')
  return {value:show(watts,'W',2),detail:'Ct = '+factor.toFixed(2)+' · '+show(r,'Ω')+' · '+show(amps,'A')}
 }
 if(id==='ir-array'){
  const {count,watts,width,height}=v
  if(!Number.isSafeInteger(count)||!pos(count,watts,width,height))
   return fail('Use a positive whole emitter count and positive watts and dimensions.','元件数量须为正整数，功率和尺寸须为正。')
  const kw=count*watts/1000,area=width*height/1e6,density=kw/area
  if(!pos(kw,area,density))return fail('Check the input magnitudes.','请核对输入数量级。')
  return {value:show(density,'kW/m²',2),detail:show(kw,'kW')+t(' installed · ',' 装机功率 · ')+show(area,'m²',4)}
 }
 if(id==='temperature-band'){
  const {target,tol,low,high}=v
  if(![target,tol,low,high].every(Number.isFinite)||tol<0||low>high||Math.min(low,target-tol)<-273.15)
   return fail('Check the reading order, nonnegative tolerance and absolute zero.','核对读数上下限、非负允许偏差及绝对零度。')
  const peak=Math.max(target-low,high-target),span=high-low
  const excess=peak-tol
  if(![peak,span,excess,target+tol].every(Number.isFinite))return fail('Check input magnitudes.','请核对输入数量级。')
  const eps=Number.EPSILON*Math.max(Math.abs(target),Math.abs(high),Math.abs(low),tol)*4
  const verdict=excess>eps?t('Outside by ','超出 '):excess< -eps?t('Inside by ','余量 '):t('At the limit','达到边界')
  return {value:show(peak,'°C',2),detail:verdict+(Math.abs(excess)>eps?show(Math.abs(excess),'°C',2):'')+t(' · Peak to peak ',' · 峰峰值 ')+show(span,'°C',2)}
 }
 if(id==='bath-level'){
  const {length,width,free,displaced,reserve}=v
  if(!pos(length,width,free)||![displaced,reserve].every(x=>Number.isFinite(x)&&x>=0))
   return fail('Enter positive dimensions and initial freeboard. Displacement and reserve cannot be negative.','尺寸与初始空高须为正，排液体积和预留高度不能为负。')
  const area=length*width,rise=displaced*1e6/area
  if(!pos(area)||!Number.isFinite(rise)||displaced>0&&rise===0)return fail('Check input magnitudes.','请核对输入数量级。')
  if(rise>=free)return fail('The liquid reaches or exceeds the rim. Reduce displacement or review the fill level.','液面将达到或越过槽沿。请减少排液量或复核初始液位。')
  const gap=free-rise
  const rounding=Number.EPSILON*Math.max(free,rise,reserve)*4
  const note=gap+rounding<reserve?t('Below requested reserve','未达到预留高度'):t('Reserve met','达到预留高度')
  return {value:show(gap,'mm',2),detail:t('Rise ','液位上升 ')+show(rise,'mm',2)+' · '+note}
 }
 if(id==='cartridge-fit'){
  const {bMin,bMax,hMin,hMax}=v
  if(!pos(bMin,bMax,hMin,hMax)||bMin>bMax||hMin>hMax)
   return fail('Enter positive diameters with each minimum at or below its maximum.','直径须为正，每组下限不得超过上限。')
  const lo=bMin-hMax,hi=bMax-hMin
  const mm=x=>x!==0&&Math.abs(x)<0.00005?x.toLocaleString('en-US',{maximumSignificantDigits:3,useGrouping:false}):x.toFixed(4)
  const fit=hi<0?t('Interference at all limits','所有组合均过盈'):
   lo<0?t('Possible interference','部分组合可能过盈'):
   lo===0?t('Zero clearance possible','可能出现零间隙'):t('Positive clearance throughout','所有组合均有正间隙')
  return {value:mm(lo)+' … '+mm(hi)+' mm',detail:fit+t(' · Diametral, before heating',' · 加热前直径间隙')}
 }
 if(id==='drum-time'){
  const {unit,volume,rho,cp,rise,kw,loss}=v
  if(!['US gal','L'].includes(unit)||!pos(volume,rho,cp,rise,kw)||!Number.isFinite(loss)||loss<0)
   return fail('Use positive fill, density, specific heat, rise and power. Loss cannot be negative.','液量、密度、比热、温升和功率须为正，散热不能为负。')
  if(loss>=kw)return fail('No net heating power. Check the average input and losses.','净加热功率不足，请核对平均输入功率与散热。')
  const mass=volume*(unit==='US gal'?3.785411784:1)*rho
  const energy=mass*cp*rise/3600,minutes=energy*60/(kw-loss)
  if(!pos(mass,energy,minutes))return fail('Check the input magnitudes.','请核对输入数量级。')
  return {value:show(minutes,'min',1),detail:show(mass,'kg',2)+' · '+show(energy,'kWh')+t(' to liquid · ',' 液体吸热 · ')+show(kw-loss,'kW')+t(' net',' 净功率')}
 }
 if(id==='bundle-density'){
  const {kw,count,d,l}=v
  if(!Number.isSafeInteger(count)||!pos(kw,count,d,l))return fail('Enter a positive whole element count and positive power, diameter and length.','元件数量须为正整数，功率、管径和长度须为正。')
  const area=Math.PI*d*l*count/100,watts=1000*kw/count,q=1000*kw/area
  if(!pos(area,watts,q,q*6.4516))return fail('Check input magnitudes.','请检查输入数值的大小。')
  return {value:show(q,'W/cm²'),detail:show(q*6.4516,'W/in²')+' · '+show(area,'cm²',1)+' · '+show(watts,'W',1)+t(' per element',' / 支')}
 }
 if(id==='u-bend'){
  const {leg,radius,d,cold}=v
  if(!pos(leg,radius,d)||radius<=d/2||!(cold>=0&&cold<=leg))return fail('Use positive dimensions, centerline radius above half the diameter and a cold length from zero to one straight leg.','尺寸须为正，中心线半径须大于管径的一半，单端冷段须在零与单条直段长度之间。')
  const arc=Math.PI*radius,total=2*leg+arc,active=2*(leg-cold)+arc
  if(!pos(arc,total,active))return fail('Check input magnitudes.','请检查输入数值的大小。')
  return {value:show(active,'mm',2)+t(' heated',' 发热段'),detail:t('Total ','展开全长 ')+show(total,'mm',2)+' · '+t('Arc ','弧长 ')+show(arc,'mm',2)+' · '+t('Outside width ','外宽 ')+show(2*radius+d,'mm',2)}
 }
 if(id==='wire-resistance'){
  const {grade,diameter,length}=v
  if(!pos(diameter,length)||!Object.hasOwn(alloys,grade))return fail('Check alloy, positive diameter and length.','请核对合金牌号，线径和长度须大于零。')
  const r=ohmsPerMetre(grade,diameter)
  return {value:show(r*length,'Ω',4),detail:show(r,'Ω/m',4)+' · '+show(r*0.3048,'Ω/ft',4)}
 }
 if(id==='cold-range'){
  const {nominal,minus,plus}=v
  if(!pos(nominal)||!(minus>=0&&minus<100&&plus>=0))return fail('Use positive ohms and nonnegative tolerances. Lower tolerance must be below 100%.','标称值须为正，公差幅度不能为负，下偏差幅度须小于 100%。')
  return {value:show(nominal*(1-minus/100),'Ω')+' – '+show(nominal*(1+plus/100),'Ω'),detail:t('Specified cold resistance interval','指定冷态电阻区间')}
 }
 if(id==='dc-drop'){
  const {voltage,rated,loop}=v
  if(!pos(voltage,rated)||!(loop>=0))return fail('Use positive voltage and power. Loop resistance cannot be negative.','电压与功率须为正，回路附加电阻不能为负。')
  const r=voltage**2/rated,i=voltage/(r+loop)
  return {value:show(i*i*r,'W',2),detail:show(i,'A')+' · '+show(i*r,'V')+' · '+t('Lead loss ','线路损耗 ')+show(i*i*loop,'W',2)}
 }
 if(id==='air-duty'){
  const {flow,rise}=v
  if(!pos(flow,rise))return fail('Use positive standard airflow and temperature rise.','标准风量和温升须为正。')
  const kw=flow*rise/3190
  return {value:show(kw,'kW'),detail:show(kw*1000,'W',1)+t(' before losses','，未计散热')}
 }
 if(id==='active-area'){
  const {watts,load,units}=v
  if(!pos(watts,load))return fail('Power and target surface load must be positive.','功率和目标面负荷须为正。')
  const cm=units==='W/in²'?load/6.4516:load
  return {value:show(watts/cm,'cm²',2),detail:show(watts/cm/6.4516,'in²',2)+' · '+show(cm,'W/cm²')+' · '+show(cm*6.4516,'W/in²')}
 }
 throw new Error('Unknown heater tool '+id)
}
