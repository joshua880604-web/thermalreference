// Lower endpoint, upper endpoint, fixed floor (°C), fraction of |t|.
// A fifth field denotes the offset for the R/S Class 1 rising branch.
const common=[[-40,1000,1.5,.004],[-40,1200,2.5,.0075],[-200,40,2.5,.015],[0,1260,2.2,.0075],[0,1260,1.1,.004]]
const noble=[[0,1600,1,.003,1100],[0,1600,1.5,.0025],null,[0,1480,1.5,.0025],[0,1480,.6,.001]]
const rows={
 K:[...common,[-200,0,2.2,.02]],
 J:[[-40,750,1.5,.004],[-40,750,2.5,.0075],null,[0,760,2.2,.0075],[0,760,1.1,.004]],
 T:[[-40,350,.5,.004],[-40,350,1,.0075],[-200,40,1,.015],[0,370,1,.0075],[0,370,.5,.004],[-200,0,1,.015]],
 E:[[-40,800,1.5,.004],[-40,900,2.5,.0075],common[2],[0,870,1.7,.005],[0,870,1,.004],[-200,0,1.7,.01]],
 N:common,R:noble,S:noble,
 B:[null,[600,1700,0,.0025],[600,1700,4,.005],[600,1700,0,.005],[600,1700,0,.0025]]
}
export const types=Object.keys(rows)
export function rules(type,mims=false){
 const r=rows[type].slice()
 if(mims&&type==='E'){r[3]=[0,870,2.2,.0075];r[5]=[-200,0,2.2,.02]}
 return r.slice(0,5).map((v,i)=>v?(i===3&&r[5]?[r[5],v]:[v]):[])
}
export function limit(r,t){
 if(!Number.isFinite(t))return null
 const q=r.find(([lo,hi])=>t>=lo&&t<=hi)
 if(!q)return null
 const [,,a,b,d]=q
 return d?a+b*Math.max(0,t-d):Math.max(a,b*Math.abs(t))
}
export function expr([,,a,b,d]){
 return d?'1 + 0.003 × max(0, t − 1100)':a?`max(${a}, ${b}|t|)`:`${b}|t|`
}
export const volts={400:[16386,16391,16391,16390,16391,16390],600:[24929,24933,24933,24937,24940,24937],1000:[41320,41320,41321,41322,41322,41322,41323,41324,41325,41324]}
export const names=zh=>['IEC 1','IEC 2','IEC 3',zh?'ASTM 标准':'ASTM Standard',zh?'ASTM 特殊':'ASTM Special']
