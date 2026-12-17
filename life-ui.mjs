import fs from 'node:fs'
const csv=fs.readFileSync('assets/heater-life.csv','utf8').trim()
export function lifeBlock(t){
 const options=csv.split('\n').slice(1,13).map(x=>x.split(',')[1])
 const select=(id,n)=>`<select id="hl-${id}">${options.map((x,i)=>`<option value="${i}" ${i===n?'selected':''}>${x}</option>`).join('')}</select>`
 const input=(id,label,v)=>`<label>${label}<input id="hl-${id}" type="number" inputmode="decimal" min="0.01" step="any" value="${v}" required></label>`
 return `<section class="kn hl" id="life" aria-label="${t('Compare heater tests','加热管试验对比')}">
 <noscript><style>.hl-interactive,.hl-jump{display:none}</style><p>${t('The tables below and CSV provide the results without JavaScript.','可在正文表格和 CSV 中查看结果。')}</p></noscript>
 <div class="hl-interactive">
 <div class="kn-tabs" role="group" aria-label="${t('View','视图')}">${[t('Still air','静止空气'),t('Water cycles','水中循环'),t('Heated length','发热长度')].map((x,i)=>`<button type="button" aria-pressed="${i===0}">${x}</button>`).join('')}</div>
 <div class="hl-main">
 <div class="kn-head"><strong id="hl-heading"></strong><button id="hl-unit" type="button" aria-label="${t('Switch between metric and US units','切换公制和美制单位')}">°C / °F</button></div>
 <div id="hl-meta"></div>
 <div id="hl-air"><label><i>A</i>${select('a',2)}</label><span>→</span><label><i>B</i>${select('b',10)}</label><span id="hl-units">W/cm²</span></div>
 <div id="hl-water" hidden><label>${t('Cycle','循环')} <b id="hl-no">20</b><input type="range" min="1" max="20" value="20" id="hl-cycle"></label><button id="hl-avg" type="button" aria-pressed="false">${t('Mean of last 5','末五次均值')}</button></div>
 <div id="hl-length" hidden>${input('power',t('Power (W)','功率 (W)'),1000)}${input('od',t('Outside Ø (mm)','管外径 (mm)'),12)}${input('total',t('Total (mm)','全长 (mm)'),660)}${input('active',t('Heated (mm)','发热段 (mm)'),510)}</div>
 <div id="hl-stats" aria-live="polite"></div>
 <svg id="hl-plot" role="img" tabindex="0"></svg>
 <div id="hl-foot"></div>
 <details id="hl-details"><summary>${t('View data table','查看数据表')}</summary><div class="kn-grid"><table id="hl-table"></table></div></details>
 </div></div>
 <div class="kn-bottom"><a href="#method">${t('Data notes','数据说明')}</a><span></span><a download="heater-life.csv" href="/assets/heater-life.csv">${t('Download CSV','下载 CSV')} ↓</a><a class="kn-off" download="heater-life-${t('en','zh')}.html" href="/assets/heater-life-${t('en','zh')}.html">${t('Offline article','离线全文')} ↓</a></div>
 </section>
 <script type="text/plain" id="hl-data">${csv}</script><script src="/assets/heater-life.js" defer></script>`
}
export function lifeLink(key,t){
 let caption={failure:t('Compare the last two readings','比较最后两个测点'),water:t('Compare the last five cycles','对照最后五次循环'),geometry:t('Try different heated lengths','调整发热段长度')}[key]
 return `<a href="#life" data-life="${key}" class="kn-jump hl-jump">${caption} ↑</a>`
}
