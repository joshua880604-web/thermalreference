// CHINO: usual and maximum temperature, degrees C. These are screening references only.
export const tubes=[
 ['304','SUS304','SUS304',900,1000,'Check sulfur and reducing gases first. The temperature figure alone does not cover them.','先排查硫和还原性气体。该温度值不能证明它在这些气氛中耐蚀。'],
 ['316','SUS316L','SUS316L',900,1000,'Lower carbon improves resistance to intergranular corrosion. It buys no extra temperature allowance over 304 here.','低碳有利于抵抗晶间腐蚀。此表的温度上限与 304 相同。'],
 ['310','SUS310S','SUS310S',1000,1150,'Check concentrated hot sulfur gases and support of the hot span.','高温高浓度含硫气体是薄弱环节，另需核算高温悬伸段的支撑。'],
 ['446','SUH446','SUH446',1000,1200,'Ferritic high-chromium steel. Ask for data on the actual sulfur species and gas composition.','铁素体高铬钢。按实际硫组分、浓度和氧势索取腐蚀数据。'],
 ['600','NCF600','NCF600',1050,1150,'Nickel alloy (Inconel 600). Check sulfur exposure even when both temperature comparisons pass.','镍基合金（Inconel 600）。即便温度有余量，也要排查含硫气氛。'],
 ['q','Quartz glass','石英玻璃',1000,1050,'Resists thermal shock. Alkalis can attack the glass and hydrogen can permeate it.','抗热震，但碱会侵蚀石英，氢也可能渗透。'],
 ['n','Si₃N₄','氮化硅',1200,1600,'Check sintering route, open porosity, impact during cleaning and the actual melt composition.','核对烧结工艺、开口气孔率、清渣时的机械冲击和熔体成分。'],
 ['c','SiC','碳化硅',1400,1700,'Good thermal shock resistance. This grade lacks gas tightness and becomes conductive at high temperature.','抗热震。表列品种气密性不足，高温下会导电，须核对电绝缘。'],
 ['1','PT1 alumina','高铝 PT1',1500,1550,'High gas tightness in the catalog. Check alkali vapors, metal oxides and the end seal.','表列材质气密性较好，须排查碱蒸气、金属氧化物并核对端部密封。'],
 ['0','PT0 alumina','氧化铝 PT0',1600,1900,'Pure sintered alumina. Verify preheat and thermal cycling, especially at the furnace wall.','纯烧结氧化铝。抗热震较弱，尤其要查炉墙附近的温差及预热要求。']
]
// Zou et al., discussion of Fig 4a–c. Empty values are not zero.
export const furnace=[
 [800,5.011,3.43,40,70,5.000,6.081,40,40],
 [850,5.152,2.67,50,190,3.492,3.841,120,120],
 [900,3.345,2.62,40,80,3.611,4.021,60,60],
 [950,3.89,2.50,null,null,3.10,3.232,null,null]
]
export const shock=[[0,753.37,794.053,809.32],[1,733.40,783.384,736.33],[5,631.09,630.62,587.73],[10,482.12,537.83,644.41]]
export const presets=[[0,1000,1100,false,false],[0,1450,1500,false,true],[1,730,760,true,false],[2,850,1050,true,false],[3,450,500,false,false]]
export function assess(row,medium,regular,peak,cycling,sealed){
 const [k,,,a,b]=row
 if(medium===3)return 'pressure'
 if(regular>a||peak>b)return 'over'
 if(medium===1&&k!=='n')return 'melt'
 if(medium===2&&k!=='446')return 'gas'
 if(sealed&&!['0','1'].includes(k))return 'seal'
 if(cycling&&['0','1'].includes(k))return 'cycle'
 return 'review'
}
