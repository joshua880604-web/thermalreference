import fs from 'node:fs'
const rows=fs.readFileSync('assets/tc-response.csv','utf8').trim().split(/\r?\n/).slice(1).map(line=>line.split(','))
const data=rows.slice(0,7).map(([d,,...a],i)=>[+d,...a.slice(0,4).map(Number),...rows[i+7].slice(2,6).map(Number)])
const choice=(id,labels,active=0)=>`<div class="rxTabs" id="${id}">${labels.map((l,i)=>`<button aria-pressed="${i===active}">${l}</button>`).join('')}</div>`
export function measured(t){
 const a=t('Insulated','绝缘式'),b=t('Welded','接壳式')
 return `<div class="rx" id="rxMeasured" data-rows='${JSON.stringify(data)}'>
 <div class="rxTop"><strong><i></i>${t('SAB measurements','SAB 实测数据')}</strong><a href="#method">${t('Test conditions','试验条件')} ↓</a></div>
 <div class="rxSwitch">${choice('rxMedia',[t('Water','水'),t('Air','空气')])}${choice('rxPct',['t50','t90'],1)}</div>
 <div id="rxSpeed">${t('Water at 0.2 m/s · Time to 90% of the step','水流速 0.2 m/s · 达到温差 90% 所需时间')}</div>
 <div id="rxGrid"><div class="rHead"><span>Ø mm</span><span>${t('Time in seconds','时间（秒）')}</span><span>${a}</span><span>${b}</span></div>
 ${data.map(([d,,x,,,,y],i)=>`<button class="rRow" aria-pressed="${i===3}"><b>${d.toFixed(1)}</b><span class="rRails" aria-hidden="true"><i style="width:${100*x/17}%"></i><i style="width:${100*y/17}%"></i></span><span>${x.toFixed(2)}</span><span>${y.toFixed(2)}</span></button>`).join('')}</div>
 <div id="rxRead" aria-live="polite"></div>
 <div class="rxFoot"><span>${t('Select a diameter to compare tips.','点选外径，比较两种结构。')}</span><a href="/assets/tc-response.csv" download="tc-response.csv">${t('Full CSV','完整数据 CSV')} ↓</a><a class="kn-off" href="/assets/tc-response-${t('en','zh')}.html" download>${t('Offline article','离线阅读')} ↓</a></div>
 <details><summary>${t('All 56 measurements in seconds','查看全部 56 个实测读数（秒）')}</summary>
 ${[0,2].map((j,i)=>`<table><caption>${i?t('Air · speed disputed','空气 · 流速待确认'):t('Water · 0.2 m/s','水 · 0.2 m/s')}</caption><thead><tr><th>mm</th><th colspan="2">${a} A</th><th colspan="2">${b} B</th></tr><tr><th>Ø</th><th>t50</th><th>t90</th><th>t50</th><th>t90</th></tr></thead><tbody>${data.map(r=>`<tr>${[0,1+j,2+j,5+j,6+j].map(k=>`<td>${r[k]}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('')}</details>
 </div>`
}
export function model(t){
 return `<div class="rx" id="rxModel">
 <div class="rxTop"><strong><i></i>${t('First-order model','一阶模型模拟')}</strong><button id="rxReset">↺ ${t('Reset','重置')}</button></div>
 <div class="rxImport"><span id="rxPick"></span><div><button id="rxA">${t('Load insulated','代入绝缘式')}</button><button id="rxB">${t('Load welded','代入接壳式')}</button></div></div>
 <div id="rxInputs"><label>${t('Known time','已知量')}<select id="rxKnown"><option value="tau">τ</option><option value="50">t50</option><option value="90">t90</option></select></label>
 ${[['rxSec',t('Time','时间'),'s',2],['rxStart',t('Initial','起始'),'°C',20],['rxEnd',t('Final','终点'),'°C',80]].map(([id,k,u,v])=>`<label>${k} (${u})<input type="number" step="any" id="${id}" value="${v}" required></label>`).join('')}</div>
 <button id="rxExample">${t('Try the 3 mm example · Estimate t90 from t50','试算 3 mm 绝缘式探头 · 用 t50 预测 t90')} →</button>
 <div id="rxError" role="alert" hidden></div>
 <div id="rxResult"><div id="rxChart"></div><div id="rxLegend" hidden></div>
 <div class="rxCursor"><label for="rxSlide">${t('Elapsed time','经过时间')}</label><output id="rxPoint"></output></div>
 <input type="range" id="rxSlide" min="0" max="5000" value="1000" step="1" aria-label="${t('Trace the response','沿曲线查看示值')}">
 <div id="rxTimes"></div><div id="rxDiff" aria-live="polite"></div></div>
 <noscript>${t('Enable JavaScript to run the calculator.','启用 JavaScript 即可使用计算器。')}</noscript>
 </div>`
}
// Step log

export function logger(t){
 return `<div class="rx" id="rxLog">
 <div class="rxTop"><strong><i></i>${t('Step test reader','阶跃记录分析')}</strong><span>${t('Processed locally','仅在本机计算')}</span></div>
 <div class="logBody">
 <div class="logButtons"><button id="rxHeat">${t('Heating demo','升温示例')}</button><button id="rxCool">${t('Cooling demo','降温示例')}</button><button id="rxClear">${t('Clear','清空')}</button><button id="rxImport">${t('Open CSV','导入 CSV')}</button><input type="file" accept=".csv,.txt,.tsv" id="rxFile" hidden></div>
 <label for="rxLogData">${t('Time (s) and temperature (°C) · two columns','时间（秒）和温度（°C）· 每行一组')}</label>
 <textarea id="rxLogData" rows="5" autocomplete="off" spellcheck="false" placeholder="time_s,temperature_C&#10;0,20&#10;0.5,32.5"></textarea>
 <div class="logSettings">${[['T0',t('Step at (s)','阶跃时刻 (s)')],['Ti',t('Initial (°C)','初温 (°C)')],['Tf',t('Final (°C)','终温 (°C)')]].map(([id,name])=>`<label>${name}<input type="number" autocomplete="off" id="rx${id}" step="any"></label>`).join('')}</div>
 <div id="rxLogMsg" role="status"></div>
 <div id="rxLogOut" hidden>
 <div class="logKeys"><span id="rxLogName"></span><span id="rxFitName">${t('First order from t63.2','按 t63.2 估算的一阶曲线')}</span></div>
 <div id="rxLogPlot"></div>
 <div id="rxLogValues"></div>
 <div id="rxLogCompare"></div>
 <a id="rxLogDownload" download="response-crossings.csv">${t('Download crossing times · CSV','下载响应时间 CSV')} ↓</a>
 </div>
 </div></div><script src="/assets/tc-response.js" defer></script>`
}
