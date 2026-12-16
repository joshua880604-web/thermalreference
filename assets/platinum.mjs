// IEC 60751 nominal platinum characteristic. TI SBAA275A, §1.1.
// Rounded values are for presentation only. Keep full precision for inversion.
export function resistance(t,r0=100){
 if(!Number.isFinite(t)||t < -200 ||t > 850||![100,1000].includes(r0))return NaN
 return r0*(1+3.9083e-3*t-5.775e-7*t*t-(t<0 ? 4.183e-12*t**3*(t-100) : 0))
}
export function temperature(r,r0=100){
 const low=resistance(-200,r0), high=resistance(850,r0)
 if(!Number.isFinite(r)||!Number.isFinite(low)||r<low-1e-10||r>high+1e-10)return NaN
 if(r===r0)return 0
 let a=-200,b=850
 for(let i=0;i<55;i++){
  const m=(a+b)/2
  if(resistance(m,r0)<r)a=m
  else b=m
 }
 return (a+b)/2
}
export function platinumTool(id,v,t){
 const r0=v.sensor==='Pt100'?100:v.sensor==='Pt1000'?1000:NaN
 const range={error:t('Use a temperature from −200 to 850 °C.','请输入 −200 至 850 °C 的温度。')}
 const ohm=r=>r.toFixed(6).replace(/0{1,4}$/,'')+' Ω'
 const degrees=x=>(Math.abs(x)<0.0005?0:x).toFixed(3)+' °C'
 if(id==='rtd-ratio'){
  const {rt,refV,refR}=v
  if(!(rt>0&&refV>0&&refR>0))return {error:t('Voltages and reference resistance must be positive.','压降与参考电阻必须为正数。')}
  const resistanceRTD=(rt/refV)*refR
  const temp=temperature(resistanceRTD,r0)
  if(!Number.isFinite(temp))return {error:t('Resistance falls outside the selected sensor curve. Check the mV values and gain.','电阻超出所选元件的分度范围，请核对毫伏值与增益。')}
  const mA=refV/refR
  return {value:degrees(temp),detail:ohm(resistanceRTD)+' · '+t('Excitation ','激励电流 ')+(mA<0.00001?'<0.00001':mA.toFixed(5))+' mA'}
 }
 if(id==='temperature-loop'){
  const {low,high,scale,x}=v
  if(!Number.isFinite(resistance(low))||!Number.isFinite(resistance(high)))return range
  if(low===high)return {error:t('The two temperature endpoints must differ.','两个温度端点必须不同。')}
  const fromMA=scale==='mA'
  const fraction=fromMA?(x-4)/16:(x-low)/(high-low)
  if(fraction<0||fraction>1||!Number.isFinite(fraction))return {error:t('Use 4 to 20 mA or a temperature between the configured endpoints.','请输入 4 至 20 mA 或设定量程内的温度。')}
  const temp=fromMA?loopTemperature(low,high,fraction):x
  const amps=(fromMA?x:4+16*fraction).toFixed(3)+' mA'
  return {value:fromMA?degrees(temp):amps,detail:(fromMA?amps:degrees(temp))+' · '+(100*fraction).toFixed(2)+'% · Pt100 '+ohm(resistance(temp))}
 }
 if(id==='rtd-converter'){
  const {scale,x}=v
  const c=scale==='Ω'?temperature(x,r0):scale==='°F'?(x-32)/1.8:x
  const r=resistance(c,r0)
  if(!Number.isFinite(r)){
   if(scale!=='Ω')return range
   return {error:v.sensor+t(' requires ',' 的电阻范围为 ')+ohm(resistance(-200,r0))+' – '+ohm(resistance(850,r0))}
  }
  const f=(c*1.8+32).toFixed(2)+' °F'
  return {value:scale==='Ω'?degrees(c):ohm(r),detail:v.sensor+' · '+(scale==='Ω'?f+' · '+ohm(r):degrees(c)+' · '+f)}
 }
 const r=resistance(v.temp,r0)
 if(!Number.isFinite(r))return range
 if(id==='lead-error'){
  if(v.lead1<0||v.lead2<0)return {error:t('Each lead resistance must be zero or positive.','每根引线电阻应大于或等于零。')}
  const total=r+v.lead1+v.lead2, indicated=temperature(total,r0)
  if(!Number.isFinite(indicated))return {error:t('Total resistance exceeds the curve at 850 °C.','回路总电阻超出 850 °C 分度值。')}
  return {value:'+'+degrees(indicated-v.temp), detail:t('Indicated ','仪表显示 ')+degrees(indicated)+' · '+t('Loop ','回路 ')+ohm(total)}
 }
 if(id==='rtd-heating'){
  const {current,dissipation}=v
  if(current<=0||dissipation<=0)return {error:t('Enter positive current and dissipation constant.','电流与耗散系数都须大于零。')}
  const mw=r*current**2/1000
  const rise=mw/dissipation
  if(rise+v.temp>850)return {error:t('Estimated element temperature exceeds 850 °C.','估算元件温度超出 850 °C。')}
  return {value:rise<0.0001?'<0.0001 °C':'+'+rise.toFixed(4)+' °C',detail:ohm(r)+' · '+(mw<0.00001?'<0.00001':mw.toFixed(5))+' mW'}
 }
 throw new Error('Unknown RTD tool')
}

function loopTemperature(low,high,f){
 return f===1?high:low+f*(high-low)
}
export function loopPoints({low,high}){
 return [0,0.25,0.5,0.75,1].map(f=>{
  const temp=loopTemperature(low,high,f)
  return [f*100,4+16*f,temp,resistance(temp)]
 })
}
