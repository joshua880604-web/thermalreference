import fs from 'node:fs'
import {experiments} from './assets/tp-data.mjs'
const csv='\ufeff'+['study,doi,condition,device,metric,unit,basis,value,reported_plus_minus',
...experiments.flatMap(s=>s.rows.flatMap(r=>s.design.map((name,i)=>[s.source,s.doi,s.condition,name,r[0],r[1],r[2],r[i+3],r[i+5]??''].join(','))))].join('\r\n')+'\r\n'
export function writeTpCSV(){fs.writeFileSync('dist/assets/tp-tests.csv',csv)}
export function exportTp(html,en){
 const code=['math','tp-data','tp-client'].map(n=>fs.readFileSync('assets/'+n+'.mjs','utf8').replace(/^export /gm,'').replace(/^import .*$/gm,'')).join('\n')
 const css=['site','tp-guide'].map(n=>fs.readFileSync('assets/'+n+'.css','utf8')).join('\n').replace(/@font-face\{[^}]+\}/g,'')
 const src=html.match(/<article class="wrap story">[\s\S]*?<\/article>/)[0].replace(/<div class="actions">.*?<\/div>/,'').replace(/<a class="tp-off".*?<\/a>/,'')
 .replace('href="/assets/tp-tests.csv"','href="data:text/csv;charset=utf-8,'+encodeURIComponent(csv)+'"')
 .replaceAll('href="/','href="https://thermalreference.com/').replace('<script type="module" src="/assets/tp-client.mjs"></script>','')
 return `<!doctype html><html lang="${en?'en':'zh-Hans'}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">${html.match(/<title>.*?<\/title>/)[0]}<style>${css} :root{font-family:system-ui,sans-serif}</style></head><body><main>${src}</main><script>(()=>{${code}})()</script></body></html>`
}
export function tpUI(id,t){
 const tabs=(k,choices)=>`<div id="tp-${k}" class="tp-tabs">${choices.map((x,i)=>`<button type="button" aria-pressed="${!i}">${x}</button>`).join('')}</div>`
 const num=(k,label,v,min,max,step='any')=>`<label>${label}<input type="number" id="tp-${k}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`
 const range=(k,label,v,min,max,step=1)=>`<label class="tp-range"><span>${label}</span><strong id="tp-${k}out"></strong><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" id="tp-${k}"></label>`
 const card=(n,title,tag,body,tail)=>`<section class="tp" aria-label="${title}"><div class="tp-title"><span>0${n}</span><b>${title}</b><small>${tag}</small></div><div class="tp-body">${body}</div><div class="tp-note">${tail}</div></section>`
 const output=k=>`<div class="tp-out" aria-live="polite" id="tp-${k}"></div>`
 if(id==='choose') return card(1,t('Identify the job','先看它在设备里做什么'),t('Selection','选型向导'),`
 ${tabs('scene',[t('Gas pilot','燃气引火器'),t('Contact probe','接触测温'),t('Infrared','红外测温'),t('Small ΔT','微小温差')])}
 <div id="tp-case" aria-live="polite"></div>`,`<span>${t('Functional sketches only. Verify the part number.','示意图只说明功能，选件请核对型号。')}</span><a class="tp-off" href="/assets/thermopile-${t('en','zh')}.html" download>${t('Offline guide ↓','下载离线版 ↓')}</a>`)+`<script type="module" src="/assets/tp-client.mjs"></script>`
 if(id==='sum')return card(2,t('One pair or a series?','单对与串联输出'),t('NIST · ITS-90','NIST 分度计算'),`
 <div class="tp-fields"><label>${t('Wire type','热电偶类型')}<select id="tp-type">${['K','J','T','E'].map(v=>`<option>${v}</option>`).join('')}</select></label>
 ${num('ref',t('Reference (°C)','参考端 (°C)'),25,-100,400)}
 ${num('hot',t('Measuring (°C)','测量端 (°C)'),100,-100,400)}</div>
 ${range('count',t('Pairs in series','串联对数'),8,1,12)}
 <label class="tp-check"><input id="tp-flip" type="checkbox">${t('Reverse the last pair','将最后一对反接')}</label>
 <div id="tp-stack"></div>${output('sumstats')}
 <div id="tp-line" class="tp-chart"></div><div id="tp-explain"></div>`,t('Ideal open circuit · same two temperatures for every pair · −100 to 400 °C input.','理想开路模型 · 各对共享两端温度 · 输入范围 −100～400 °C。'))
 if(id==='gas')return card(3,t('Where did the millivolts go?','带载后，电压降在哪里？'),t('Circuit model','等效电路'),`
 ${tabs('preset',[t('Under load','接入负载'),t('Extra resistance','接触电阻增大'),t('Open circuit','开路')])}
 <div class="tp-fields">${num('voc',t('Open (mV)','开路电压 (mV)'),600,0,2000)}${num('rs',t('Source (Ω)','电源内阻 (Ω)'),3,0,10000)}${num('rl',t('Load (Ω)','负载电阻 (Ω)'),9,.01,10000)}</div>
 ${range('rw',t('Wires and contacts','导线和接点总电阻'),0,0,10,.1)}
 <div id="tp-drops"></div>${output('loadstats')}<div id="tp-loadhint"></div>`,t('Illustrative resistors only. Never test a gas control with a substitute load.','阻值仅供演算。请勿在燃气控制系统上接入替代负载做试验。'))
 if(id==='bench')return card(4,t('Compare two detector designs','两组探测器实验对照'),t('Published results','论文数据'),`
 ${tabs('study',['Han · 1.372 mW',t('Xia · 75 °C blackbody','Xia · 75 °C 黑体')])}
 <div id="tp-metrics" class="tp-tabs"></div><div id="tp-bars" aria-live="polite"></div><div id="tp-benchhint"></div>`,
 `<span>${t('Each tab compares devices within one study.','各标签仅比较同一研究中的器件。')}</span><a href="/assets/tp-tests.csv" download="thermopile-studies.csv">${t('Study data ↓ CSV','论文数据 ↓ CSV')}</a>`)
 if(id==='ir')return card(5,t('One target, three ambient temperatures','同一目标，三种环境温度'),t('Datasheet','厂家示例表'),`
 ${tabs('ambient',['20 °C','25 °C','30 °C'].map(s=>t('Ambient ','环境 ')+s))}
 <div id="tp-irchart" class="tp-chart"></div>${range('target',t('Object temperature','目标温度'),30,20,40,5)}
 ${output('irstats')}<div id="tp-irhint"></div>`,t('Thermometrics pp. 4–5 · 15 selected entries. Lines connect table points only.','Thermometrics 第 4～5 页 · 摘选 15 个表值。连线只用于引导阅读。'))
 throw Error(id)
}
