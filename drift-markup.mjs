import fs from 'node:fs'
const csv=fs.readFileSync('./assets/kn-drift.csv','utf8').trim()
export function driftBlock(t){
return `<section id="drift" class="kn" aria-label="${t('Drift comparison','漂移对比')}">
<noscript><style>.kn .kn-tabs,.kn .kn-body,.kn-jump{display:none}</style><p style="padding:0 1em">${t('Enable JavaScript to explore the curves. The comparison tables below and CSV are available without it.','启用 JavaScript 可操作曲线图。也可以直接阅读下方的对比表或下载 CSV。')}</p></noscript>
<div class="kn-tabs" role="group" aria-label="${t('Compare by','对比维度')}">
${['Exposure time','Temperature','Diameter','Sheath design'].map((x,i)=>`<button type="button" aria-pressed="${!i}">${t(x,['恒温时间','温度','外径','护套结构'][i])}</button>`).join('')}
</div>
<div class="kn-body">
<div class="kn-head"><strong id="kn-title"></strong><div class="kn-filter">
<label id="kn-od">${t('Diameter','外径')} <select id="kn-dia"><option value="3">3.0 mm</option><option value="2">2.0 mm</option><option value="1.5">1.5 mm</option></select></label>
<label id="kn-duration" hidden>${t('Time','时长')} <select id="kn-hours"><option value="200">200 h</option><option value="400">400 h</option></select></label>
<label id="kn-only"><input type="checkbox" id="kn-exact"> ${t('Hide graph estimates','隐藏读图估值')}</label></div></div>
<div id="kn-meta"></div>
<div class="kn-key"><b class="kn-k">● &nbsp;${t('Type K','K 型')}</b><b class="kn-n">◆ &nbsp;${t('Type N','N 型')}</b><span id="kn-key"></span></div>
<svg id="kn-chart" tabindex="0" role="img"></svg>
<div id="kn-inspect" aria-live="polite"></div>
<div id="kn-caption"></div>
<details><summary>${t('Data behind this view','查看当前数据表')}</summary><div class="kn-grid"><table id="kn-table"></table></div></details>
</div>
<div class="kn-bottom"><a href="#method">${t('Data notes','数据说明')}</a><span></span><a download="K-N-drift.csv" href="/assets/kn-drift.csv">${t('Download CSV','下载 CSV')} ↓</a><a class="kn-off" href="/assets/k-n-drift-${t('en','zh')}.html" download="k-n-drift-${t('en','zh')}.html">${t('Offline article','离线全文')} ↓</a></div>
</section>
<script type="text/plain" id="kn-values">${csv}</script><script src="/assets/drift.js" defer></script>`
}
export function driftButton(id,t){
const words={diameter:['Compare all three diameters','对比三种外径'],time:['Inspect the 1.5 mm failure','查看 1.5 mm 探头失效点'],temperature:['Compare temperatures at 200 h','比较 200 小时的温度数据'],design:['Compare means and standard deviations','查看均值与标准差']}
return `<a href="#drift" data-view="${id}" class="kn-jump">${t(...words[id])} ↑</a>`
}
export function offline(page,en,dataId='kn-drift',scriptId='drift'){
const offlineCsv=fs.readFileSync('./assets/'+dataId+'.csv','utf8').trim()
const css=fs.readFileSync('assets/site.css','utf8').replace(/@font-face\{[^}]+\}/g,'')
const article=page.slice(page.indexOf('<article class="wrap story'),page.indexOf('</article>')+10)
.replace(/<div class="actions">.*?<\/div>/,'')
.replace(/<a class="kn-off".*?<\/a>/,'')
.replace('href="/assets/'+dataId+'.csv"','href="data:text/csv;charset=utf-8,'+encodeURIComponent(offlineCsv)+'"')
.replace(/src="\/(assets\/sheath-fig-\d+\.(jpeg|png))"/g,(_,path,ext)=>'src="data:image/'+ext+';base64,'+fs.readFileSync(path).toString('base64')+'"')
.replaceAll('href="/','href="https://thermalreference.com/')
.replace('<script src="/assets/'+scriptId+'.js" defer></script>',()=>'<script>'+fs.readFileSync('dist/assets/'+scriptId+'.js','utf8')+'</script>')
return `<!doctype html><html lang="${en?'en':'zh-Hans'}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${page.match(/<title>(.*?)<\/title>/)[1]}</title><style>${css} :root{font-family:system-ui,sans-serif}.kn-jump{display:inline-flex}</style></head><body><main>${article}</main></body></html>`
}
