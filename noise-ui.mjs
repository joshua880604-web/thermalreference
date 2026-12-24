import fs from 'node:fs'
const rows=fs.readFileSync('assets/tc-noise.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(','))
const tabs=(id,opts)=>`<div class="rxTabs" id="${id}">${opts.map((s,i)=>`<button type="button" aria-pressed="${!i}">${s}</button>`).join('')}</div>`
export function noiseChart(t){
 return `<div id="nsBench" class="rx ns">
 <div class="rxTop"><strong><i></i>${t('Type T · Bench measurements','T 型热电偶 · 台架实测')}</strong><a href="#source-ADnoise">ADI CN-0384 [2]</a></div>
 <div class="rxSwitch"><b>${t('Input noise · RMS','输入噪声 · 有效值')}</b>${tabs('nsUnits',['nV',t('m°C equivalent','折算 m°C')])}</div>
 <div class="nsPad">${rows.map((r,i)=>`<div class="nsConfig"><b>${r[5]} SPS · ${i?t('Post filter · Low power','后置滤波 · 低功耗'):t('sinc⁴ · Full power','sinc⁴ 滤波 · 全功耗')}</b><small>${t('Fig. ','图 ')}${r[8]}</small></div>
 ${[6,7].map(j=>`<div class="nsBar"><span>${j===6?t('Shorted','输入短接'):t('Connected','接入探头')}</span><div><i style="width:${100*r[j]/240}%"></i></div><b data-nv="${r[j]}">${r[j]} nV</b></div>`).join('')}`).join('')}
 <div class="nsNote" id="nsScale" aria-live="polite">${t('Same linear scale for both tests. SPS means output samples per second.','两组共用同一线性刻度。SPS 表示每秒输出的样本数。')}</div></div>
 <div class="rxFoot"><a href="/assets/tc-noise.csv" download="tc-noise.csv">${t('Source data','实测数据')} CSV ↓</a><a class="kn-off" href="/assets/tc-noise-${t('en','zh')}.html" download>${t('Offline article','离线文章')} ↓</a></div></div>`
}
export function noiseModel(t){
 return `<div id="nsModel" class="rx ns">
 <div class="rxTop"><strong><i></i>${t('Calculated response · Sine input','模型计算 · 正弦干扰')}</strong><button id="nsReset">↺ ${t('Reset','重置')}</button></div>
 <div class="nsPad">
 <div class="rxSwitch">${tabs('nsType',['K','J','T','E','N'])}${tabs('nsHz',['50 Hz','60 Hz'])}</div>
 <div class="nsInputs"><label>${t('Hot junction (°C)','热端温度 (°C)')}<input type="number" id="nsTemp" min="-100" max="350" step="any" value="100"></label><label>${t('Peak-to-peak (µV)','干扰峰峰值 (µV)')}<input type="number" id="nsVolt" min="0" max="1000" step="any" value="80"></label></div>
 <label class="nsWindow" for="nsWin">${t('Averaging window','平均窗口')}<b id="nsMs">10 ms</b></label>
 <input id="nsWin" type="range" min="0" max="100" step="1" value="10">
 <div id="nsPresets">${[0,10,20,50,100].map(x=>`<button data-win="${x}">${x} ms</button>`).join('')}</div>
 <div id="nsAlert" class="nsNote" role="alert"></div>
 <div id="nsResult">
 <div class="nsStats" aria-live="polite"><div>${t('Input swing','原始温差')}<b></b></div><div>${t('After averaging','平均后温差')}<b></b></div><div>${t('Remaining','剩余振幅')}<b></b></div></div>
 <div id="nsWave"></div>
 <div id="nsInfo" class="nsNote"></div></div>
 <noscript>${t('Enable JavaScript for the calculator.','启用 JavaScript 后可使用计算器。')}</noscript>
 </div></div>`
}
export function noiseLog(t){
 return `<div class="rx ns" id="nsCompare"><div class="rxTop"><strong><i></i>${t('Compare your temperature logs','现场温度记录对比')}</strong><button id="nsClear">${t('Clear','清空')}</button></div>
 <div class="nsPad"><div class="nsHint">${t('Paste one column per test, 3–5,000 readings each. Match the sample count. Use decimal points, with no headers or fault codes. Data stays in this browser.','左右各粘贴一列温度，每列 3 至 5,000 个读数，两列等长。用小数点，不含表头或故障码。数据仅在浏览器内处理。')}</div>
 <div class="nsInputs">${['A','B'].map((l,i)=>`<label>${i?t('After','整改后'):t('Before','整改前')} (°C)<textarea id="ns${l}" rows="4" spellcheck="false" placeholder="${t('One value per line','每行一个数')}"></textarea></label>`).join('')}</div>
 <div class="nsActions"><button id="nsRun">${t('Compare readings','对比读数')}</button><button id="nsDemo">${t('Try simulated data','试用模拟数据')}</button></div>
 <div id="nsMsg" role="status"></div><div id="nsOutput"></div></div>
 </div><script src="/assets/tc-noise.js" defer></script>`
}
