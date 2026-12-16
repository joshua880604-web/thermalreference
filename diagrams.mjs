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
const diagrams={tips,loop,meter,cable,range,tank,bore,compare,power,duties,colors,bath,signals,test,length}
export function figure(key,t,caption){
 const [height,shapes]=diagrams[key](t)
 return `<figure class="diagram"><svg role="img" aria-labelledby="caption-${key}" viewBox="0 0 520 ${height}" xmlns="http://www.w3.org/2000/svg">${shapes}</svg><figcaption id="caption-${key}">${caption}</figcaption></figure>`
}
