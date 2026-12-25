import fs from 'node:fs'
import {bath,channels,kiln} from './assets/mx-data.mjs'
const csv=['source,test,type,channel,converter,reference_C,indication_C,difference_C',
...bath.flatMap(([ref,...ys])=>ys.map((v,j)=>['Prayudha_2022_Table2','thermometer','K','T'+(j+1),channels[j],ref,v,v-ref].join(','))),
...kiln.map(([x,y])=>['Shi_2013_Table3','voltage_simulation','S','system','MAX31855',x,y,y-x].join(','))].join('\r\n')+'\r\n'
export function writeMxCSV(){fs.writeFileSync('dist/assets/mx-tests.csv',csv)}
export function exportMx(html,en){
 const code=['math','mx-data','mx-client'].map(n=>fs.readFileSync('assets/'+n+'.mjs','utf8').replace(/^export /gm,'').replace(/^import .*$/gm,'')).join('\n')
 const css=['site','mx-guide'].map(n=>fs.readFileSync('assets/'+n+'.css','utf8')).join('\n').replace(/@font-face\{[^}]+\}/g,'')
 const src=html.match(/<article class="wrap story">[\s\S]*?<\/article>/)[0].replace(/<div class="actions">.*?<\/div>/,'').replace(/<a class="mx-off".*?<\/a>/,'')
 .replace('href="/assets/mx-tests.csv"','href="data:text/csv;charset=utf-8,'+encodeURIComponent(csv)+'"')
 .replaceAll('href="/','href="https://thermalreference.com/').replace('<script type="module" src="/assets/mx-client.mjs"></script>','')
 return `<!doctype html><html lang="${en?'en':'zh-Hans'}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">${html.match(/<title>.*?<\/title>/)[0]}<style>${css} :root{font-family:system-ui,sans-serif}</style></head><body><main>${src}</main><script>(()=>{${code}})()</script></body></html>`
}
export function mxUI(id,t){
 const tabs=(k,choices)=>`<div class="mx-tabs" id="mx-${k}">${choices.map((s,i)=>`<button type="button" aria-pressed="${!i}">${s}</button>`).join('')}</div>`
 const start=(i,s,b)=>`<section class="mx"><header><span>${i}</span><strong>${s}</strong><small>${b}</small></header><div class="mx-pad">`
 const field=(k,s,v,options)=>`<label>${s}${options?`<select id="mx-${k}">${options.map(([a,b])=>`<option value="${a}" ${a==v?'selected':''}>${b}</option>`).join('')}</select>`:`<input id="mx-${k}" type="number" value="${v}" step="any">`}</label>`
 const slider=(k,s,min,max,v)=>`<input class="mx-slider" id="mx-${k}" type="range" min="${min}" max="${max}" value="${v}" aria-label="${s}">`
 if(id==='pick')return `${start('01',t('Choose a Type K converter','K 型转换芯片选型'),t('Bare IC','裸芯片'))}
 ${tabs('preset',[t('Below zero','零下测温'),t('5 V oven','5 V 烘箱'),t('10 Hz updates','每秒 10 次'),t('50 Hz rejection','50 Hz 抑制'),t('Grounded tip','接地探头')])}
 <div class="mx-fields">
 ${field('lo',t('Minimum (°C)','最低温度 (°C)'),-50)}${field('hi',t('Maximum (°C)','最高温度 (°C)'),800)}${field('rail',t('IC supply','芯片供电'),3.3,[[3.3,'3.3 V'],[5,'5 V']])}
 ${field('period',t('Max interval (ms)','最长更新间隔 (ms)'),150)}
 ${field('notch',t('Required notch','工频抑制要求'),0,[[0,t('Optional','无硬性要求')],[50,'50 Hz'],[60,'60 Hz']])}
 ${field('probe',t('Junction','测量端'),0,[[0,t('Insulated','绝缘型')],[1,t('Grounded','接地型')],[2,t('Unknown','不确定')]])}</div></div>
 <div id="mx-advice" class="mx-band" aria-live="polite"></div><div id="mx-list"></div>
 <footer>${t('Steady state · one sample · no bus overhead.','稳态连续测量 · 单次采样 · 未计通信耗时。')}<a class="mx-off" href="/assets/max-compare-${t('en','zh')}.html" download="max-compare-${t('en','zh')}.html">${t('Offline article ↓','下载离线版 ↓')}</a></footer></section>
 <script type="module" src="/assets/mx-client.mjs"></script>`
 if(id==='plot')return `${start('02',t('Measured deviations','实测偏差对照'),t('Published data','论文数据'))}
 ${tabs('set',[t('Type K · bath','K 型 · 恒温槽'),t('Type S · voltage input','S 型 · 电压模拟')])}
 <div class="mx-setline"><strong id="mx-origin"></strong><span id="mx-point"></span></div>
 <div class="mx-axis">${t('Deviation (°C)','示值偏差 (°C)')}<span>${t('Reference (°C) →','参考温度 (°C) →')}</span></div>
 <div id="mx-plot" class="mx-chart"></div>
 ${slider('index',t('Select reference','选择参考温度'),0,14,6)}
 <div class="mx-step"><button id="mx-prev">${t('← Prev','← 上一点')}</button><strong id="mx-ref"></strong><button id="mx-next">${t('Next →','下一点 →')}</button></div>
 <div id="mx-channels"></div>
 <div id="mx-stats" class="mx-stats" aria-live="polite"></div></div>
 <div class="mx-band" id="mx-caption"></div><footer>${t('Indication minus reference, in °C','偏差 = 示值 − 参考值，单位 °C')}<a href="/assets/mx-tests.csv" download="thermocouple-bench-tests.csv">${t('All 83 readings ↓ CSV','下载 83 条记录 CSV ↓')}</a></footer></section>`
 if(id==='timing')return `${start('04',t('How fast can the reading change?','新读数多久更新一次？'),t('Typical timing','典型时间'))}
 <div class="mx-fields">${field('hz',t('MAX31856 notch','MAX31856 工频抑制'),50,[[50,'50 Hz'],[60,'60 Hz']])}${field('avg',t('MAX31856 samples','MAX31856 平均次数'),1,[1,2,4,8,16].map(n=>[n,n+' ×']))}${field('poll',t('Poll every (ms)','读取间隔 (ms)'),100)}</div>
 <div class="mx-timing" id="mx-time"></div></div><div class="mx-band" id="mx-speed" aria-live="polite"></div>
 <footer>${t('MAX6675 requires CS high during conversion. First and recurring MAX31856 results are shown separately.','MAX6675 转换时 CS 需保持高电平。MAX31856 的首个结果和后续结果分开显示。')}</footer></section>`
 if(id==='slope')return `${start('05',t('What a fixed slope misses','固定灵敏度会带来多大偏差？'),t('NIST model','NIST 计算'))}
 <div class="mx-setline"><strong>41.276 µV/°C</strong><strong id="mx-hot"></strong></div>
 <div class="mx-axis">${t('Difference (°C)','换算偏差 (°C)')}<span>${t('Hot junction (°C) →','测量端温度 (°C) →')}</span></div>
 <div id="mx-curve" class="mx-chart"></div>${slider('temp',t('Measuring junction °C','测量端温度 °C'),-200,1350,800)}
 <div id="mx-calc" class="mx-stats" aria-live="polite"></div></div><div class="mx-band">${t('Reference junction at 0 °C. The curve isolates the fixed-slope approximation. It excludes real circuit errors.','参考端固定为 0 °C。曲线只计算固定斜率近似造成的偏差，未计电路误差。')}</div></section>`
 if(id==='fit')return `${start('03',t('MAX31856 · channel pairs','MAX31856 · 通道间回归'),t('Fitted values','回归计算'))}
 <div class="mx-setline">${field('pair',t('Channels ','选择通道 '),8,Array.from({length:9},(_,k)=>[k,'TC'+(k+1)+' → TC'+(k+2)]))}<strong id="mx-eqn"></strong></div>
 <div class="mx-axis">${t('Fitted difference y − x (°C)','拟合差值 y − x (°C)')}<span>${t('First channel x (°C) →','前一通道 x (°C) →')}</span></div>
 <div id="mx-pairs" class="mx-chart"></div><div class="mx-stats" id="mx-fit" aria-live="polite"></div><div style="margin-top:18px">${slider('axis',t('First channel °C','前一通道读数 °C'),35,65,50)}</div></div>
 <div class="mx-band">${t('Efendi et al., Fig. 1 · The bold line shows the selected pair. All nine lines are predictions. Neither channel is a reference thermometer.','按 Efendi 等图 1 公布的系数计算。深色线为所选通道对，浅色线为其余八组。图中差值不能作为绝对测温误差。')}</div></section>`
 throw Error(id)
}
