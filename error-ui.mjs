import fs from 'node:fs'
const csv=fs.readFileSync('assets/tc-errors.csv','utf8').trim()
export function errorBlock(t){
 const slider=(key,label,max,val)=>`<label>${label} <b id="er-${key}V"></b><input type="range" min="0" max="${max}" value="${val}" id="er-${key}"></label>`
 return `<section class="kn err" id="errors" aria-label="${t('Thermocouple errors','热电偶测温误差')}">
 <noscript><style>.er-js,.er-jump{display:none}</style>${t('See the article and CSV for the measurements.','请在正文与 CSV 中查看试验数据。')}</noscript>
 <div class="er-js">
 <div class="kn-tabs" role="group" aria-label="${t('Select a case','选择案例')}">${[t('Immersion depth','插入深度'),t('Radiation','辐射误差'),t('Cold junction','冷端补偿')].map((v,i)=>`<button type="button" aria-pressed="${i===0}">${v}</button>`).join('')}</div>
 <div class="kn-body">
 <div class="kn-head"><strong id="er-title"></strong><span id="er-tag"></span></div>
 <div id="er-sub"></div>
 <div class="er-controls" id="er-c0">${slider('depth',t('Depth','插深'),5,5)}<button id="er-unit" type="button"></button></div>
 <div class="er-controls" id="er-c1" hidden><label>${t('Air speed','风速')} <select id="er-speed"><option value="0">1.5 m/s · 300 fpm</option><option value="1">2.5 m/s · 500 fpm</option><option value="2">6.6 m/s · 1300 fpm</option></select></label><button id="er-radunit" type="button"></button></div>
 <div class="er-controls" id="er-c2" hidden><label>${t('Hot junction','测量端')} <select id="er-hot"><option>100</option><option>300</option><option>600</option><option>900</option></select> °C</label>${slider('cold',t('Terminal','端子实温'),60,25)}${slider('used',t('CJC input','补偿取值'),60,0)}<button id="er-fix" type="button">${t('Match terminal','按实温补偿')}</button></div>
 <div id="er-stats" aria-live="polite"></div>
 <svg id="er-plot" role="img" tabindex="0"></svg>
 <div id="er-note"></div>
 <details><summary>${t('View data table','查看数据表')}</summary><div class="kn-grid"><table id="er-table"></table></div></details>
 </div></div>
 <div class="kn-bottom"><a href="#method">${t('Data notes','数据说明')}</a><span></span><a download="tc-errors.csv" href="/assets/tc-errors.csv">${t('Test data CSV','试验数据 CSV')} ↓</a><a class="kn-off" download="tc-errors-${t('en','zh')}.html" href="/assets/tc-errors-${t('en','zh')}.html">${t('Offline article','离线全文')} ↓</a></div>
 </section>
 <script type="text/plain" id="er-data">${csv}</script><script src="/assets/tc-errors.js" defer></script>`
}
export function errorLink(k,t){
 return `<a class="kn-jump er-jump" href="#errors" data-err="${k}">${[t('Compare the three probes','对比三支探头的曲线'),t('Compare shielding at each speed','切换风速，查看屏蔽效果'),t('Try correcting the cold junction','试一试按端子实温补偿')][+k]} ↑</a>`
}
