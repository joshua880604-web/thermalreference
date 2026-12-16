import {heaterTool} from './heaters.mjs'
import {processTool} from './process.mjs'
import {emf,ranges,density,heat} from './math.mjs'

import {platinumTool} from './platinum.mjs'

// One model per tool. The static example and browser both use the same function.
export function evaluate(id,v,t){
 const fail=(a,b)=>({error:t(a,b)})
 const show=(value,detail='')=>({value,detail})
 const {type,temp,ref,tip,mv,d,w,l,mass,cp,rise,min,metal,metalCp,loss,hold,volts,applied}=v
 if(Object.values(v).some(x=>typeof x!=='string'&&!Number.isFinite(x)))
  return fail('Fill in all the fields using numbers.','请在每个数值栏中填入数字。')
 if(['wire-resistance','dc-drop','cold-range','air-duty','active-area'].includes(id))return heaterTool(id,v,t)
 if(['ramp-soak','mold-heat','thermistor-response','ntc-beta','ntc-divider','well-fit','output-cycle'].includes(id))return processTool(id,v,t)
 if(['rtd-ratio','temperature-loop','rtd-converter','lead-error','rtd-heating'].includes(id))return platinumTool(id,v,t)
 const positive=keys=>keys.every(k=>v[k]>0)
 const posErr=()=>fail('Power, dimensions and voltage must be positive.','功率、尺寸和电压必须大于零。')
 if(id==='temperature-error'){
  if(Math.min(v.standard,v.reading)<-273.15)return fail('A temperature cannot fall below absolute zero.','温度不能低于绝对零度。')
  const error=v.reading-v.standard
  const signed=x=>(x>=0?'+':'−')+Math.abs(x).toFixed(3)
  return show(t('Error ','示值误差 ')+signed(error)+' °C',t('Correction ','修正值 ')+signed(-error)+' °C')
 }
 if(id==='element-resistance'){
  if(!positive(['volts','applied','w']))return posErr()
  const r=volts**2/w
  return show(r.toFixed(3)+' Ω',t('Rated current ','额定电流 ')+(w/volts).toFixed(2)+' A · '+applied+' V → '+(applied**2/r).toFixed(1)+' W')
 }
 if(id==='heat-up'){
  if(!positive(['mass','cp','rise','min','metalCp'])||Math.min(metal,loss,hold)<0)
   return fail('Use positive liquid, time and heat capacity values. Tank mass, losses and holding demand may be zero.','液体质量、温升、时间和比热容须为正数。容器质量、散热和维持功率可以为零。')
  const start=heat(mass,cp,rise,min)+heat(metal,metalCp,rise,min)+loss
  return show(Math.max(start,hold).toFixed(3)+' kW',t('Heat-up ','升温 ')+start.toFixed(3)+' kW · '+t('Holding ','维持 ')+hold.toFixed(3)+' kW · '+t('Stored heat ','蓄热 ')+((mass*cp+metal*metalCp)*rise).toFixed(1)+' kJ')
 }
 if(id==='cartridge-density'||id==='watt-density'){
  if(!positive(['w','d','l']))return posErr()
  const active=id==='cartridge-density'?l-(v.endA+v.endB):l
  if(v.endA<0||v.endB<0||active<=Math.max(0,l*1e-14))
   return fail('Use nonnegative cold lengths whose sum is shorter than the body.','冷段长度不能为负，两段之和须小于管身总长。')
  const value=density(w,d,active)
  return show(value.toFixed(2)+' W/cm² · '+(value*6.4516).toFixed(2)+' W/in²',t('Heated length ','有效发热长度 ')+Number(active.toFixed(4))+' mm · '+t('Active area ','发热面积 ')+(Math.PI*d*active/100).toFixed(2)+' cm²')
 }
 if(!Object.hasOwn(ranges,type))return fail('Choose a supported type.','请选择支持的分度号。')
 const [low,high]=ranges[type]
 const vr=emf(type,ref??temp)
 if(!Number.isFinite(vr)||(tip!=null&&!Number.isFinite(emf(type,tip))))
  return fail('Type '+type+' requires '+low+' to '+high+' °C.',type+' 型温度范围为 '+low+' 至 '+high+' °C。')
 if(id==='lookup')return show(vr.toFixed(3)+' mV',t('Reference junction','参考端')+' 0 °C')
 if(id==='thermocouple-output'){
  const vm=emf(type,tip)
  return show((vm-vr).toFixed(3)+' mV',t('Tip EMF ','测量端热电势 ')+vm.toFixed(3)+' mV · '+t('Reference EMF ','参考端热电势 ')+vr.toFixed(3)+' mV')
 }
 if(id!=='cold-junction')throw new Error('Unknown calculation '+id)
 const goal=vr+mv
 let lo=low,hi=high
 if(goal<emf(type,lo)||goal>emf(type,hi))return fail('Compensated voltage is outside the reference range.','补偿后的电压超出分度范围。')
 for(let i=0;i<55;i++){const mid=(lo+hi)/2;if(emf(type,mid)<goal)lo=mid;else hi=mid}
 return show(((lo+hi)/2).toFixed(2)+' °C',t('Compensated','补偿后')+' '+goal.toFixed(3)+' mV')
}
export function calculate(id,v,t){
 const result=evaluate(id,v,t)
 if(/Infinity|NaN|e[+-]\d+/.test([result.value,result.detail].join(' ')))return {error:t('Input outside calculation limits.','输入超出计算范围。')}
 return result
}
