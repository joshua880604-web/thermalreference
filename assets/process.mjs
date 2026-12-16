// Constant-beta estimate. T is in °C at the API boundary, kelvin inside the equation.
export function ntcOhms(c,r25=10000,beta=3950){
 return r25*Math.exp(beta*(1/(c+273.15)-1/298.15))
}
export function processTool(id,v,t){
 const fail=(en,zh)=>({error:t(en,zh)})
 if(id==='ramp-soak'){
  const {start,target,unit,rate,dwell}=v
  if(!['°C','°F'].includes(unit)||Math.min(start,target)<(unit==='°C'?-273.15:-459.67))return fail('Check the unit and absolute zero limit.','请检查温度单位和绝对零度下限。')
  if(!(rate>0&&dwell>=0))return fail('Use a positive rate and a nonnegative hold time.','速率须为正数，保温时间不能为负。')
  const {ramp,total}=rampTimes(v)
  if(!(total>0&&Number.isFinite(total)))return fail('Enter a temperature change or a hold within numerical limits.','请在数值范围内输入温差或保温时间。')
  const min=n=>(n>0&&n<0.01?'<0.01':n.toFixed(2))+' min'
  return {value:min(total),detail:t('Ramp ','变温 ')+min(ramp)+' · '+t('Hold ','保温 ')+min(dwell)+' · '+rate+' '+unit+'/h'}
 }
 if(id==='mold-heat'){
  const {flow,supply,back,rho,cp}=v
  if(!(flow>0&&rho>0&&cp>0))return fail('Flow, density and specific heat must be positive.','流量、密度、比热容须为正数。')
  if(Math.min(supply,back)<-273.15)return fail('Check the temperature against absolute zero.','温度不能低于绝对零度。')
  const delta=back-supply,kw=flow/60*rho*cp*delta
  const number=n=>n!==0&&Math.abs(n)<0.001?n.toExponential(2):n.toFixed(3)
  return {value:number(kw)+' kW',detail:'ΔT '+number(delta)+' K · '+(delta>0?t('Fluid gains heat','流体吸热'):delta<0?t('Fluid releases heat','流体放热'):t('No net sensible heat transfer','无净显热传递'))}
 }
 if(id==='thermistor-response'){
  const {tau,fraction,initial,final}=v
  if(!(tau>0 && fraction>0 && fraction<100))return fail('Use a positive time constant and a percentage strictly between 0 and 100.','时间常数必须为正，比例须大于 0% 且小于 100%。')
  if(initial===final||Math.min(initial,final)<-273.15)return fail('Use different endpoints at or above absolute zero.','两端温度必须不同，且不能低于绝对零度。')
  const time=stepTime(tau,fraction/100),target=initial+(final-initial)*(fraction/100)
  const seconds=x=>(x<0.001?'<0.001':x.toFixed(3))+' s'
  return {value:seconds(time),detail:t('At ','对应温度 ')+target.toFixed(2)+' °C · t90 '+seconds(stepTime(tau,0.9))+' · t95 '+seconds(stepTime(tau,0.95))}
 }
 if(id==='ntc-beta'){
  const {x,r25,beta,scale}=v
  if(!(r25>0&&beta>0))return fail('R25 and B must be positive.','R25 和 B 必须为正数。')
  const inverse=scale==='Ω'
  if(inverse&&x<=0)return fail('Enter a positive resistance.','请输入正电阻值。')
  const c=inverse?1/(1/298.15+Math.log(x/r25)/beta)-273.15:scale==='°F'?(x-32)/1.8:x
  if(!Number.isFinite(c)||c< -55.000001||c>150.000001)return fail('Outside the calculator span of −55 to 150 °C.','超出计算器范围 −55 至 150 °C。')
  const r=inverse?x:ntcOhms(c,r25,beta)
  if(r<0.0005||!Number.isFinite(r))return fail('Check the resistance and beta units.','请核对电阻和 B 值单位。')
  const ohm=r.toFixed(3)+' Ω',deg=(Math.abs(c)<.005?0:c).toFixed(2)+' °C'
  return {value:inverse?deg:ohm,detail:(inverse?ohm:deg)+' · '+(c*1.8+32).toFixed(2)+' °F'}
 }
 if(id==='ntc-divider'){
  const {supply,fixed,ntc}=v
  if(!(supply>0&&fixed>0&&ntc>0))return fail('Voltage and both resistances must be positive.','供电电压和两项电阻必须为正数。')
  const a=supply/(fixed+ntc),out=a*ntc
  return {value:out.toFixed(4)+' V',detail:(a*1000).toFixed(4)+' mA · '+t('NTC power ','热敏电阻功率 ')+(a*out*1000).toFixed(4)+' mW'}
 }
 if(id==='well-fit'){
  const {bore,probe,unit}=v
  if(!(bore>0&&probe>0))return fail('Both diameters must be positive.','两个直径都必须为正数。')
  const gap=bore-probe
  if(gap<=0)return fail('No positive clearance. Recheck the dimensions.','无正间隙。请复核尺寸。')
  const format=n=>(n<0.000005?'<0.00001':n.toFixed(5))+' '+unit
  return {value:format(gap),detail:t('Radial gap if centered ','同心时单侧间隙 ')+format(gap/2)}
 }
 if(id==='output-cycle'){
  const {cycle,percent}=v
  if(cycle<=0||percent<0||percent>100)return fail('Use a positive period and 0 to 100% output.','周期须为正数，输出范围为 0% 至 100%。')
  const show=n=>(n>0&&n<0.001?'<0.001':n.toFixed(3))+' s'
  return {value:t('On ','接通 ')+show(cycle*(percent/100)),detail:t('Off ','断开 ')+show(cycle*((100-percent)/100))}
 }
 throw new Error('Unknown tool '+id)
}

export const stepTime=(tau,f)=>-tau*Math.log1p(-f)
export function responseCurve({tau,fraction,initial,final}){
 const target=stepTime(tau,fraction/100)
 const end=Math.max(5*tau,target*1.05)
 const times=Array.from({length:101},(_,i)=>end*(i/100))
 times.push(target)
 return [...new Set(times)].sort((a,b)=>a-b).map(seconds=>{
  const f=-Math.expm1(-seconds/tau)
  return [seconds,initial+(final-initial)*f,100*f]
 })
}

export function rampTimes({start,target,rate,dwell}){
 const ramp=Math.abs(target-start)/rate*60
 return {ramp,total:ramp+dwell}
}
