import fs from 'node:fs'
import {tiPoints,repeats} from './assets/tx-data.mjs'
const csv=['source,input_C,lrv_C,urv_C,reading,ideal_mA,measured_mA,delta_uA',...tiPoints.map(([x,i,y])=>['TI_Table10',x,-200,1372,'',i.toFixed(4),y.toFixed(4),((y-i)*1000).toFixed(1)].join(',')),...repeats.map((v,j)=>['Liu_Quan_2.2',600,0,1200,j+1,12,v.toFixed(3),((v-12)*1000).toFixed(1)].join(','))].join('\n')+'\n'
export function writeTxCSV(){fs.writeFileSync('dist/assets/tx-tests.csv',csv)}
export function exportTx(html,en){
 const code=['math','tx-data','tx-client'].map(n=>fs.readFileSync('assets/'+n+'.mjs','utf8').replace(/^export /gm,'').replace(/^import .*$/gm,'')).join('\n')
 const css=['site','tx-guide'].map(n=>fs.readFileSync('assets/'+n+'.css','utf8')).join('\n').replace(/@font-face\{[^}]+\}/g,'')
 const src=html.match(/<article class="wrap story">[\s\S]*?<\/article>/)[0].replace(/<div class="actions">.*?<\/div>/,'').replace(/<a class="tx-off".*?<\/a>/,'')
 .replace('href="/assets/tx-tests.csv"','href="data:text/csv;charset=utf-8,'+encodeURIComponent(csv)+'"')
 .replaceAll('href="/','href="https://thermalreference.com/').replace('<script type="module" src="/assets/tx-client.mjs"></script>','')
 return `<!doctype html><html lang="${en?'en':'zh-Hans'}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">${html.match(/<title>.*?<\/title>/)[0]}<style>${css} :root{font-family:system-ui,sans-serif}</style></head><body><main>${src}</main><script>(()=>{${code}})()</script></body></html>`
}
export function txUI(id,t){
 const tab=(k,labels)=>`<div class="tx-tabs" id="tx-${k}">${labels.map((v,i)=>`<button type="button" aria-pressed="${i===0}">${v}</button>`).join('')}</div>`
 const head=(n,s)=>`<header><b>${n}</b><strong>${s}</strong></header>`
 const input=(k,s,v,unit='°C')=>`<label><span id="tx-l-${k}">${s}</span><span class="tx-input"><input type="number" value="${v}" id="tx-${k}" step="any"><span>${unit}</span></span></label>`
 const metric=(k,s)=>`<div>${s}<b id="tx-${k}">—</b></div>`
 const slide=(k,end,v,label)=>`<input class="tx-slide" type="range" min="0" max="${end}" value="${v}" id="tx-${k}" aria-label="${label}">`
 if(id==='loop')return `<section class="tx" id="tx-loop">
 ${head('01',t('Type K to 4–20 mA calculator','K 型热电偶与 4–20 mA 换算器'))}
 <div class="tx-config">
 ${tab('cases',[t('Matched','量程一致'),t('PLC mismatch','PLC 量程设错'),t('Warm terminals','冷端升温'),t('Fluke span','Fluke 示例')])}
 <div class="tx-fields">${input('low',t('Transmitter at 4 mA','变送器 4 mA'),0)}${input('high',t('Transmitter at 20 mA','变送器 20 mA'),1000)}${input('cold',t('Terminal temperature','冷端温度'),25)}
 ${input('pl',t('PLC at 4 mA','PLC 4 mA'),0)}${input('ph',t('PLC at 20 mA','PLC 20 mA'),1000)}${input('x',t('Tip temperature','测量端温度'),500)}</div></div>
 <div class="tx-pad">${tab('direction',[t('Temperature → mA','温度 → 电流'),t('mA → temperature','电流 → 温度')])}
 <div id="tx-good"><div class="tx-metrics">${metric('mv',t('TC terminals','端子热电势'))}${metric('ma',t('Loop current','回路电流'))}${metric('display',t('PLC display','PLC 示值'))}</div>
 <div class="tx-key"><span>${t('Tip temperature','测量端温度')}</span><span>${t('PLC display','PLC 示值')}</span><small>${t('Calculated','计算曲线')}</small></div>
 <div id="tx-scale" class="tx-graph"></div>${slide('travel',10000,5000,t('Fraction of span','调节量程百分比'))}
 </div></div><div class="tx-note" aria-live="polite" id="tx-out"></div>
 <footer>${t('For temperature-linear transmitters with working cold junction compensation.','按温度线性输出、冷端补偿正常计算。')}<a class="tx-off" download="type-k-transmitter-${t('en','zh')}.html" href="/assets/tc-transmitter-${t('en','zh')}.html">${t('Offline guide ↓','下载离线版 ↓')}</a></footer></section>
 <script type="module" src="/assets/tx-client.mjs"></script>`
 if(id==='wires')return `<section class="tx">${head('02',t('Two-wire loop · Who supplies power?','两线制回路 · 谁给变送器供电？'))}
 <div class="tx-pad">${tab('power',[t('Passive PLC input','无源输入 · 外部供电'),t('Powered PLC input','有源输入 · 通道供电')])}
 <div class="tx-circuit">
 <svg viewBox="0 0 440 285" role="img" aria-label="${t('Type K pair to a loop-powered transmitter, then a single series current loop to a PLC','K 型偶丝接入变送器，输出接 PLC 的单一串联电流回路')}">
 <defs><marker id="tx-tip" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0 0L6 3 0 6Z" fill="#077b77"/></marker></defs>
 <rect x="132" y="97" width="152" height="114" rx="10" fill="#183950"/>
 <text x="208" y="132" fill="white">${t('Transmitter','温度变送器')}</text><text x="208" y="158" fill="#a9e6df">K + CJC</text><text x="208" y="182" fill="#fff">4–20 mA</text>
 <path d="M132 124H46L23 154" stroke="#c4501f"/><path d="M132 184H46L23 154" stroke="#244a70"/>
 <circle cx="23" cy="154" r="5" fill="#ba491a"/>
 <g fill="#163850"><text x="77" y="108">K +</text><text x="77" y="205">K −</text><text x="71" y="160">mV</text>
 <text x="300" y="118">+</text><text x="300" y="174">−</text></g>
 <g id="tx-external">
 <rect x="119" y="12" width="172" height="46" rx="7" fill="#e3efef" stroke="#699994"/>
 <text x="205" y="40">−　24 V DC　+</text>
 <path d="M291 35H315V124H284M284 184H351M390 211V252H7V35H119" stroke="#077b77"/>
 <path d="M315 56V88M308 184H336M277 252H237" class="tx-arrow" stroke="#077b77"/>
 <rect x="351" y="97" width="78" height="114" rx="8" fill="#dfeaf2" stroke="#7190a3"/>
 <circle cx="390" cy="211" r="4" stroke="#173850" fill="white"/><circle cx="351" cy="184" r="4" stroke="#173850" fill="white"/><text x="390" y="128">PLC</text><text x="390" y="155">AI</text><text x="390" y="190">I +</text><text x="368" y="233">I −</text></g>
 <g id="tx-internal" style="display:none"><rect x="343" y="74" width="88" height="151" rx="8" fill="#dfeaf2" stroke="#7190a3"/>
 <text x="387" y="101">PLC</text><text x="387" y="129">V +</text><text x="387" y="189">I in</text>
 <path d="M343 124H284M284 184H343" stroke="#077b77"/><path d="M335 124H308M302 184H330" class="tx-arrow" stroke="#077b77"/>
 <circle cx="343" cy="124" r="4" stroke="#173850" fill="white"/><circle cx="343" cy="184" r="4" stroke="#173850" fill="white"/><text x="220" y="44">${t('Power comes from the input module','回路电源由输入模块提供')}</text></g>
 <g stroke="#0c273a" fill="#fff">${[132,284].flatMap(x=>[124,184].map(y=>`<circle cx="${x}" cy="${y}" r="4.5"/>`)).join('')}</g>
 </svg></div></div>
 <div class="tx-note" aria-live="polite" id="tx-route">${t('Supply + → TX + → TX − → AI + → AI − → supply −.','电源正极 → 变送器正极 → 变送器负极 → AI 正极 → AI 负极 → 电源负极。')}</div>
 <footer>${t('Functional diagram only. Colors show paths, not wire standards. Confirm terminal IDs on the actual devices.','原理示意，颜色仅区分路径。端子号和极性以设备接线图为准。')}</footer></section>`
 if(id==='load')return `<section class="tx">${head('03',t('Loop voltage budget','回路压降与供电余量'))}
 <div class="tx-config"><div class="tx-fields">${input('supply',t('Minimum supply','最低供电电压'),24,'V')}${input('need',t('TX minimum','变送器最低电压'),12,'V')}${input('imax',t('Design current','校核电流'),24.5,'mA')}${input('ai',t('Input resistance','输入电阻'),250,'Ω')}${input('wire',t('Round-trip resistance','往返线阻'),20,'Ω')}${input('drop',t('Other series drops','其他串联压降'),0,'V')}</div></div>
 <div class="tx-pad" id="tx-budget"></div><div class="tx-note" id="tx-volts" aria-live="polite"></div>
 <footer>${t('Example only. Replace the assumptions with your device limits.','示例假设，使用时请换成实际设备参数。')}</footer></section>`
 if(id==='test')return `<section class="tx">${head('04',t('Bench measurements · Type K simulation','台架实测 · K 型信号模拟输入'))}
 <div class="tx-pad">${tab('series',[t('TI · 158 points','TI · 158 个温度点'),t('600 °C · 6 readings','600 °C · 6 次重复')])}
 <div class="tx-sets"><b id="tx-range"></b>${tab('metric',[t('Error (µA)','偏差 (µA)'),t('Output (mA)','输出 (mA)')])}</div>
 <div class="tx-key"><span>${t('Measured','实测')}</span><span id="tx-baseline">${t('Zero error','零偏差')}</span></div>
 <div id="tx-measured" class="tx-graph"></div>${slide('point',157,80,t('Select test point','选择实测点'))}
 <div class="tx-sets"><button id="tx-prev">${t('← Back','← 上一点')}</button><strong id="tx-label"></strong><button id="tx-next">${t('Next →','下一点 →')}</button></div>
 <div class="tx-metrics" aria-live="polite">${metric('ideal',t('Ideal','理论电流'))}${metric('actual',t('Measured','实测电流'))}${metric('diff',t('Difference','电流偏差'))}</div></div>
 <div class="tx-note" id="tx-testnote"></div><footer>${t('The two tests use different spans.','两组试验的量程不同。')}<a download="type-k-tests.csv" href="/assets/tx-tests.csv">${t('All 164 readings · CSV ↓','下载 164 条读数 CSV ↓')}</a></footer></section>`
 if(id==='checks')return `<section class="tx">${head('05',t('Five-point check sheet','五点回路核对表'))}<div class="tx-pad">
 <div id="tx-span"></div><div id="tx-sheet"></div><div class="tx-sets"><button id="tx-clear">${t('Clear readings','清空读数')}</button><button id="tx-download">${t('Export readings ↓','导出记录 ↓')}</button></div></div>
 <div class="tx-note" aria-live="polite" id="tx-report"></div><footer>${t('Local only. Changing the transmitter span clears the readings. Export before changing it.','只在本页计算。更改变送器量程会清空读数，请先导出。')}</footer></section>`
 throw Error(id)
}
