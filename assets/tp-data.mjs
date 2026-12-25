// Each row gives the quantity, unit, two values, and (where printed) the two ± terms.
// The third field distinguishes layout parameters, measurements and derived quantities.
export const experiments=[
 {source:'Han_2026_Table1_Sec3',doi:'10.46670/JSST.2026.35.5.530',condition:'1.372 mW',design:['Line','Core'],rows:[
 ['Output','mV','measured',91.1,119],
 ['Pairs','pairs','design',266,231],
 ['Resistance','kΩ','measured',754.8,2074],
 ['Responsivity','V/W','derived',66.37,86.75],
 ['Detectivity','10^8 Jones','derived',0.16,0.14]]},
 {source:'Xia_2026_Table2_Exp',doi:'10.1038/s41378-026-01278-1',condition:'348.15 K blackbody',design:['Rrel=0','Rrel=1.5'],rows:[
 ['Output','µV','measured',315.57,425.33,12.61,4.51],
 ['Resistance','kΩ','measured',259.10,337.00,29.01,51.98],
 ['Responsivity','V/W','experimental metric',37.70,52.53,1.51,0.56],
 ['Detectivity','10^7 Jones','experimental metric',8.29,9.76,0.33,0.10],
 ['Response','ms','experimental metric',15.9,17.4,4.8,4.5]]}
]
// Amphenol Thermometrics AAS-930-306A pp. 4–5, mV. Ambient °C, then object °C 20/25/30/35/40.
export const lookup=[[20,0,.754,1.546,2.379,3.254],[25,-.754,0,.793,1.626,2.500],[30,-1.546,-.793,0,.833,1.707]]
