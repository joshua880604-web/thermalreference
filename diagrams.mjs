import {ntcOhms} from './assets/process.mjs'
import {resistance} from './assets/platinum.mjs'
import {emf} from './assets/math.mjs'
// Original, self-contained illustrations. Physical layouts are schematic.
const ink='#1b3448', steel='#526c82', light='#d9e4eb', cool='#13648b', hot='#c4481b', pale='#f6f9fb'
const line=(d,stroke=steel,w=2,extra='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
const dot=(x,y,r=5,color=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const rect=(x,y,w,h,fill,rx=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`
const label=(x,y,value,color=ink,size=18,align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}" font-size="${size}" font-weight="550">${value}</text>`
const dashed='stroke-dasharray="6 6"'
function tips(t){
 const end=(x,j,open,name,sub)=>`<g transform="translate(${x},0)">
 ${rect(-35,53,70,open?82:130,light,open?1:15)}
 ${line(open?'M-35 53V135M35 53V135':'M-35 53V168Q-35 184-19 184H19Q35 184 35 168V53',steel,7)}
 ${line('M-13 41V'+(j-16)+'L0 '+j,hot,5)}${line('M13 41V'+(j-16)+'L0 '+j,cool,5)}
 ${dot(0,j,7,ink)}${label(0,218,name)}${label(0,243,sub,steel,16)}</g>`
 return [264,
 end(90,181,false,t('Grounded','接地式'),t('Bonded tip','焊点接护套'))+
 end(260,147,false,t('Ungrounded','绝缘式'),t('Insulated tip','焊点与护套绝缘'))+
 end(430,182,true,t('Exposed','露端式'),t('Bare weld','焊点外露'))]
}
function loop(t){
 return [242,
 rect(27,46,113,116,light)+rect(349,46,143,116,light)+
 label(84,31,t('Platen','金属热板'))+label(420,31,t('Input','仪表输入'))+
 line('M169 82H82Q69 82 69 94V112Q69 124 82 124H169',steel,7)+
 line('M70 103L98 93H369',hot,4)+line('M70 103L98 113H369',cool,4)+
 dot(70,103,6)+dot(369,93)+dot(369,113)+label(386,99,'+')+label(386,121,'−')+
 label(245,75,t('Signal pair','信号线对'),steel,16)+
 line('M70 103V189H423V113H369',hot,2.5,dashed)+
 dot(70,189,5,hot)+dot(423,189,5,hot)+
 label(253,220,t('Possible return through earth','可能经大地形成的回路'),hot)]
}
function meter(t){
 return [228,
 rect(233,31,80,156,light)+rect(348,52,155,124,ink,13)+
 label(96,33,t('Measuring tip','测量端'))+label(273,23,t('Terminals','输入端子'))+
 line('M56 109L104 72H273',hot,5)+line('M56 109L104 146H273',cool,5)+
 line('M273 72H348M273 146H348',steel,5)+dot(56,109,8)+dot(273,72,6)+dot(273,146,6)+
 label(168,62,'K +',hot)+label(168,171,'K −',cool)+label(273,115,'Cu',steel)+
 label(425,94,t('Raw EMF','原始电压'),light,16)+label(425,132,'3.096 mV','#ffffff',24)+
 label(57,145,'100 °C',hot)+label(273,213,'25 °C',cool)]
}
function cable(t){
 return [241,
 rect(139,56,65,111,light)+rect(346,56,65,111,light)+rect(447,61,56,102,ink)+
 label(75,33,t('Probe','探头'))+label(273,33,t('Extension','延长段'))+label(431,33,t('Input','仪表端'))+
 line('M27 112L59 82H378',hot,5)+line('M27 112L59 142H378',cool,5)+
 line('M378 82H447M378 142H447',steel,5)+dot(27,112,7)+
 [171,378].map(x=>dot(x,82,6)+dot(x,142,6)).join('')+
 label(90,118,'K')+label(273,118,'KX')+label(475,118,'mV','#fff')+
 label(273,71,'+',hot,22)+label(273,162,'−',cool,22)+
 label(171,191,'50 °C')+label(378,191,'25 °C')+
 label(171,219,t('Splice','接线盒'),steel,17)+label(378,219,t('Copper transition','转接铜线'),steel,17)]
}
function range(t){
 const x=v=>34+(v+270)*452/1642
 return [244,
 label(34,34,t('Type K reference function','K 型参考函数'),cool,19,'start')+
 rect(x(-270),50,452,17,cool)+label(34,94,'−270 °C',ink,17,'start')+label(486,94,'1,372 °C',ink,17,'end')+
 label(x(-60),139,'Testo 0602 2693',ink,18,'start')+
 rect(x(-60),153,x(800)-x(-60),17,steel)+
 label(x(-60),198,'−60 °C',ink,17)+label(x(800),198,'800 °C',ink,17,'end')+
 line('M'+x(900)+' 42V209',hot,2,dashed)+dot(x(900),58,6,hot)+
 label(x(900),230,'900 °C',hot,18)]
}
function tank(t){
 return [282,
 rect(89,57,385,179,'#e3f2f9',0)+rect(90,212,383,24,'#dedad1',0)+
 line('M86 21V238H477V21',steel,7)+line('M90 57H473',cool,2)+line('M90 94H473',cool,2,dashed)+
 label(284,83,t('Lowest operating level','最低运行液位'),cool)+
 rect(12,119,59,78,ink)+rect(75,112,29,92,steel)+
 line('M63 134H383A25 25 0 0 1 383 184H63',steel,11)+
 line('M169 134H383A25 25 0 0 1 383 184H169',hot,9)+
 label(273,165,t('Heated section','有效发热段'),hot)+
 label(282,266,t('Sediment','沉积层'),steel)+line('M282 237V222',steel,2)+dot(282,222,3,steel)]
}
function bore(t){
 return [249,
 rect(18,14,222,222,light,10)+dot(129,125,92,steel)+dot(129,125,89,pale)+dot(129,125,74,cool)+
 line('M129 33H268M129 51H268',hot,2)+line('M129 199H268M129 217H268',hot,2)+
 dot(267,42,4,hot)+dot(267,208,4,hot)+label(287,48,t('Gap A','间隙 A'),hot,18,'start')+
 label(287,214,t('Gap B','间隙 B'),hot,18,'start')+
 label(129,120,t('Heater','加热棒'),'#fff',19)+label(129,145,'Ø 9.93 mm','#fff')+
 label(287,99,t('Example bore','示例孔径'),steel,17,'start')+label(287,126,'Ø 10.01 mm',ink,23,'start')+
 label(287,164,'A + B = 0.08 mm',ink,20,'start')]
}

// The three quantitative charts use a common, zero-based bar layout.
function bars(title,rows,unit){
 const max=Math.max(...rows.map(([,v])=>v))
 return [68+rows.length*55,label(26,35,title,ink,20,'start')+
  rows.map(([name,value,formatted,color],i)=>{
   const y=69+i*55
   return label(26,y+6,name,ink,18,'start')+rect(135,y-10,214,20,light,5)+
    rect(135,y-10,214*value/max,20,color,5)+label(493,y+6,formatted+' '+unit,ink,18,'end')
  }).join('')]
}
function compare(t){
 return bars(t('Output at 100 °C','100 °C 时的输出'),[['K',4.096,'4.096',cool],['J',5.269,'5.269',hot],['T',4.279,'4.279',steel]],'mV')
}
function power(t){
 return bars(t('Power at constant resistance','恒定电阻下的功率'),[208,230,240].map(v=>[v+' V',v*v/19.2,(v*v/19.2).toFixed(1),v===240?hot:cool]),'W')
}
function duties(t){
 return bars(t('Two separate duties','两个独立工况'),[[t('Heat-up','升温'),2.213,'2.213',hot],[t('Holding','维持'),1.6,'1.600',cool]],'kW')
}
function colors(t){
 const pair=(x,name,top,bottom,plus,minus)=>
  label(x+112,33,name)+
  rect(x,68,60,72,steel)+
  [top,bottom].map((color,i)=>{
   const y=79+i*50
   return line('M'+(x+54)+' 104 Q'+(x+86)+' '+y+' '+(x+103)+' '+y+'h26',steel,17)+
    line('M'+(x+54)+' 104 Q'+(x+86)+' '+y+' '+(x+103)+' '+y+'h26',color,14)+
    label(x+147,y+6,(i?'− ':'+ ')+(i?minus:plus),ink,17,'start')
  }).join('')
 return [180,pair(12,'ANSI · K','#ffd627','#d2342c',t('Yellow','黄'),t('Red','红'))+
 line('M260 16V161',light)+pair(274,'IEC · K','#099469','#fff',t('Green','绿'),t('White','白'))]
}
function bath(t){
 return [250,
  rect(54,83,412,145,steel,12)+rect(68,99,384,113,light,5)+
  rect(68,153,384,52,'#b5dbe5',4)+line('M70 153H448',cool,2,dashed)+
  label(130,31,t('Reference','参考温度计'))+label(390,31,t('Test probe','受试探头'))+
  [130,390].map((x,i)=>line('M'+x+' 54V182',ink,18)+line('M'+x+' 54V182','#fafcfc',12)+dot(x,178,6,i?hot:cool)).join('')+
  label(260,184,t('Uniform zone','均匀温区'),cool)]
}
function signals(t){
 const box=(x,type,value,method,c)=>rect(x,22,225,147,'#fff',10)+
  label(x+112,54,type,c,20)+label(x+112,103,value,ink,29)+label(x+112,141,method,steel,17)
 return [191,box(23,'Pt100','138.51 Ω',t('Resistance','电阻'),cool)+box(272,t('Type K','K 型'),'4.096 mV',t('Voltage','电压'),hot)]
}
function test(t){
 return [221,label(260,32,t('Type K with terminals at 25 °C','K 型，端子温度 25 °C'))+
  line('M64 105H455',steel,3)+
  [[0,'−1.000',cool],[25,'0.000',steel],[100,'+3.096',hot]].map(([temp,voltage,c])=>{
   const x=64+temp*3.91
   return dot(x,105,8,c)+label(x,80,temp+' °C')+label(x,148,voltage,c,20)
  }).join('')+label(260,196,t('Raw voltage (mV)','原始电压 (mV)'),steel,17)]
}
function length(t){
 return [205,
  line('M14 95H90M14 111H90',steel,4)+rect(60,81,400,44,steel,10)+rect(98,81,336.4,44,hot,1)+
  label(266,110,'84.1 mm','#fff',21)+
  line('M79 80V52H56M447 80V52H466',steel,2)+
  label(56,38,'9.5 mm')+label(458,38,'6.4 mm')+
  line('M60 138V155M460 138V155M60 148H460')+
  label(260,184,t('Body length 100 mm','管身长度 100 mm'))]
}
const diagrams={stageLoad,helixTurn,scaleRing,padFootprint,kilnWatts,wireStretch,beltExposure,inlineHeat,heaterPulse,niCrPower,ceramicPanel,quartzCompare,temperatureWindow,bathFill,toteHeat,metricLimits,cartridgeCores,miniLimits,bathLayers,drumLoads,bundleFace,sideLevel,plugBore,wetEnd,uPath,alloyPair,coldPair,emfSlope,nickelPair,platinumPair,kPath,wrongInput,kilnPlan,ovenClock,moldCircuit,panelSpec,barrelZone,dualPair,probeChoice,ratioCircuit,loopScale,wellDelay,steelScope,wellJoints,probeStack,beadPair,stepTau,clipPaths,pcbPlacement,thermSigns,alloyHeat,strandArea,alloySwap,heatPath,coldBand,tubeBend,finAir,cartridgeBody,sensePoint,dcLoss,oilFilm,areaBars,coefficients,ntcPlot,thermCheck,divider,wellSection,wellFit,wake,pidLoop,windowPlot,response,element,ptcurve,wiring,checkPt,comparison,accuracy,heating,plugs,gauge,typeJ,tips,loop,meter,cable,range,tank,bore,compare,power,duties,colors,bath,signals,test,length}
export function figure(key,t,caption){
 const [height,shapes]=diagrams[key](t)
 return `<figure class="diagram"><svg role="img" aria-labelledby="caption-${key}" viewBox="0 0 520 ${height}" xmlns="http://www.w3.org/2000/svg">${shapes}</svg><figcaption id="caption-${key}">${caption}</figcaption></figure>`
}

/* Shapes shared by the new guide illustrations and their static card artwork. */
const group=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`
const teal='#087367'
const chip=(x,y,w,h)=>rect(x,y,w,h,ink,11)+rect(x+6,y+6,w-12,h-12,'#fff',7)
function element(t){
 const serpentine=Array.from({length:7},(_,i)=>'v'+(i%2?'-82':'82')+'h21').join('')
 return [246,chip(48,23,222,163)+line('M420 65H290V12H79V45'+serpentine+'v-82h19v105h175',teal,5)+
 dot(420,65,7,hot)+dot(420,150,7,cool)+label(372,116,'100 Ω',ink,29)+label(161,221,t('Platinum film','铂薄膜'))+label(375,221,'0 °C',steel)]
}
function plotted(t,scale,unit,series,marks,x0,x1){
 let g=''
 for(const m of marks){
  const y=201-scale*m
  g+=line('M62 '+y+'H482',light,1.4)+label(52,y+6,m,steel,16,'end')
 }
 const x=v=>62+420*(v-x0)/(x1-x0)
 for(let i=0;i<=4;i++){
  const n=x0+(x1-x0)*i/4
  g+=label(x(n)-(i===4?12:0),226,n,steel,16)
 }
 g+=label(502,226,'°C',ink,16)+label(40,26,unit,ink,17)
 series.forEach(([name,col,f],j)=>{
  let path=''
  for(let i=0;i<=80;i++){
   const v=x0+(x1-x0)*i/80
   path+=(i?'L':'M')+x(v)+' '+(201-scale*f(v))
  }
  g+=line(path,col,3.6)+line('M'+(110+180*j)+' 20h25',col,4)+label(145+180*j,26,name,col,17,'start')
 })
 return [246,g]
}
function ptcurve(t){return plotted(t,.38,'Ω',[['Pt100',teal,c=>resistance(c)]],[0,100,200,300,400],-200,800)}
function accuracy(t){
 return plotted(t,61,'± °C',[[t('Class A','A级'),teal,c=>.15+.002*Math.abs(c)],[t('Class B','B级'),hot,c=>.3+.005*Math.abs(c)]],[0,1,2],-100,300)
}
function probe(x,y){
 return rect(x,y,63,40,'#d6e2e9',4)+line('M'+x+' '+(y+21)+'h14l4 -9 8 18 8 -18 8 18 6 -9h15',ink,2.6)
}
function wiring(t){
 return [252,[2,3,4].map((n,i)=>{
  const a=61+14*(n-2), b=128+14*(n-2)
  const pad=11
  const lines=(y,count,col)=>Array.from({length:count},(_,j)=>{
   const yy=y+(j?pad:-pad)*(count-1)
   return line('M51 '+y+'H72V'+yy+'H127',col,3)+dot(127,yy,4,col)
  }).join('')
  return group(7+i*170,0,label(84,28,t(n+' wires',n+' 线'))+
    line('M51 '+a+'V'+b,ink,2.6)+rect(39,a+12,24,43,ink,4)+line('M51 '+(a+19)+'v28','#fff',3)+
    lines(a,n>2?2:1,hot)+lines(b,n>3?2:1,cool)+dot(51,a,4,hot)+dot(51,b,4,cool)+
    label(84,207,['A · B','AA · B','AA · BB'][i],ink,17))
 }).join('')+label(260,240,t('Same letter = same end of the element','相同字母表示接在元件同一端'),steel,16)]
}
function checkPt(t){
 return [242,probe(40,91)+line('M40 112H27V52H218M103 112H133V140H218M133 112V184H218',steel,3)+
 dot(133,112,5)+['A','B','C'].map((a,i)=>dot(218,[52,140,184][i],5,i?hot:cool)+label(238,[58,146,190][i],a)).join('')+
 rect(273,23,219,186,'#e1ebef')+label(383,53,t('Example at 0 °C','0 °C 测量示例'),ink,17)+['A – B     101 Ω','A – C     101 Ω','B – C         1 Ω'].map((a,i)=>label(382,91+43*i,a,i===2?teal:ink,21)).join('')+label(116,220,t('0.5 Ω per lead','每根引线 0.5 Ω'),steel,16)]
}
function comparison(t){
 return [245,label(260,34,t('Two leads add 1 Ω at 0 °C','0 °C 时，两根引线合计增加 1 Ω'))+
 ['Pt100','Pt1000'].map((s,i)=>group(0,62+83*i,label(113,26,s,ink,21,'end')+rect(132,0,257,36,light,4)+rect(132,0,i?25.7:257,36,i?teal:hot,4)+label(452,26,i?'+0.26 °C':'+2.56 °C',ink,19))).join('')+
 label(260,224,t('Apparent temperature error','表观温度误差'),steel,16)]
}
function heating(t){
 return [242,label(260,30,t('Power in a 100 Ω element','100 Ω 元件上的功率'))+
 [0.25,0.5,1].map((x,i)=>group(100+i*160,0,rect(-42,167-110*x*x,84,110*x*x,i===2?hot:teal,2)+label(0,155-110*x*x,''+(x*x/10),ink,18)+label(0,196,x+' mA'))).join('')+
 line('M35 168H485')+label(260,228,t('Power in mW','功率单位 mW'),steel,16)]
}
function plugs(t){
 return [246,[false,true].map((mini,i)=>group(133+254*i,0,
  rect(-8,12,16,41,steel,3)+rect(-12,29,24,21,ink,3)+
  rect(-54,48,108,72,'#f4c650',10)+rect(-49,53,98,62,'#ffdb73',7)+
  label(0,83,'K',ink,24)+label(-26,109,'+')+label(26,109,'−')+
  [-1,1].map(j=>rect(j*26-(j>0?9:6),120,j>0?18:12,56,steel,mini?1:6)+rect(j*26-3,124,4,47,light,2)).join('')+
  label(0,207,mini?t('Miniature','微型'):t('Standard','标准型'))+label(0,231,mini?t('Flat blades','扁插片'):t('Round pins','圆插针'),steel,16)
 )).join('')+line('M260 34V213',light)]
}
function gauge(t){
 return [246,[['20 AWG','0.81 mm',46],['24 AWG','0.51 mm',29]].map(([name,d,r],i)=>group(140+i*240,110,
 label(0,-79,name)+dot(0,0,r,steel)+dot(0,0,r-4,light)+line('M-'+r+' 0H'+r,hot,3)+
 dot(-r,0,4,hot)+dot(r,0,4,hot)+label(0,80,d,ink,22))).join('')+
 label(260,226,t('Bare solid conductor diameter','单股裸导体直径'),steel,17)]
}
function typeJ(t){return plotted(t,4.7,'mV',[['J',hot,c=>emf('J',c)],['K',cool,c=>emf('K',c)]],[0,10,20,30],0,600)}
export function thumbnail(key,t){
 const [h,body]=diagrams[key](t)
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="900" height="450" font-family="Arial,sans-serif"><defs><pattern id="paper" width="16" height="16" patternUnits="userSpaceOnUse"><circle fill="#bcced7" cx="1" cy="1" r=".8"/></pattern></defs><rect width="600" height="300" fill="#edf3f6"/><rect width="600" height="300" fill="url(#paper)"/>${group(40,(300-h)/2,body)}</svg>`
}

// Thermistors, thermowells and control loops
function coefficients(t){
 return [248,[0,1].map(i=>group(24+250*i,0,
 label(110,31,i?t('Switching PTC','开关型 PTC'):'NTC',i?hot:teal,20)+
 line('M20 56V191H208')+label(9,66,'R',steel,16)+label(201,211,'T',steel,16)+
 line(i?'M30 167C120 169 135 175 154 126S165 75 196 61':'M30 61C50 132 89 162 196 172',i?hot:teal,4)
 )).join('')+label(260,238,t('Typical shapes only','仅表示典型趋势'),steel,16)]
}
function ntcPlot(t){
 return plotted(t,4.2,'kΩ',[['10 kΩ · B = 3950 K',teal,c=>ntcOhms(c)/1000]],[0,10,20,30],0,100)
}
function thermCheck(t){
 return [244,[0,25,50].map((c,i)=>group(91+i*169,28,
 chip(-67,3,134,87)+rect(-55,14,110,36,'#dfefea')+
 label(0,39,(ntcOhms(c)/1000).toFixed(3),ink,21)+label(0,76,'kΩ',steel,17)+
 line('M-21 90V132H-12M21 90V132H12',steel,4)+dot(0,132,14,[cool,teal,hot][i])+label(0,191,c+' °C')
 )).join('')]
}
function divider(t){
 return [284,line('M174 32V57M174 101V171M174 215V248M151 248H197M159 256H189M167 264H181',ink,3)+
 rect(158,57,32,44,cool,3)+rect(158,171,32,44,teal,3)+line('M150 220L197 165H209',ink,3)+
 label(174,23,'3.3 V')+label(138,85,'10 kΩ',cool,18,'end')+label(138,200,'NTC',teal,18,'end')+
 line('M174 136H320',ink,3)+dot(174,136,6,hot)+rect(320,98,158,76,'#e0eaf0')+
 label(399,125,t('Output','输出'),steel,17)+label(399,154,'1.650 V',ink,22)+label(221,203,'10 kΩ · 25 °C',teal,17,'start')]
}
function wellSection(t){
 return [260,rect(36,131,448,99,'#d7eaf2')+
 line('M36 125H204M304 125H484',steel,11)+
 rect(203,48,102,79,steel,6)+rect(216,38,76,170,steel,12)+
 rect(231,32,46,164,pale,8)+rect(242,10,24,183,ink,7)+dot(254,180,7,hot)+
 line('M127 29H237M299 70H332M296 177H344',steel)+
 label(121,35,t('Probe','探头'),ink,18,'end')+label(338,76,t('Connection','过程连接'),ink,17,'start')+
 label(351,183,t('Well','套管'),ink,18,'start')+
 line('M59 175H170M157 165L170 175L157 185',cool,3)+label(111,206,t('Flow','流动'),cool)+
 label(260,251,t('Closed process end','接触介质的一端封闭'),steel,17)]
}
function wellFit(t){
 return [250,dot(130,119,99,steel)+dot(130,119,72,pale)+dot(130,119,52,teal)+
 line('M78 119H182','#fff',2)+dot(78,119,4,'#fff')+dot(182,119,4,'#fff')+
 label(130,109,t('Probe','探头'),'#fff',17)+
 line('M173 75L215 33H260',hot,2)+dot(173,75,5,hot)+
 label(270,39,t('Radial gap','单侧间隙'),hot,18,'start')+label(270,70,'0.005 in',ink,21,'start')+
 label(270,130,t('Bore','内孔')+'   0.260 in',steel,18,'start')+label(270,166,t('Probe','探头')+'  0.250 in',teal,18,'start')+
 label(260,241,t('Clearance exaggerated','间隙已放大'),steel,16)]
}
function wake(t){
 const vortices=Array.from({length:5},(_,i)=>group(221+61*i,i%2?164:78,line('M0 0q-9 -8 3 -14q18 0 15 17q-5 24 -30 16q-20 -8 -18 -32',i%2?cool:teal,3))).join('')
 return [246,[70,122,174].map(y=>group(24,y,line('M0 0H47M35 -8L47 0L35 8',cool,3))).join('')+
 dot(135,122,46,steel)+dot(135,122,25,pale)+vortices+label(136,33,t('Shank','杆部'))+
 label(337,229,t('Alternating vortices','交替脱落的旋涡'),steel)]
}
function pidLoop(t){
 return [241,chip(36,55,170,113)+label(121,39,t('Controller','控制器'))+
 label(121,100,'SP   80 °C',teal,21)+label(121,136,'PV   76 °C',ink,21)+
 rect(341,55,145,113,light)+label(413,39,t('Process','被控对象'))+line('M362 133h15l10 -27 18 35 18 -35 12 27h29',hot,5)+
 line('M206 112H338M326 103L338 112L326 121',hot,3)+label(272,93,t('Demand','输出需求'),hot,16)+label(272,143,'35%',hot,19)+
 line('M413 168V201H121V171M112 182L121 171L130 182',cool,3)+label(267,229,t('Measured temperature','实测温度'),cool)]
}
function windowPlot(t){
 return [229,label(260,30,t('35% demand · 10 s period','输出需求 35% · 周期 10 s'))+
 rect(50,60,147,89,teal,0)+rect(197,60,273,89,light,0)+label(124,111,t('On','接通')+' 3.5 s','#fff')+
 label(333,111,t('Off','断开')+' 6.5 s')+line('M50 161H470M50 156V168M197 156V168M470 156V168')+
 label(50,192,'0 s')+label(197,192,'3.5 s')+label(470,192,'10 s')]
}
function response(t){
 return [248,rect(48,85,439,10,'#d8ede6',0)+line('M48 33V200H487')+line('M48 90H487',teal,2,dashed)+
 line('M48 190H105C153 190 156 60 232 60S304 112 351 100S413 90 482 90',hot,4)+dot(232,60,5,hot)+label(92,171,'60 °C',ink,16)+
 label(232,36,'86 °C',hot)+label(399,61,t('Target 80 °C','目标 80 °C'),teal,17)+label(266,229,t('Time','时间'),steel)+
 label(70,36,'°C',steel,16)]
}

// Resistance heating. Each comparison uses a common scale within its own panel.
function alloyHeat(t){
 return bars(t('10 Ω at 20 °C · Estimate at 800 °C','20 °C 时为 10 Ω · 升至 800 °C 的估算值'),[
  ['NiCr 80',10.4,'10.40',teal],['NiCr 60',11,'11.00',hot]],'Ω')
}
function strandArea(t){
 return [248,label(260,29,t('Bare wire cross sections','裸丝横截面'),ink,20)+
  [1,2].map((k,i)=>group(134+252*i,112,dot(0,0,k*32,i?teal:cool)+line('M-'+32*k+' 0H'+32*k,'#fff',2)+
   label(0,-8,i?'2d':'d','#fff')+label(0,96,i?'1.00 mm':'0.50 mm')+
   label(0,122,i?'1.388 Ω/m':'5.551 Ω/m',steel,17))).join('')]
}
function alloySwap(t){
 return bars(t('0.50 mm wire · 20 °C','0.50 mm 圆丝 · 20 °C'),[
  ['NiCr 80',5.551,'5.551',cool],['A-1',7.385,'7.385',hot]],'Ω/m')
}
function heatPath(t){
 return [215,label(260,35,'1 kW × 600 s = 600 kJ',ink,22)+
  rect(30,61,322,48,teal,0)+rect(352,61,92,48,cool,0)+rect(444,61,46,48,hot,0)+
  [[t('Work','工件'),420,teal],[t('Fixture','夹具'),120,cool],[t('Balance','余量'),60,hot]].map(([name,val,c],i)=>
  group(96+i*164,150,dot(-54,-6,6,c)+label(5,0,name)+label(0,33,val+' kJ',c,20))).join('')]
}
function coldBand(t){
 return [204,label(260,30,t('Cold resistance · 20 Ω −5% / +10%','冷态电阻 · 20 Ω −5% / +10%'))+
  rect(40,99,440,18,light)+rect(128,99,264,18,teal,1)+line('M339.2 83V122',hot,3)+dot(339.2,108,6,hot)+
  label(339.2,72,'21.4 Ω',hot,20)+Array.from({length:6},(_,i)=>group(40+88*i,122,line('M0 0V9')+label(0,37,(18+i)+' Ω',steel,16))).join('')]
}
function tubeBend(t){
 const u='M135 208V104A75 75 0 0 1 285 104V208'
 return [260,line(u,steel,30)+line(u,light,2,dashed)+line('M135 131V166M285 131V166M135 149H285')+
 label(210,138,'40 mm',ink,17)+line('M210 104L263 51H332',hot,2)+dot(210,104,4,hot)+
 label(343,57,'Rc = 20 mm',hot,18,'start')+line('M270 104H335',teal,2)+label(343,110,'Ri = 16 mm',teal,18,'start')+
 line('M120 223V239M300 223V239M120 231H300')+label(316,237,t('48 mm outside','外宽 48 mm'),ink,17,'start')]
}
function flowArrow(x,y,c){
 return group(x,y,line('M0 0H60M48 -9L60 0L48 9',c,3))
}
function finAir(t){
 return [243,label(260,30,t('500 SCFM · Ambient air','500 SCFM · 环境空气'))+
  rect(24,53,472,135,'#e5f0f5')+[84,121,158].map(y=>flowArrow(60,y,cool)+flowArrow(400,y,hot)).join('')+
  [213,303].map(x=>group(x,44,rect(-11,0,22,153,steel)+Array.from({length:9},(_,i)=>rect(-34,9+16*i,68,7,hot,2)).join(''))).join('')+
  label(90,221,'70 °F',cool,20)+label(260,221,'+40 °F')+label(430,221,'110 °F',hot,20)]
}
function cartridgeBody(t){
 return [225,rect(100,36,381,136,light)+rect(100,69,361,70,steel)+rect(134,82,303,44,hot)+
  line('M34 92H100M34 116H100',ink,6)+label(286,111,'84.1 mm','#fff',20)+
  line('M100 158V194M461 158V194M100 184H461')+label(280,213,t('Body 100 mm','管身 100 mm'))+
  label(286,61,t('Heated section','发热段'),ink,16)]
}
function sensePoint(t){
 return [243,rect(41,52,434,119,light)+rect(41,79,390,66,steel)+rect(41,90,379,44,'#fff',4)+
  line('M216 112V181H148M377 112V212H281M425 112V28H359',ink)+dot(216,112,7,hot)+dot(377,112,7,teal)+dot(425,112,7,cool)+
  label(345,34,t('TK1 · Disc','TK1 · 端面'),cool,18,'end')+label(137,187,t('TK3 · Core','TK3 · 芯部'),hot,18,'end')+
  label(270,218,t('TK2 · Behind disc','TK2 · 端面后方'),teal,18,'end')]
}
function dcLoss(t){
 return [210,label(260,34,t('Heater output · Rated 120 W','元件实际功率 · 额定 120 W'),ink,20)+
  [88.16,110.59].map((p,i)=>group(28,84+65*i,label(0,6,i?'24 V':'12 V',ink,19,'start')+
   rect(67,-12,272,24,light)+rect(67,-12,272*p/120,24,i?teal:hot)+label(462,7,p+' W',ink,19,'end'))).join('')]
}
function oilFilm(t){
 return [228,rect(30,53,452,118,'#f7e9c9')+rect(30,53,96,118,steel,0)+rect(126,53,72,118,'#ffc583',0)+
  [81,113,145].map(y=>flowArrow(99,y,hot)+flowArrow(216,y,hot)).join('')+
  label(78,37,t('Sheath','护套'))+label(162,37,t('Film','油膜'))+label(358,37,t('Bulk oil','主体油液'))+
  line('M394 69Q305 69 320 120Q330 161 421 142L406 135M421 142L411 156',teal,3)+
  label(260,208,t('Heat moves from metal to fluid','热量从金属传向流体'),steel)]
}
function areaBars(t){
 return bars(t('Active area for 3,000 W','3,000 W 对应的发热面积'),[
  ['60 W/in²',50,'50',hot],['30 W/in²',100,'100',cool],['15 W/in²',200,'200',teal]],'in²')
}

// Thermistor assemblies, mounting and step response
function probeStack(t){
 return [226,rect(29,68,271,90,steel,36)+rect(39,78,254,70,light,27)+rect(240,68,58,90,steel,0)+
  rect(220,78,73,70,light,0)+rect(279,83,69,60,ink)+rect(327,93,154,40,steel)+
  line('M85 105H459',hot,5)+line('M85 121H459',cool,5)+rect(64,94,49,38,ink)+rect(74,101,29,24,hot,3)+
  line('M89 89V47M190 96V47M403 88V47')+
  label(89,36,t('NTC chip','NTC 芯片'))+label(190,36,t('Resin','树脂'))+label(403,36,t('Cable','线缆'))+
  line('M146 159V185M310 145V185')+label(146,208,t('Metal shell','金属外壳'))+label(310,208,t('Strain relief','护线套'))]
}
function beadPair(t){
 return [225,[false,true].map(epoxy=>group(epoxy?385:135,0,
  label(0,33,epoxy?t('Epoxy coating','环氧涂层'):t('Glass envelope','玻璃封装'),ink,20)+
  rect(-80,56,160,118,epoxy?'#f8dfc7':'#c4e6ef',epoxy?32:57)+
  rect(-68,66,131,96,epoxy?'#f0b480':'#eaf8fb',epoxy?26:44)+
  line('M-111 115H111',steel,epoxy?7:2.4)+rect(-35,93,70,44,steel,5)+rect(-24,93,48,44,ink,1)+
  label(0,207,epoxy?t('Tinned copper','镀锡铜线'):t('Platinum alloy','铂合金线'),steel)
 )).join('')+line('M260 43V197',light,2)]
}
function stepTau(t){
 const y=s=>40+157*Math.exp(-s/2)
 const x=s=>65+s*52
 const curve=Array.from({length:81},(_,i)=>[x(i/10),y(i/10)].join(' ')).join('L')
 return [254,line('M65 40H481M65 197H481M65 40V197')+
  label(34,46,'60')+label(34,203,'20')+label(34,23,'°C',steel,16)+
  line('M'+curve,cool,4)+[2,2*Math.log(10)].map((time,i)=>{
   const cx=x(time),cy=y(time)
   return line(`M${cx} ${cy}V197`,hot,2,dashed)+dot(cx,cy,6,hot)+
    label(cx+13,cy+19,i?'90%':'63.2%',hot,18,'start')+label(cx,224,i?'4.61 s':'2 s')
  }).join('')+label(474,224,'8 s')+label(65,224,'0')+label(128,29,t('Step input','阶跃输入'),steel,16)]
}
function clipPaths(t){
 return [256,dot(154,145,90,steel)+dot(154,145,74,'#f9dcc4')+
  line('M62 202A108 108 0 1 1 246 202',cool,10)+rect(116,23,76,34,ink)+rect(131,40,46,16,hot,3)+
  line('M154 117V63M147 71L154 63L161 71',hot,3)+label(154,147,t('Fluid','流体'))+label(154,171,'63 °C',hot)+
  line('M194 39H318',ink,2)+label(330,45,t('Tip 56 °C','感温端 56 °C'),ink,18,'start')+
  line('M227 113H318',steel,2)+label(330,119,t('Wall 60 °C','管壁 60 °C'),ink,18,'start')+
  line('M193 54L298 82M290 73L298 82L287 86',hot,3)+
  label(330,87,t('Air 20 °C','空气 20 °C'),cool,18,'start')+
  line('M252 180H318',cool,2)+label(330,186,t('Spring clip','弹簧夹'),cool,18,'start')]
}
function pcbPlacement(t){
 const part=x=>group(x,103,rect(-31,-23,62,46,'#d6ebe5',3)+rect(-21,-15,42,30,steel,4)+rect(-11,-15,22,30,ink,2))
 return [222,rect(25,44,470,121,'#d6ebe5',12)+rect(157,91,61,24,'#efc395',2)+rect(198,68,106,70,'#efc395',2)+rect(376,68,92,70,'#efc395',2)+
  rect(50,59,107,88,ink)+[77,103,129].map(y=>line('M157 '+y+'h33',steel,10)).join('')+
  label(103,110,'MOSFET','#fff',16)+part(248)+part(420)+
  label(248,32,'A',hot,21)+label(420,32,'B',teal,21)+
  line('M248 38V81M420 38V81',steel,1.6,dashed)+
  label(183,198,t('Connected copper','与端子相连的铜箔'),ink)+label(365,198,t('Gap','铜箔间隙'),ink)+line('M340 111V173L358 181',steel)]
}
function thermSigns(t){
 return [226,[-1,1].map(sign=>group(sign<0?134:386,0,
  label(0,32,sign<0?'NTC':'PTC',ink,22)+line('M-99 114H-48M48 114H99M-48 94H48V134H-48Z',ink,3)+
  line('M-71 155H-46L46 73H70',cool,3)+label(-48,82,sign<0?'−t':'+t',cool,22)+
  label(0,195,sign<0?t('Warmer → lower R','升温 → 阻值下降'):t('Warmer → higher R','升温 → 阻值上升'),sign<0?teal:hot,18)
 )).join('')+line('M260 41V182',light)]
}

// RTD signal paths and thermowell drawings
function dualPair(t){
 const element=(x,y,tag)=>group(x,y,line('M-73 0H-38M38 0H73',steel,3)+rect(-38,-17,76,34,pale,4)+line('M-38 -17H38V17H-38Z',ink,2.5)+label(0,6,tag,ink,16)+dot(-73,0)+dot(73,0))
 return [234,label(131,33,t('One element','单支元件'),ink,20)+label(389,33,t('Two elements','双支元件'),ink,20)+line('M260 25V214',light,2)+
 element(131,115,'Pt100')+line('M58 115V73H28M204 115V73H234',hot,3)+line('M58 115V157H28M204 115V157H234',cool,3)+label(36,121,'A')+label(225,121,'B')+
 element(389,73,'Pt100')+element(389,157,'Pt100')+
 line('M316 73H287M462 73H491',hot,3)+line('M316 157H287M462 157H491',cool,3)+
 label(131,208,t('1 × 4-wire','1 × 四线制'),cool)+label(389,208,t('2 × 2-wire','2 × 二线制'),cool)]
}
function probeChoice(t){
 return bars(t('Insert t90 in water','测量芯在水中的 t90'),[['Ø 3 mm',6.6,'6.6',cool],['Ø 6 mm',8.6,'8.6',teal]],'s')
}
function ratioCircuit(t){
 return [270,
  line('M145 23V52M145 103V157M145 206V244',ink,3)+
  line('M137 34L145 45L153 34',hot,3)+label(117,36,'I',hot,20)+
  rect(129,52,32,51,cool,3)+rect(129,157,32,49,teal,3)+label(80,84,'RTD',cool,19)+label(80,188,'Rref',teal,19)+
  rect(322,25,159,206,light,14)+rect(332,35,139,186,pale,9)+label(404,134,'ADC',ink,23)+
  [48,109,150,213].map((y,i)=>dot(145,y,4)+line(`M145 ${y}H340`,i<2?cool:teal,2.5)+label(358,y+5,i%2?'−':'+',ink,19)).join('')+
  label(237,84,'Vrtd',cool)+label(237,188,'Vref',teal)+line('M126 244H164M132 251H158M139 258H151',ink,2)]
}
function loopScale(t){
 const scales=[['mA',4,8,12,16,20],['°C','−50',0,50,100,150]]
 return [238,rect(245,22,70,152,'#fae9d9',8)+scales.map(([unit,...xs],i)=>{
  const y=i?120:52
  return label(32,y+6,unit,steel,18)+line(`M80 ${y}H480`,steel,2)+xs.map((v,j)=>{
   const x=80+100*j
   return dot(x,y,j===2?7:4,j===2?hot:cool)+label(x,y+30,v,j===2?hot:ink,18)
  }).join('')
 }).join('')+label(260,207,'12 mA   ↔   50 °C   →   119.40 Ω',ink,21)]
}
function wellDelay(t){
 return bars(t('Time to 90% in water','水中达到 90% 的时间'),[[t('Insert','测量芯'),8.6,'8.6',cool],['TW10',80,'80',teal],['TW25-B',68,'68',teal],['TW55-6',114,'114',teal]],'s')
}
function steelScope(t){
 return [243,rect(20,74,480,114,'#d9eef5',10)+rect(89,93,372,76,steel,31)+
 rect(69,93,79,76,steel,0)+rect(98,64,33,134,ink,4)+rect(22,111,414,40,pale,16)+
 rect(10,119,423,24,'#e9ae78',12)+rect(390,123,32,16,hot,4)+
 line('M114 60V41H45M214 117V41H272M390 89V41H450')+
 label(90,29,t('Connection','过程接口'))+label(246,29,t('Insert sheath','测量芯护套'))+label(409,29,t('Well','保护套管'))+
 label(310,222,t('Process fluid','工艺介质'),cool)+line('M310 207V181',cool)]
}
function wellJoints(t){
 return [247,[0,1].map(i=>group(i?387:133,0,
 label(0,32,i?t('Flanged','法兰式'):t('Threaded','螺纹式'),ink,20)+
 rect(-28,56,56,80,steel,3)+rect(-22,98,44,125,steel,13)+
 (i?rect(-96,100,192,23,cool,3)+rect(-76,100,16,23,pale,0)+rect(60,100,16,23,pale,0):
 rect(-45,87,90,17,ink,2)+[0,1,2,3,4].map(j=>line(`M-34 ${111+8*j}h68`,cool,5)).join(''))+
 rect(-9,51,18,159,pale,3)+line('M-106 155H-44M44 155H106',steel,2,dashed)
 )).join('')+line('M260 32V212',light,2)]
}

// Controller inputs, elapsed time and sensing positions.
function kilnPlan(t){
 const band=(y,name,words,color)=>group(0,y,
  rect(14,0,492,100,'#e8f1f6',10)+label(32,28,name,color,21,'start')+
  words.map((s,i)=>rect(26+158*i,41,150,45,'white')+label(101+158*i,70,s,ink,17)).join(''))
 return [248,band(16,'ConeFire',[t('Preheat','预热'),t('Cone + speed','锥号与速度'),t('Peak hold','峰值保温')],cool)+
 band(131,'Ramp / Hold',[t('Rate','速率'),t('Target','目标温度'),t('Hold','保温')],teal)]
}
function ovenClock(t){
 const marks=[[t('Setpoint','设定值'),80,cool],[t('Chamber','箱温'),85,teal],[t('Last probe','最后测点'),97,hot]]
 return [240,label(310,28,t('Elapsed minutes','经过时间（分钟）'),steel,18)+
 marks.map(([name,n,c],i)=>{
  const x=157+(n-80)*6.4
  return group(0,68+65*i,label(15,6,name,ink,18,'start')+line('M134 0H496',light,2)+
  rect(x,-17,192,34,c,5)+label(x+96,6,'30 min','white',17)+label(x-8,6,n,ink,17,'end')+label(x+200,6,n+30,ink,17,'start'))
 }).join('')]
}
function moldCircuit(t){
 return [236,rect(16,45,105,143,ink,10)+rect(396,45,108,143,steel,10)+
 label(68,122,t('TCU','模温机'),'white',21)+label(448,122,t('Mold','模具'),'white',21)+
 line('M121 75H396M243 64L260 75L243 86',cool,6)+line('M396 160H121M270 149L253 160L270 171',hot,6)+
 label(258,48,t('Supply','进模')+' 40 °C',cool,20)+label(258,125,'12 L/min',ink,21)+label(258,201,t('Return','出模')+' 43 °C',hot,20)]
}
function panelSpec(t){
 return [225,rect(154,42,202,142,ink,12)+rect(168,55,174,116,'#10212d',5)+
 label(190,99,'PV','#ffae74',19)+label(279,100,'198.4','#ffae74',33)+
 label(190,148,'SP','#77dec3',19)+label(279,149,'200.0','#77dec3',33)+
 label(77,83,'Pt100',cool,20)+label(438,83,t('SSR drive','SSR 驱动'),teal,19)+
 line('M23 113H141M129 104L141 113L129 122',cool,4)+line('M368 113H492M480 104L492 113L480 122',teal,4)+
 label(77,154,t('Input','输入'))+label(436,154,t('Output','输出'))]
}
function barrelZone(t){
 return [245,rect(22,94,476,125,light,2)+rect(22,166,476,53,'#f7dcc1',2)+
 rect(45,65,228,29,hot,3)+rect(318,65,157,29,hot,3)+
 line('M120 47V79',ink,5)+line('M295 47V141',ink,9)+dot(120,79,6,'white')+dot(295,141,6,cool)+
 label(120,33,t('A · Band','A · 加热圈'),hot,20)+label(329,33,t('B · Barrel probe','B · 料筒探头'),cool,20)+
 label(134,135,t('Barrel metal','料筒金属'),steel,19)+label(260,200,t('Melt','熔体'),ink,19)]
}

// Reference curves and field wiring. Labels identify the legs independently of color.
function coldPair(t){
 return [232,rect(18,22,150,180,'#daeff9',12)+rect(344,22,158,180,light,12)+
 label(93,54,t('Cold tip','低温端'),cool,20)+label(423,54,t('Terminals','端子排'),ink,20)+
 line('M88 108L124 84H388',hot,4)+line('M88 108L124 132H388',cool,4)+
 dot(88,108,7)+dot(388,84,6)+dot(388,132,6)+label(424,91,'+',hot,23)+label(424,139,'−',cool,23)+
 label(252,71,'Cu',hot)+label(252,157,'Cu–Ni',cool)+
 label(93,179,'−20 °C',cool,21)+label(423,179,'25 °C',ink,21)+label(256,213,'−1.749 mV',teal,23)]
}
function emfSlope(t){
 return bars(t('Average slope, 0 to 100 °C','0 至 100 °C 平均斜率'),['E','J','T','K'].map((k,i)=>{
  const v=10*emf(k,100)
  return [k,v,v.toFixed(2),[hot,teal,steel,cool][i]]
 }),'µV/°C')
}
function nickelPair(t){
 return bars(t('Signal at 800 °C, reference 0 °C','测量端 800 °C，参考端 0 °C'),['N','K'].map((k,i)=>[k,emf(k,800),emf(k,800).toFixed(3),i?cool:teal]),'mV')
}
function platinumPair(t){
 return bars(t('R minus S, reference 0 °C','R 型减 S 型，参考端 0 °C'),[100,800,1200,1600].map((v,i)=>{
  const diff=(emf('R',v)-emf('S',v))*1000
  return [v+' °C',diff,diff.toFixed(1),[steel,cool,teal,hot][i]]
 }),'µV')
}
function kPath(t){
 return [237,rect(147,65,88,118,light,8)+rect(408,56,98,136,ink,9)+
 label(78,38,t('Type K','K 型'))+label(191,38,t('Plug','插接件'))+label(322,38,t('KX cable','KX 延长线'))+label(457,38,t('Input','仪表'))+
 line('M31 125L67 94H424',hot,4)+line('M31 125L67 155H424',cool,4)+dot(31,125,7)+
 [94,155].map((y,i)=>rect(168,y-6,45,12,i?cool:hot,2)+dot(424,y,5,'white')+
 label(464,y+6,i?'TC−':'TC+','white',18)+label(191,y+(i?24:-12),i?'−':'+',ink,18)).join('')+
 label(95,82,'K+',hot,17)+label(96,177,'K−',cool,17)+label(314,82,'KX+',hot,17)+label(314,177,'KX−',cool,17)+
 label(457,222,t('CJC','冷端补偿'),steel,17)]
}
function wrongInput(t){
 return [253,label(145,32,t('Tip and K input','测量端与 K 型输入'),cool,19)+label(375,32,t('J input','J 型输入'),hot,19)+
 [[25,25],[100,83.46],[300,230.74]].map(([v,j],i)=>group(0,49+66*i,
 rect(57,0,176,52,'#dceef5')+rect(287,0,176,52,'#fbe7d8')+
 label(145,33,v.toFixed(2)+' °C',cool,21)+label(375,33,j.toFixed(2)+' °C',hot,21)+
 label(260,34,i?'≠':'=',ink,22))).join('')]
}

function bundleFace(t){
 return [256,dot(130,128,113,steel)+dot(130,128,105,light)+dot(130,128,85,'white')+
 Array.from({length:8},(_,i)=>dot(130+95*Math.cos(i*Math.PI/4),128+95*Math.sin(i*Math.PI/4),6,ink)).join('')+
 [0,1,2,3,4,5].map(i=>{
  const x=74+(i%3)*56,y=77+Math.floor(i/3)*74
  return line('M'+x+' '+y+'v28',hot,5)+dot(x,y,10,ink)+dot(x,y+28,10,ink)
 }).join('')+
 label(381,61,t('6 U elements','6 支 U 形管'),ink,22)+label(381,100,t('12 tube ends','12 个管端'),steel,18)+
 line('M292 126H470',light,3)+label(381,167,'12 kW ÷ 6',cool,23)+label(381,207,t('2 kW each','每支 2 kW'),hot,23)]
}
function sideLevel(t){
 return [251,rect(43,70,431,142,'#dcf1fa',0)+rect(43,192,431,26,'#c4b398',0)+
 line('M43 41V219H474V41',steel,6)+line('M43 70H474',cool,2,dashed)+
 line('M22 24H84V126',steel,15)+line('M84 126V157Q84 168 95 168H245',hot,15)+
 label(347,56,t('Low level · 240 mm','最低液位 · 240 mm'),cool,17)+
 line('M197 70V118M187 118H207M187 70H207',cool,2)+label(250,100,'90 mm',cool)+
 line('M251 175V192M244 175H258M244 192H258',ink,2)+label(301,185,'35 mm')+
 label(365,136,t('Heated zone','发热段'),hot)+line('M304 132H115L92 140',hot,2)+
 label(263,241,t('Sediment · 40 mm','沉积层 · 40 mm'),steel,17)]
}
function plugBore(t){
 return [246,[0,1].map(i=>group(135+250*i,0,
 label(0,30,i?'2 in NPT':'1 in NPT',ink,20)+dot(0,121,73,steel)+dot(0,121,i?60:30,'white')+
 line(i?'M-60 121H60':'M-30 121H30',hot,3)+dot(i?-60:-30,121,4,hot)+dot(i?60:30,121,4,hot)+
 label(0,224,t('Min. bore ','最小通孔 ')+(i?'2¼ in':'1⅛ in'),cool,18))).join('')]
}
function wetEnd(t){
 return [228,rect(213,63,284,125,'#dbf0f8',0)+rect(189,36,24,168,steel,1)+
 line('M22 111H119',hot,5)+line('M22 132H119',cool,5)+rect(108,95,360,53,ink,14)+
 rect(222,103,237,37,'#f4c8ae',9)+rect(108,95,23,53,teal,5)+rect(152,81,37,81,'#ad7727',4)+
 label(99,45,t('Lead seal','引线封口'),teal,18)+line('M96 54L119 91',teal)+
 label(342,47,t('Liquid','液体'),cool)+label(341,128,t('Active sheath','发热护套'),ink,19)+
 line('M169 165L122 190',ink)+label(102,210,t('Fitting','穿壁接头'))+
 label(354,211,t('Tank wall','槽壁'),steel)+line('M296 206L217 184',steel)]
}
function uPath(t){
 return [247,line('M42 78H382A52 52 0 0 1 382 182H42',light,22)+
 line('M85 78H382A52 52 0 0 1 382 182H85',hot,7)+
 line('M42 78H85M42 182H85',cool,7)+line('M382 43V198',steel,1.5,dashed)+
 line('M42 57V39M382 57V39M42 47H382',steel)+label(212,29,t('Straight · 400 mm','直段 · 400 mm'))+
 dot(382,130,4)+line('M382 130L418 94',ink)+label(323,137,'R 30 mm')+
 label(139,137,t('Heated path','发热路径'),hot)+line('M42 201V214H85V201',cool,2)+
 label(103,237,t('Cold · 50 mm','冷段 · 50 mm'),cool,17)+label(359,232,t('Tube Ø 10 mm','管径 10 mm'),steel,17)]
}
function alloyPair(t){
 return [244,['K','E'].map((k,i)=>group(8+255*i,0,
 label(122,31,t('Type ','')+k+t('',' 型'),ink,20)+rect(6,48,232,124,light,11)+
 line('M29 110L63 87H207',hot,4)+line('M29 110L63 133H207',cool,4)+dot(29,110,6)+
 label(129,78,'Ni–Cr  +',hot,18)+label(129,158,i?'Cu–Ni  −':'Ni–Al  −',cool,18)+
 label(122,211,emf(k,100).toFixed(3)+' mV',ink,23))).join('')]
}

function cartridgeCores(t){
 return [254,[0,1].map(i=>group(133+i*254,0,
  label(0,27,i?t('Wound core','芯体外绕式'):t('Coils in holes','孔内穿丝式'),ink,19)+
  dot(0,131,88,steel)+dot(0,131,78,'#f1e8ce')+dot(0,131,i?55:67,'#d9c9a3')+
  Array.from({length:i?24:6},(_,n)=>{
   const a=n*2*Math.PI/(i?24:6),r=i?65:41,x=r*Math.cos(a),y=131+r*Math.sin(a)
   return (i?'':dot(x,y,16,'#fff'))+dot(x,y,i?6:9,hot)
  }).join('')+label(0,137,i?'MgO':t('Core','芯体'),ink,15)+
  label(0,244,i?t('Compacted MgO','压实氧化镁'):t('Ceramic insulator','陶瓷绝缘件'),steel,17))).join('')]
}
function miniLimits(t){
 return [239,label(23,30,t('Bore − sheath','孔径 − 棒径'),ink,18,'start')+
  label(496,30,t('Clearance','直径间隙'),ink,18,'end')+
  [[3.175,3.1496],[3.2,3.048]].map(([b,h],i)=>{
   const gap=b-h
   return group(0,61+i*91,label(23,12,b.toFixed(4)+' − '+h.toFixed(4),steel,18,'start')+
    label(496,12,gap.toFixed(4)+' mm',i?cool:teal,20,'end')+
    rect(23,28,474,21,light,5)+rect(23,28,474*gap/0.16,21,i?cool:teal,5))
  }).join('')]
}
function bathLayers(t){
 return [248,rect(18,82,484,124,'#d8ecf7',0)+line('M18 82H502',cool,2,dashed)+
  label(131,29,t('PTFE coil','PTFE 盘管'),ink,19)+label(374,29,t('Quartz + guard','石英管与防护罩'),ink,19)+
  rect(103,44,58,23,ink,4)+line('M117 64V96H74Q54 96 54 111T74 126H177Q197 126 197 141T177 156H74Q54 156 54 171T74 186H201Q222 186 222 166V83Q222 61 201 61H147',teal,9)+
  rect(340,44,69,23,ink,4)+rect(354,67,41,117,steel,15)+rect(360,67,29,110,'white',12)+
  line('M322 78V192H427V78',teal,7)+[95,120,145,170].map(y=>line('M322 '+y+'h105',teal,5)).join('')+
  label(131,233,t('Heated surface','发热表面'),teal,17)+label(374,233,t('Open PTFE guard','开孔式 PTFE 护罩'),teal,17)]
}
function drumLoads(t){
 return [255,[40,55].map((v,i)=>group(135+250*i,0,
  label(0,29,v+' US gal',ink,21)+rect(-78,47,156,143,steel,12)+rect(-73,52,146,133,'white',8)+
  rect(-73,185-120*v/55,146,120*v/55,'#a9dbe8',5)+
  [78,156].map(y=>rect(-83,y,166,6,steel,3)).join('')+
  label(0,135,(v*3.785411784).toFixed(1)+' L',ink,19)+
  label(0,228,(v*3.785411784*4.18*20/105).toFixed(1)+' min',cool,22))).join('')]
}

function temperatureWindow(t){
 // 160 pixels per degree. The red interval starts at the upper boundary.
 const x=temp=>60+160*(temp-59)
 return [217,label(260,31,t('Outlet temperature · °C','出口温度 · °C'),ink,21)+
  rect(60,75,320,86,'#d5ede9',1)+
  [59,60,61].map(n=>line('M'+x(n)+' 68v100',n===60?steel:teal,2,dashed)+label(x(n),193,n,ink,18)).join('')+
  line('M124 118H380',teal,10)+line('M380 118H428',hot,10)+
  [59.4,61.3].map((n,i)=>dot(x(n),118,9,i?hot:teal)+label(x(n),65,n,i?hot:teal,19)).join('')]
}
function bathFill(t){
 return [238,[40,20].map((gap,i)=>group(135+i*250,0,
  label(0,29,i?t('Loaded','放入后'):t('Before loading','放入前'),ink,20)+
  rect(-90,53+gap*1.4,180,139-gap*1.4,'#a9dbe8',0)+
  line('M-91 53V193H91V53',steel,5)+
  line('M-91 53H91',steel,1.5,dashed)+line('M-89 '+(53+gap*1.4)+'h178',cool,2)+
  line('M-64 53v'+gap*1.4+'m-6 0h12M-70 53h12',ink,2)+
  label(8,59+gap*.7,gap+' mm',ink,17)+
  (i?rect(-48,120,96,56,ink,4)+label(0,154,'1.2 L','#fff',18):'')+
  label(0,224,i?t('Rise 20 mm','上升 20 mm'):t('300 × 200 mm','300 × 200 mm'),cool,17))).join('')]
}
function toteHeat(t){
 return [249,[0,1].map(i=>group(134+252*i,0,
  label(0,28,i?t('External wrap','外部包覆'):t('Immersion','桶内浸入'),ink,20)+
  rect(-86,58,172,143,steel,14)+rect(-81,63,162,133,'white',10)+rect(-75,94,150,96,'#b7deed',5)+
  rect(-89,202,178,9,ink,2)+rect(-24,47,48,12,ink,3)+
  (i?line('M-92 86V191M92 86V191',hot,11)+[104,129,154,179].map(y=>line('M-74 '+y+'h148',steel,1,dashed)).join(''):
   line('M0 57V157Q0 171 14 171H54',steel,9)+line('M8 170H54',hot,9)+rect(-15,37,30,14,teal,2))+
  label(0,237,i?t('Through the wall','通过桶壁传热'):t('Direct contact','直接接触物料'),teal,17))).join('')]
}
function metricLimits(t){
 return [222,label(260,33,t('Nominal 8 mm series','标称 8 mm 系列'),ink,21)+
  rect(60,75,400,19,teal,4)+[60,460].map((x,i)=>line('M'+x+' 66V105',ink,2)+label(x,130,i?'7.97':'7.87',ink,19)).join('')+
  line('M330 58V151',hot,3)+dot(330,84,7,hot)+label(330,176,'5/16 in = 7.9375 mm',hot,18)+
  label(330,204,t('Nominal size only','仅表示标称值'),steel,16)]
}

function heaterPulse(t){
 return [242,label(260,30,t('One 10 s cycle','一个 10 秒周期'),ink,20)+
  rect(80,64,140,120,'#ffe6d8',0)+line('M80 55V184H480',steel,2)+
  line('M80 64H220V184H480',hot,5)+
  line('M80 142H480',teal,3,dashed)+label(345,127,t('840 W average','平均 840 W'),teal,18)+
  label(69,69,'2.4 kW',ink,16,'end')+label(69,189,'0',ink,16,'end')+
  label(150,107,t('On','接通'),hot,18)+label(350,87,t('Off','断开'),steel,18)+
  [0,3.5,10].map(n=>label(80+40*n,216,n+' s',ink,18)).join('')]
}
function niCrPower(t){
 return [248,label(25,30,t('Wire at 24 V','恒压 24 V'),ink,19,'start')+
  label(494,30,t('Input power','输入功率'),ink,19,'end')+
  [[t('Both at 20 °C','两种材料 · 20 °C'),1],['Nikrothal 80 · 800 °C',1.04],['Nikrothal 60 · 800 °C',1.10]].map(([name,f],i)=>{
   const p=24**2/(10*f),color=[steel,teal,cool][i]
   return group(25,63+i*63,label(0,0,name,ink,17,'start')+label(469,0,p.toFixed(2)+' W',color,18,'end')+
    rect(0,11,470,17,light,4)+rect(0,11,470*p/60,17,color,4))
  }).join('')]
}
function ceramicPanel(t){
 return [234,label(260,29,t('Panel footprint · 520 × 140 mm','面板占地 · 520 × 140 mm'),ink,19)+
  rect(26,52,468,126,'#e4f3fa',0)+line('M26 52H494V178H26Z',cool,3)+
  Array.from({length:4},(_,i)=>group(143+i%2*234,83.5+Math.floor(i/2)*63,
   rect(-110.25,-27,220.5,54,'#f9c492',5)+
   line('M-96 -18H96M-96 18H96',hot,2)+label(0,6,'650 W',ink,17))).join('')+
  label(260,213,'2.6 kW / 0.0728 m² = 35.71 kW/m²',teal,19)]
}
function quartzCompare(t){
 const x=v=>42+v*43
 return [241,label(260,28,t('Useful wavelength range · µm','有效波长范围 · µm'),ink,20)+
  rect(x(2),43,x(8)-x(2),146,'#e0e9ee',1)+
  [[t('Quartz','石英'),1.5,8,cool],[t('Ceramic','陶瓷'),2,10,teal]].map(([name,a,b,c],i)=>
   group(0,72+76*i,label(x(a),0,name+' · '+a+'–'+b+' µm',c,18,'start')+rect(x(a),10,x(b)-x(a),21,c,4))).join('')+
  line('M42 195H472',steel,2)+[0,2,4,6,8,10].map(v=>line('M'+x(v)+' 195v6',steel,2)+label(x(v),223,v,ink,16)).join('')]
}

function kilnWatts(t){
 return [236,label(260,30,t('Branch power at 240 V','支路功率 · 240 V'),ink,20)+
  [24,26.4,28.8].map((r,i)=>{
   const power=240**2/r,color=[teal,cool,steel][i]
   return group(20,68+i*56,label(0,0,r+' Ω',ink,18,'start')+
    rect(83,-16,270,20,light)+rect(83,-16,power*270/2400,20,color)+label(478,0,power.toFixed(1)+' W',color,18,'end'))
  }).join('')+label(260,222,t('Same temperature and wiring','温度、接线方式相同'),steel,16)]
}
function wireStretch(t){
 return [230,label(260,30,t('Free elongation · 500 mm wire','原长 500 mm · 自由伸长量'),ink,20)+
  label(260,57,'20 °C → 1,000 °C',steel,18)+
  [['Kanthal A-1',15,teal],['Nikrothal 80',17.2,hot]].map(([grade,a,c],i)=>{
   const delta=500*a*980/1e6
   return group(28,90+i*72,label(0,0,grade,ink,18,'start')+label(464,0,delta.toFixed(3)+' mm',c,18,'end')+
    rect(0,12,464,19,light,4)+rect(0,12,delta*50,19,c,4))
  }).join('')]
}
function beltExposure(t){
 return [246,label(260,29,t('Three zones · 0.4 m each','三个分区 · 每段 0.4 m'),ink,20)+
  [6,10,8].map((f,i)=>group(100+160*i,47,rect(-74,0,148,69,['#fae3cf','#ffb679','#fbcba4'][i])+
   label(0,27,f+' kW/m²',ink,18)+label(0,54,'× 8 s',ink,17)+label(0,144,f*8+' kJ/m²',teal,18))).join('')+
  line('M27 137H490M477 127L490 137L477 147',cool,4)+
  label(260,229,'3 m/min  ·  24 s  ·  192 kJ/m²',ink,19)]
}
function inlineHeat(t){
 return [240,label(260,29,t('Input · 8.60 kW','输入 · 8.60 kW'),ink,20)+
  line('M260 41V71M250 59L260 71L270 59',hot,3)+
  line('M23 117H153',cool,14)+line('M367 117H487M473 103L487 117L473 131',hot,12)+
  rect(133,79,254,76,ink,11)+rect(140,86,240,62,'#fff',6)+
  label(260,111,t('To water','水吸热'),steel,16)+label(260,136,'8.36 kW',teal,21)+
  label(69,94,'20 °C',cool,19)+label(449,94,'40 °C',hot,19)+label(69,153,'6 L/min',ink,17)+
  line('M260 161V191M250 179L260 191L270 179',steel,3)+label(260,221,t('Loss · 0.24 kW','散热 · 0.24 kW'),steel,18)]
}

function stageLoad(t){
 return [230,label(260,30,t('Balanced three-phase load · 480 V','平衡三相负载 · 480 V'),ink,20)+
  [1,2,3].map(n=>group(25,31+n*54,
   label(0,0,12*n+' kW',ink,18,'start')+
   [1,2,3].map(i=>rect(92+(i-1)*89,-21,82,26,i>n?light:teal,5)).join('')+
   label(470,0,(n*12000/(Math.sqrt(3)*480)).toFixed(2)+' A',cool,19,'end'))).join('')]
}
function helixTurn(t){
 return [242,label(260,30,t('One turn unrolled','单圈展开示意'),ink,20)+
  line('M49 181H388V67',cool,3)+line('M368 181V161H388',steel,2)+
  line('M49 181L388 67',hot,5)+
  group(212,104,'<g transform="rotate(-18.59)">'+label(0,0,'25.212 mm',hot,19)+'</g>')+
  label(220,216,'π × 8 mm ≈ 25.133 mm',cool,18)+
  label(450,115,t('Pitch','节距'),ink,17)+label(450,141,'2 mm',cool,18)]
}
function scaleRing(t){
 return [243,label(260,28,t('Cross section · Uniform deposit','横截面 · 均匀垢层'),ink,20)+
  dot(134,136,88,'#e8ad69')+dot(134,136,80,steel)+dot(134,136,68,'#fff')+
  label(134,132,t('Bare tube','裸管外径'),ink,16)+label(134,157,'Ø 10 mm',ink,18)+
  line('M197 76H248L261 89H279',hot,2)+dot(197,76,4,hot)+
  label(291,95,t('Scale · 0.50 mm','垢厚 · 0.50 mm'),hot,18,'start')+
  line('M194 180H253L267 166H279',steel,2)+dot(194,180,4,ink)+
  label(291,172,t('Metal sheath','金属护套'),steel,18,'start')+
  label(370,215,'ΔT ≈ 19.06 K',teal,19)]
}
function padFootprint(t){
 return [256,label(260,30,t('200 × 100 mm pad','200 × 100 mm 加热片'),ink,20)+
  rect(52,60,306,170,'#d1eee9',0)+rect(358,60,34,170,light,0)+
  line('M52 60H392V230H52Z',steel,2)+line('M358 60V230',steel,2,dashed)+
  label(205,123,t('Active area','有效区域'),teal,18)+label(205,153,'180 cm²',teal,21)+label(205,185,'1.00 W/cm²',ink,18)+
  line('M375 134H453V113',steel,2)+dot(375,134,4,steel)+
  label(455,78,t('Inactive','冷区'),steel,16)+label(455,101,'20 cm²',ink,16)]
}
