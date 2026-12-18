import fs from 'node:fs'
const csv=fs.readFileSync('assets/sheath-failure.csv','utf8').trim()
const credit=t=>`<div class="sf-credit">${t('Figures and measurements','图片与测量数据')} · <a href="https://doi.org/10.1007/s44173-023-00014-6">Ibrahim &amp; MacIntyre (2023)</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · ${t('Original images, charts redrawn','原图未修改，图表重新绘制')}</div>`
function picture(fig,alt,t){
 return `<button type="button" class="sf-photo" aria-label="${t('Enlarge','放大')} · ${alt}"><img src="/assets/sheath-fig-${fig}.${fig===20?'png':'jpeg'}" alt="${alt}" width="1181" height="${({2:888,8:886,11:887,20:1026,21:1045})[fig]}"><span>${t('Fig. ','原图 ')}${fig}　↗</span></button>`
}
export function sheathPair(t){
 return `<div class="sf-pair"><div><div>${picture(20,t('Corrosion products covering a spot on the sheath','清理前，腐蚀产物覆盖护套表面'),t)}<b>${t('Before cleaning · deposit','清理前 · 表面沉积物')}</b></div><div>${picture(21,t('A hole visible near the center after cleaning','清理后，原锈斑中心附近可见穿孔'),t)}<b>${t('After cleaning · perforation','清理后 · 中心附近露出穿孔')}</b></div></div>${credit(t)}</div>`
}
export function sheathLink(k,t){
 return `<a href="#sheath" class="kn-jump sf-link" data-sf="${k}">${[t('Compare the wall measurements','对比截面测点'),t('Compare hardness at matching positions','对比相同位置的硬度'),t('Check the spectra by region','按区域查看能谱数据'),t('Calculate the load change','试算电压变化对功率的影响')][+k]} ↑</a>`
}
export function sheathBlock(t){
 const tab=[t('Wall thickness','剩余壁厚'),t('Hardness','显微硬度'),t('Chlorine (EDS)','局部氯含量'),t('Voltage & power','电压与功率')]
 const photos=[[8,t('Outer and inner surfaces with 189.7 and 824.8 µm wall measurements','护套截面，左侧壁厚 189.7 µm，右侧 824.8 µm')],[11,t('Branching cracks next to the inner surface of the sheath','护套内表面附近的分叉裂纹')],[2,t('Damaged areas A through E on a double-loop heater','双 U 形电热管的 A 至 E 损伤部位')]]
 return `<section class="kn sf" id="sheath" aria-label="${t('Investigate sheath damage','护套损伤分析')}">
 <noscript><style>.sf-live,.sf-link{display:none}</style>${t('See the data in the article and CSV.','可在正文和 CSV 中查看数据。')}</noscript>
 <div class="sf-live">
 <div class="kn-tabs" role="group" aria-label="${t('Select a comparison','选择对比项目')}">${tab.map((v,i)=>`<button type="button" aria-pressed="${i===0}">${v}</button>`).join('')}</div>
 <div class="kn-body">
 <div class="kn-head"><strong id="sf-title"></strong><span id="sf-tag"></span></div>
 <div class="sf-main">
 <div>${photos.map(([n,alt],i)=>`<div id="sf-fig${i}" ${i?'hidden':''}>${picture(n,alt,t)}</div>`).join('')}<div id="sf-fig3" hidden><svg id="sf-plot" viewBox="0 0 360 236" role="img" tabindex="0"></svg></div></div>
 <div class="sf-metrics">
 <div id="sf-opts0" class="sf-opts"><span>${t('Thickness','截面厚度')}</span><button aria-pressed="true">µm</button><button aria-pressed="false">mm</button></div>
 <div id="sf-opts1" class="sf-opts" hidden><label>${t('Location','位置')} <select id="sf-loc">${[t('Mid-wall','壁厚中部'),t('Near ID','靠近内壁'),t('Near OD','靠近外壁'),t('By the crack','紧邻裂纹')].map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select></label></div>
 <div id="sf-opts2" class="sf-opts" hidden><span>${t('Cl (%)','氯 (%)')}</span>${['A','B',t('Inside B','B 区内部')].map((x,i)=>`<button aria-pressed="${!i}">${x}</button>`).join('')}</div>
 <div id="sf-opts3" hidden><div class="sf-inputs"><label>${t('Rated voltage','额定电压')} (V)<input id="sf-v" type="number" required step="any" min="1" max="1500" value="220"></label><label>${t('Rated power','额定功率')} (W)<input id="sf-p" type="number" required step="any" min="1" max="1000000" value="2000"></label></div>
 <label class="sf-change">${t('Element voltage','元件端电压')} <b id="sf-actual"></b><input type="range" id="sf-offset" min="-20" max="20" value="10"></label></div>
 <div id="sf-result" aria-live="polite"></div>
 </div></div>
 <div id="sf-note"></div>
 <details id="sf-details"><summary>${t('View data table','展开数据表')}</summary><div class="kn-grid"><table id="sf-table"></table></div></details>
 <div id="sf-source">${credit(t)}</div>
 </div></div>
 <div class="kn-bottom"><a href="#method">${t('Methods','数据说明')}</a><span></span><a href="/assets/sheath-failure.csv" download="sheath-failure.csv">${t('Measurements CSV','实测 CSV')} ↓</a><a class="kn-off" href="/assets/sheath-failure-${t('en','zh')}.html" download="sheath-failure-${t('en','zh')}.html">${t('Offline article','离线全文')} ↓</a></div>
 </section>
 <dialog id="sf-enlarge" aria-label="${t('Original figure','原始图片')}"><header><button id="sf-zoom" aria-pressed="false">${t('Actual size','原始尺寸')}</button><button id="sf-close" autofocus>${t('Close','关闭')} ×</button></header><div id="sf-window"><img alt=""></div><div id="sf-caption"></div></dialog>
 <script type="text/plain" id="sf-data">${csv}</script><script src="/assets/sheath-failure.js" defer></script>`
}
