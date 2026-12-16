import {calculate} from './assets/engineering.mjs'
export function toolbox(t,url){
 const type=['type',t('Thermocouple type','分度号'),'K']
 const power=['w',t('Element power','单支功率'),1000,'W']
 const diameter=['d',t('Sheath diameter','护套外径'),10,'mm']
 const reference=['ref',t('Reference junction','参考端温度'),25,'°C']
 const tools={
  'lookup':[t('Temperature to millivolts','温度换算为毫伏'),null,'',[type,['temp',t('Measuring junction','测量端温度'),100,'°C']]],
  'thermocouple-output':[t('Thermocouple voltage calculator','热电偶输出电压计算器'),'how-to-test-a-thermocouple',
   t('Predict the raw millivolts between two isothermal copper terminals. Use the actual terminal temperature.','预测两个等温铜端子之间的原始毫伏读数。请输入实际端子温度。'),
   [type,['tip',t('Measuring junction','测量端温度'),100,'°C'],reference]],
  'temperature-error':[t('Temperature error calculator','温度示值误差计算器'),'thermocouple-calibration',
   t('Enter a stabilized indication and the corrected reference at the same point. The result gives no pass or fail decision.','输入同一校准点的稳定示值和修正后的参考温度。结果不作合格判定。'),
   [['reading',t('Indication','被校表示值'),100.8,'°C'],['standard',t('Reference value','参考温度'),100.1,'°C']]],
  'cold-junction':[t('Cold junction calculator','冷端补偿计算器'),'cold-junction-compensation',
   t('Use raw voltage with both terminals at the same temperature. This tool adds the reference EMF and numerically inverts the NIST curve.','请输入两端子等温时测得的原始电压。工具加上参考端热电势，再反解 NIST 曲线。'),
   [type,['mv',t('Measured voltage','实测电压'),3.096,'mV'],reference]],
  'element-resistance':[t('Heating element resistance calculator','加热管电阻计算器'),'heating-element-resistance',
   t('One resistive element. Use rated watts and the voltage across that element. The voltage comparison assumes constant resistance.','仅适用于单支电阻式元件。输入该元件的额定功率和两端额定电压。电压对比假设电阻恒定。'),
   [['volts',t('Rated voltage','额定电压'),240,'V'],[power[0],t('Rated power','额定功率'),3000,'W'],['applied',t('Comparison voltage','对比电压'),208,'V']]],
  'cartridge-density':[t('Cartridge heater watt density calculator','单头加热棒表面功率密度计算器'),'cartridge-heater-watt-density',
   t('Use the cylindrical body only. Enter both unheated lengths from the drawing. Defaults illustrate one termination design.','只计圆柱形管身。按图纸输入两端不发热长度。默认值仅演示一种结构。'),
   [['w',power[1],200,'W'],['d',diameter[1],9.93,'mm'],['l',t('Body length','管身长度'),100,'mm'],['endA',t('Lead-end cold length','引线端冷段'),9.5,'mm'],['endB',t('Tip-end cold length','封口端冷段'),6.4,'mm']]],
  'watt-density':[t('Watt density calculator','表面功率密度计算器'),'tubular-heater-watt-density',
   t('Use the total active centerline length of one round tube. Exclude cold sections. Check the allowable load separately.','取一支圆管的有效发热中心线总长，扣除冷段。允许负荷需要另行确认。'),
   [power,diameter,['l',t('Heated length','发热长度'),500,'mm']]],
  'heat-up':[t('Immersion heater sizing calculator','浸入式加热器功率计算器'),'immersion-heater-sizing',
   t('The result is the larger of two separate loads. Include average losses during heat-up and enter the full holding demand separately. The vessel and liquid share the same temperature rise.','结果取升温与维持两个独立工况中的较大值。升温时计入平均散热，维持工况输入总需求。假设容器与液体温升相同。'),
   [['mass',t('Liquid mass','液体质量'),20,'kg'],['cp',t('Liquid specific heat','液体比热容'),4.18,'kJ/(kg·K)'],['rise',t('Temperature rise','温升'),40,'°C'],['min',t('Heat-up time','升温时间'),30,'min'],
   ['metal',t('Vessel mass','容器质量'),0,'kg'],['metalCp',t('Vessel specific heat','容器比热容'),0.5,'kJ/(kg·K)'],['loss',t('Heat-up losses','升温平均散热'),0,'kW'],['hold',t('Total holding load','维持总功率'),0,'kW']]]
 }
 const names={'reference-tables':t('Thermocouple reference tables','热电偶分度表')}
 const ids=Object.keys(tools).filter(id=>id!=='lookup')
 for(const id of ids)names['calculators#'+id]=tools[id][0]
 const field=([key,label,value,unit])=>`<label>${label}<span class="field">${key==='type'?'<select data-field="type"><option>K</option><option>J</option><option>T</option></select>':`<input type="number" data-field="${key}" step="any" required value="${value}"><span>${unit}</span>`}</span></label>`
 function render(id,inline=false){
  const [name,slug,help,fields]=tools[id]
  const defaults=Object.fromEntries(fields.map(([k,,x])=>[k,x]))
  const {value,detail,error}=calculate(id,defaults,t)
  if(error)throw new Error(id+' '+error)
  const link=inline?url('calculators#'+id):slug?url('articles/'+slug):null
  return `<section class="tool" id="${id}" aria-label="${name}"><div class="toolHead"><h2>${name}</h2><button type="button" class="resetTool" hidden>${t('Reset','重置')}</button></div>
  ${help?'<p>'+help+'</p>':''}<div class="fields">${fields.map(field).join('')}</div>
  <output aria-live="polite" aria-atomic="true"><strong>${value}</strong><span>${detail}</span></output>
  <noscript>${t('Example values shown. Enable JavaScript to recalculate.','当前为默认算例，开启 JavaScript 可重新计算。')}</noscript>
  ${link?`<a class="textlink" href="${link}">${inline?t('All calculators','全部计算器'):t('Formula & worked example','公式和算例')}</a>`:''}</section>`
 }
 return {names,ids,render}
}
