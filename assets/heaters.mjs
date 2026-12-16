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
export function heaterTool(id,v,t){
 const fail=(en,zh)=>({error:t(en,zh)})
 const pos=(...xs)=>xs.every(x=>x>0&&Number.isFinite(x))
 const show=(n,unit,d=3)=>(n>0&&n<10**(-d)?'<'+(10**(-d)).toFixed(d):n.toFixed(d))+' '+unit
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
