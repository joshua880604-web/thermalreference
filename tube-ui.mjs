import {tubes,furnace,shock} from './assets/tube-data.mjs'
import fs from 'node:fs'
const csv=['source,mode,setpoint_C,probe,delta_C,response_s,cycles,specimen,flexural_MPa',...furnace.flatMap(([temp,...v])=>[0,1,2,3].map(i=>{
 const j=Math.floor(i/2)*4+i%2
 return ['Zou_Fig4',i<2?'separate':'together',temp,301+i%2,v[j].toFixed(3),v[j+2],'','',''].join(',')
})),...shock.flatMap(([cycle,...v])=>v.map((x,i)=>['Liu_Table1','S1',cycle?1200:'RT','','','',cycle,i+1,x].join(',')))].join('\n')+'\n'
export const writeTubeCSV=()=>fs.writeFileSync('dist/assets/tube-tests.csv',csv)
export function tubeUI(id,t){
 const options=(arr)=>arr.map(([a,b],i)=>`<option value="${i}">${t(a,b)}</option>`).join('')
 const buttons=(key,list)=>`<div class="tt-switch" id="tt-${key}">${list.map(([en,zh],i)=>`<button type="button" aria-pressed="${!i}">${t(en,zh)}</button>`).join('')}</div>`
 const head=(n,title)=>`<header><b>${n}</b><strong>${title}</strong></header>`
 const table=(rows)=>`<div class="tableWrap"><table>${rows.map((r,i)=>`<tr>${r.map(v=>i?`<td>${v??'—'}</td>`:`<th>${v}</th>`).join('')}</tr>`).join('')}</table></div>`
 if(id==='selector')return `<section class="tt" id="tt-picker">${head('01',t('Protection tube selector','保护管材质初选'))}
 <div class="tt-controls">
 <div class="tt-presets"><span>${t('Examples','工况示例')}</span>${[['Air furnace','空气炉'],['Hot kiln','高温窑炉'],['Molten Al','铝液'],['Sulfur gas','含硫烟气'],['Pipeline','承压管线']].map(([e,z],i)=>`<button aria-pressed="${!i}">${t(e,z)}</button>`).join('')}</div>
 <div class="tt-fields">
 <label>${t('Process medium','接触介质')}<select id="tt-env">${options([['Clean air','清洁空气'],['Molten aluminum','铝及铝合金熔体'],['Sulfur-bearing gas','含硫气体'],['Pressure boundary','承压工况']])}</select></label>
 <label>${t('Normal','常用温度')}<input id="tt-normal" type="number" value="1000" step="any"></label>
 <label>${t('Peak','峰值温度')}<input id="tt-peak" type="number" value="1100" step="any"></label>
 <label>${t('Unit','单位')}<select id="tt-unit"><option>°C</option><option>°F</option></select></label></div>
 <div class="tt-flags"><label><input type="checkbox" id="tt-cycle">${t('Rapid thermal cycling','频繁急冷急热')}</label><label><input type="checkbox" id="tt-seal">${t('Gas barrier required','需要气密隔离')}</label></div></div>
 <div class="tt-feedback" id="tt-result" aria-live="polite"></div>
 <div class="tt-plot" id="tt-plot"></div>
 <noscript>${t('Enable JavaScript for comparisons. The catalog values are listed below.','启用 JavaScript 可交互比较，下方列出样本数据。')}</noscript>
 <footer>${t('CHINO [1] · Select a row for limits and checks.','CHINO [1] · 点开材料行查看温差与使用限制。')}<a class="kn-off" download href="/assets/tc-tubes-${t('en','zh')}.html">${t('Offline article ↓','下载离线版 ↓')}</a></footer>
 </section><script type="module" src="/assets/tube-client.mjs"></script>`
 if(id==='layers')return `<section class="tt tt-cross">
 <div class="tt-plot">
 <div class="tt-sets"><strong>${t('Probe cross-section','测温组件纵剖面')}</strong>${buttons('layers',[['With outer tube','带外保护管'],['Probe only','只看铠装探头']])}</div>
 <svg role="img" aria-label="${t('Longitudinal section of an ungrounded sheathed thermocouple with a removable outer tube.','绝缘式铠装热电偶与可分离外保护管的纵剖面示意。')}" viewBox="0 0 480 190" width="100%">
 <defs>
 <pattern id="tt-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="7" height="7" fill="#9bd9d3"/><path d="M0 0V7" stroke="#399b96" stroke-width="1.7"/></pattern>
 <pattern id="tt-powder" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#f8f2da"/><circle cx="3" cy="3" r=".7" fill="#b39d60"/></pattern>
 </defs>
 <g id="tt-shell">
 <path d="M29 39H383a55 55 0 0 1 0 110H29v-16H383a39 39 0 0 0 0-78H29Z" fill="url(#tt-hatch)" stroke="#147873" stroke-width="1.5"/>
 <path d="M60 16H92L117 47" fill="none" stroke="#127a76" stroke-width="1.5"/>
 <circle cx="57" cy="16" r="12" fill="#087f80"/><text x="57" y="21" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold">1</text></g>
 <path d="M15 69H363a25 25 0 0 1 0 50H15" stroke="#173c5b" stroke-width="1.5" fill="#627e94"/>
 <path d="M15 76H363a18 18 0 0 1 0 36H15" fill="url(#tt-powder)" stroke="#173c5b"/>
 <path d="M4 87H345L360 94" stroke="#be5229" stroke-width="4" fill="none"/>
 <path d="M4 101H345L360 94" stroke="#345571" stroke-width="4" fill="none"/>
 <circle cx="360" cy="94" r="5" fill="#ab4521"/>
 <g stroke="#173c5b" stroke-width="1.4" fill="none">
 <path d="M178 16H211L236 72M111 175H144L179 108M425 175H384L360 100"/></g>
 <g fill="#173c5b"><circle cx="175" cy="16" r="12"/><circle cx="108" cy="175" r="12"/></g>
 <circle cx="428" cy="175" r="12" fill="#b64a21"/>
 <g font-size="14" text-anchor="middle" font-weight="bold" fill="#fff"><text x="175" y="21">2</text><text x="108" y="180">3</text><text x="428" y="180">4</text></g>
 </svg>
 <div class="tt-key">${[['Outer protection tube','外保护管'],['Metal sheath','铠装金属护套'],['Compacted insulation','压实绝缘层'],['Measuring junction','测量端焊点']].map(([e,z],i)=>`<span><b>${i+1}</b>${t(e,z)}</span>`).join('')}</div></div>
 <footer aria-live="polite" id="tt-exposed">${t('The outer tube contacts the process. Heat crosses the tube, gap and sheath before reaching the junction.','外保护管接触介质。热量经管壁、间隙和护套传到内部测量端。')}</footer></section>`
 if(id==='table')return table([[t('Material','保护管材料'),t('Usual °C','常用 °C'),t('Max °C','最高 °C'),t('Check before ordering','选材核对项')],...tubes.map(r=>[t(r[1],r[2]),r[3],r[4],t(r[5],r[6])])])
 if(id==='shock')return `<section class="tt">${head('02',t('Silicon nitride · Air cooling from 1200 °C','氮化硅试样 · 1200 °C 空冷热震'))}
 <div class="tt-plot">${buttons('strength',[['Flexural strength','抗弯强度'],['Mean retained','均值保留率']])}<div id="tt-shock" aria-live="polite"></div></div>
 <footer>${t('Liu et al. [6] · S1, Table 1 · Three values per group','刘胜等 [6] · 表 1，S1 试样，每组 3 个值')}</footer></section>`
 if(id==='test')return `<section class="tt">${head('03',t('Type K · GH3039 tubes in a blackbody furnace','K 型热电偶 · GH3039 套管黑体炉试验'))}
 <div class="tt-plot"><div class="tt-sets">${buttons('mode',[['Separately','单独放置'],['Together','同时放置']])}${buttons('metric',[['Response (s)','响应时间 (s)'],['Difference (°C)','温差 (°C)']])}</div>
 <div class="tt-legend"><span><i></i>301 · ${t('No plug','无堵头')}</span><span><i class="tt-warm"></i>302 · ${t('With plug','有堵头')}</span></div>
 <div id="tt-furnace" aria-live="polite"></div></div>
 <footer>${t('Zou et al. [7] · Fig. 4, heating points','邹峙剑等 [7] · 图 4 升温节点')}<a download="tube-tests.csv" href="/assets/tube-tests.csv">${t('Both experiments · CSV ↓','两组试验数据 CSV ↓')}</a></footer></section>
 <details class="tt-data"><summary>${t('View all furnace data','查看全部黑体炉数据')}</summary>${table([[t('Run','放置'), '°C','301 Δ°C','302 Δ°C','301 s','302 s'],...[0,1].flatMap(g=>furnace.map(r=>[g?t('Pair','同时'):t('Solo','单独'),r[0],...r.slice(1+4*g,5+4*g)]))])}</details>`
 throw Error(id)
}
export function exportTube(html,en){
 const code=fs.readFileSync('assets/tube-data.mjs','utf8').replace(/^export /gm,'')+'\n'+fs.readFileSync('assets/tube-client.mjs','utf8').replace(/^import .*$/m,'')
 const css=['site','tube-guide'].map(n=>fs.readFileSync('assets/'+n+'.css','utf8')).join('\n').replace(/@font-face\{[^}]+\}/g,'')
 const article=html.match(/<article class="wrap story">[\s\S]*?<\/article>/)[0]
 .replace(/<div class="actions">.*?<\/div>/,'')
 .replace(/<a class="kn-off".*?<\/a>/,'')
 .replace('href="/assets/tube-tests.csv"','href="data:text/csv;charset=utf-8,'+encodeURIComponent(csv)+'"')
 .replaceAll('href="/','href="https://thermalreference.com/')
 .replace('<script type="module" src="/assets/tube-client.mjs"></script>','')
 return `<!doctype html><html lang="${en?'en':'zh-Hans'}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">${html.match(/<title>.*?<\/title>/)[0]}<style>${css} :root{font-family:system-ui,sans-serif}</style></head><body><main>${article}</main><script>(()=>{${code}})()</script></body></html>`
}
