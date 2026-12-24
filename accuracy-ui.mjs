import {names,types,rules,expr,volts} from './assets/accuracy-data.mjs'
import fs from 'node:fs'
const csv=['setpoint_C,record,readings_per_value,emf_mV,source_id',...Object.entries(volts).flatMap(([k,v])=>v.map((a,i)=>[k,i+1,k==1000?1:4,(a/1000).toFixed(3),k==1000?'C':'B'].join(',')))].join('\n')
export const makeCSV=()=>fs.writeFileSync('dist/assets/tc-repeatability.csv',csv+'\n')
export function exportAccuracy(html,en){
 const code=fs.readFileSync('assets/accuracy-data.mjs','utf8').replace(/^export /gm,'')+'\n'+fs.readFileSync('assets/accuracy.mjs','utf8').replace(/^import .*$/m,'')
 const css=['site','accuracy'].map(n=>fs.readFileSync('assets/'+n+'.css','utf8')).join('\n').replace(/@font-face\{[^}]+\}/g,'')
 const article=html.match(/<article class="wrap story">[\s\S]*?<\/article>/)[0]
 .replace(/<div class="actions">.*?<\/div>/,'')
 .replace(/<a class="kn-off".*?<\/a>/,'')
 .replace('href="/assets/tc-repeatability.csv"','href="data:text/csv;charset=utf-8,'+encodeURIComponent(csv)+'"')
 .replaceAll('href="/','href="https://thermalreference.com/')
 .replace('<script type="module" src="/assets/accuracy.mjs"></script>','')
 return `<!doctype html><html lang="${en?'en':'zh-Hans'}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">${html.match(/<title>.*?<\/title>/)[0]}<style>${css} :root{font-family:system-ui,sans-serif}</style></head><body><main>${article}</main><script>(()=>{${code}})()</script></body></html>`
}
export function accuracyUI(id,t){
 const zh=t(false,true),labels=names(zh)
 const buttons=(opts,group)=>`<div class="abtn" id="${group}">${opts.map((s,i)=>`<button type="button" aria-pressed="${!i}">${s}</button>`).join('')}</div>`
 const head=(a,b)=>`<div class="ahead"><b>${a}</b>${b}</div>`
 const unit=t('Temperature','温度')
 const nojs=`<noscript>${t('Enable JavaScript for the interactive charts. The tables and examples below work without it.','启用 JavaScript 可操作图表。下方表格和算例可直接阅读。')}</noscript>`
 if(id==='main')return `<script type="module" src="/assets/accuracy.mjs"></script>${nojs}<div class="ac" id="aMain" hidden>
 ${head(t('Initial tolerance','初始允差'),buttons(['°C','°F'],'aUnits'))}
 <div class="ain"><label>${t('Thermocouple type','热电偶分度号')}<select id="aType">${types.map(k=>`<option value="${k}">${t('Type '+k,k+' 型')}</option>`).join('')}</select></label>
 <label>${unit} <span id="aUnit">°C</span><input type="number" step="any" id="aTemp" value="800"></label>
 <label>${t('Highlight curve','突出显示')}<select id="aFocus">${labels.map((l,i)=>`<option value="${i}">${l}</option>`).join('')}</select></label></div>
 <label id="amims" hidden><input type="checkbox" id="aMIMS"> ${t('Type E · Mineral-insulated, metal-sheathed (MIMS)','E 型 · 矿物绝缘金属护套结构（MIMS）')}</label>
 <div class="ares" aria-live="polite"><div><small id="aName"></small><strong id="aLimit"></strong></div><div id="aCalc"></div></div>
 <div class="asm" id="aAxis"></div><svg id="aChart" role="img"></svg>
 <input class="arange" id="aRange" type="range" aria-label="${unit}">
 <div id="aLegend"></div><div class="asm" id="aHint"></div>
 <div class="afoot"><button id="aReset">↺ ${t('Reset to K at 800 °C','恢复 K 型 800 °C')}</button><a class="kn-off" href="/assets/tc-accuracy-${t('en','zh')}.html" download>${t('Offline article','下载离线文章')} ↓</a><a href="#tables">${t('All limits','全部限值')} ↓</a></div></div>`
 if(id==='tables'){
 const tab=(start,end)=>`<div class="atable"><table><thead><tr><th>${t('Type','分度号')}</th>${labels.slice(start,end).map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${['K / N','J','T','E','R / S','B'].map(x=>`<tr><th scope="row">${x}</th>${rules(x[0]).slice(start,end).map((r,j)=>`<td>${r.length?r.map(q=>x==='K / N'&&q[0]===-200&&start===3?`<b>${t('K only','仅 K 型')} · −200 … 0</b>${expr(q)}`:`<b>${q[0]} … ${q[1]}</b>${expr(q)}`).join(''):'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
 return `<h3>IEC 60584-1:2013 · ${t('Classes 1, 2 and 3','1、2、3 级')}</h3>${tab(0,3)}<h3>ASTM E230/E230M-23a · ${t('Standard and special tolerances','标准与特殊允差')}</h3>${tab(3,5)}`
 }
 if(id==='case')return `<div class="ac" id="acCase" hidden>
 ${head(t('Type K · 800 °C · IEC Class 1','K 型 · 800 °C · IEC 1 级'),'<button id="cReset">↺ '+t('Original','恢复原例')+'</button>')}
 <div class="ain pair"><label>${t('K mean / mV','K 型均值 / mV')}<input id="ck" type="number" step=".001" value="33.364"></label><label>${t('S mean / mV','S 型均值 / mV')}<input id="cs" type="number" step=".001" value="7.339"></label></div>
 <div class="asm">${t('Local model · K 33.120–33.430 mV · S 7.320–7.374 mV','局部模型输入范围 · K 33.120–33.430 mV · S 7.320–7.374 mV')}</div>
 <div class="astats" aria-live="polite">${[t('Direct','直接换算'),t('Adjustment','炉温修正'),t('Error','示值误差')].map((s,i)=>`<div><small>${s} / °C</small><b id="c${i}"></b></div>`).join('')}</div>
 <div class="abar"><div></div><span>−3.20</span><span>0 °C</span><span>+3.20</span><i id="cMarker"></i></div>
 <div class="aout" id="cOut" aria-live="polite"></div>
 <div class="afoot"><label><input type="checkbox" id="cAdj" checked> ${t('Apply reference adjustment','计入炉温修正')}</label><button id="cDemo">${t('Try 33.380 mV','试算 33.380 mV')} →</button></div></div>`
 if(id==='scatter')return `<div class="ac" id="acRep" hidden>${head(t('Type K · Repeatability','K 型 · 重复性'),buttons(['400 °C','600 °C','1000 °C'],'rTabs'))}
 <div id="rNote" class="asm"></div>
 <div class="astats">${[t('Mean','均值')+' / mV',t('Range','极差')+' / μV',t('Sample SD','样本标准差')+' / μV'].map((s,i)=>`<div><small>${s}</small><b id="r${i}"></b></div>`).join('')}</div>
 <div class="asm">${t('Deviation from series mean (μV) by record number','各次读数相对该温度点均值的偏差（μV） · 横轴为序号')}</div>
 <svg id="rPlot" role="group" aria-label="${t('Repeated readings','重复测量')}"></svg><div id="rPoint" class="aout" aria-live="polite"></div>
 <div class="afoot"><span>${t('Select a point to inspect it','点选数据点查看读数')}</span><a href="/assets/tc-repeatability.csv" download>${t('22 values','22 个数值')} CSV ↓</a></div></div>
 <details class="adata"><summary>${t('View all recorded EMFs in mV','展开全部热电势数据（mV）')}</summary>${Object.entries(volts).map(([k,v])=>`<p><b>${k} °C</b>　${v.map(a=>(a/1000).toFixed(3)).join(' · ')}</p>`).join('')}</details>`
}
