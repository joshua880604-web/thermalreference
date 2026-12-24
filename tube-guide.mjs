export const tubeSources={
 "PTube1": [
  "CHINO",
  "保護管 · 金属保護管 / 非金属保護管 · Usual and maximum temperatures",
  "https://www.chino.co.jp/jp/serv/support/technique/detail?did=78"
 ],
 "PTube2": [
  "ASME",
  "PTC 19.3 TW · Thermowells · Scope and exclusions",
  "https://www.asme.org/codes-standards/find-codes-standards/thermowells"
 ],
 "PTube3": [
  "Schwabe et al.",
  "Corrosion of technical ceramics by molten aluminium · J. Eur. Ceram. Soc. 9 (1992), 407–415 · Sec. 3 and Fig. 6",
  "https://pure.tue.nl/ws/files/1656981/621484.pdf"
 ],
 "PTube4": [
  "CCPI Europe",
  "Syalon Protection Tubes · Datasheet · Benefits and pre-heating",
  "https://ccpi-europe.com/wp-content/uploads/2022/09/Syalon-Protection-Tubes-1.pdf"
 ],
 "PTube5": [
  "Pyrotek",
  "Thermocouple Cast Iron Protection Tubes · Casthouse field evaluations · OCT-18-EN-1736",
  "https://www.pyrotek.com/assets/Marketing-Documents/1736-Cast-Iron-TCPT-Case-Study.pdf"
 ],
 "PTube6": [
  "刘胜等",
  "氮化硅陶瓷材料高温抗热震性能及其衰减规律研究 · 现代技术陶瓷 44 (2023), 451–460 · 表 1",
  "http://www.mse-cn.com/xdjstc/2023/44-05-451-460.pdf"
 ],
 "PTube7": [
  "邹峙剑等",
  "不同热电偶套管对温度测量准确性影响的对比实验研究 · 实验室检测 4(6), 2026 · Sec. 2.1，图 4",
  "https://castjournals.cast.org.cn/joweb/sysjc/CN/PDF/1261728976595182566"
 ],
 "PTube8": [
  "Ouampan et al.",
  "Sulfidation failure of UMCo-50 protective sheath tube used for a temperature monitoring device exposed to sulfur dioxide bearing hot gas · Engineering Failure Analysis 138 (2022), 106218 · Abstract and highlights",
  "https://www.sciencedirect.com/science/article/abs/pii/S1350630722001923"
 ]
}
export const tubeGuide={
 slug:'thermocouple-protection-tubes',subject:0,kind:0,img:2,published:'2026-12-24',tool:'reference-tables',
 refs:Object.keys(tubeSources),
 title:['Thermocouple Protection Tubes: Materials and Temperature Limits','热电偶保护管材质选择与耐温范围'],
 tags:'ceramic thermocouple protection tubes material selection thermocouple sheath alumina silicon carbide silicon nitride molten aluminum Inconel 600 热电偶保护管 陶瓷套管 氧化铝 刚玉 碳化硅 氮化硅 选材 耐温',
 intro:['A furnace runs at 1000 °C and peaks at 1100 °C. Both SUS310S and NCF600 tubes list a maximum of 1150 °C, yet only NCF600 has room above the normal operating point. Check the usual rating first, then the peak duration and what touches the tube.','一台炉子常用 1000 °C，峰值 1100 °C。SUS310S 和 NCF600 保护管的样本最高温度同为 1150 °C，但按常用值比较，前者已到上限，后者还有 50 °C 余量。选材要先看常用温度，再查峰值持续时间和管外介质。'],
 body:[`# selector|Compare materials for your process
!tube-selector
Enter the temperature at the hottest exposed section of the tube. A furnace controller may be reading a cooler location. The colored bars show one supplier’s usual and maximum values. The two vertical markers show your conditions. Expand a row to see both differences. [1]
The screen excludes a tube if normal duty exceeds its usual value or the peak exceeds its maximum. Equality leaves no allowance for error or overshoot. The catalog gives no universal hold time at maximum. A recurring excursion needs a documented time and cycle limit.
For clean air the tool starts with all ten entries. For molten aluminum it asks first about silicon nitride, and for sulfur gas about SUH446. A gas barrier narrows the list to the two explicitly gas-tight aluminas. Rapid cycling puts both on hold for shock data. These conservative filters identify questions for suppliers. They cannot qualify an installation or rule out unlisted grades.
# limits|Ten materials and their temperature limits
The values below reproduce the temperature columns in CHINO’s protection tube guide. They describe specific tube families. They do not establish a lower service temperature, a pressure rating or the range of the thermocouple inside. PT0 and PT1 follow this catalog’s naming. [1]
!tube-table
For the furnace above, both tubes have 50 °C between peak and maximum. If 1100 °C becomes the regular operating point, both exceed the usual rating. A change in production schedule can therefore change the shortlist without changing the peak.
# construction|Which part is exposed to the process?
!tube-layers
A separate protection tube surrounds the sensing assembly. The metal sheath of a mineral-insulated thermocouple encloses the wires and compacted insulation. An internal ceramic insulator keeps the wires apart. A rating for any one of these parts cannot be assigned to the others. Check the {type-k-j-t-thermocouples|sensor type}, insulation, seals and head at their respective local temperatures.
For a pressure boundary, identify the {thermowell|thermowell} construction first. ASME PTC 19.3 TW covers defined bar-stock wells and excludes wells made from pipe. A hot-strength table cannot establish resistance to pressure or {thermowell-wake-frequency|flow-induced vibration}. Record bore, process connection, unsupported span, fluid properties and velocity for engineering review. [2]
# aluminum|What survives in molten aluminum?
At 730 °C even the SUS304 row has 170 °C of nominal headroom. That subtraction says nothing about dissolution, wetting or contamination of the bath. Compare candidates in the actual alloy, including the flux, dross line and cleaning method.
Schwabe and colleagues compared eight silicon nitride materials and two silicon carbides. Their long tests used roughly 5 mm cubes with 10 g of 99.99% aluminum at 1000 °C for 500 or 750 hours. They tested AlZnMgCu1.5 separately in a 48-hour crucible experiment at 1000 °C. [3]
Dense hot-pressed silicon nitride (HPSN) and hot-isostatically pressed reaction-bonded silicon nitride (HIPRBSN) showed very little attack even at 750 hours. Aluminum entered more porous reaction-bonded grades earlier. Silicon-infiltrated SiC performed worst in the study, with free silicon vulnerable to dissolution. Ask for the bonding route and open porosity alongside the chemical name. The test duration gives no replacement interval for a tube. [3]
For SiAlON, check the exact grade. CCPI describes non-wetting behavior for most nonferrous metals up to 1000 °C, and its installation section requires preheating above 750 °C for that product. These two numbers answer different questions. Obtain a written immersion procedure for the actual installation. [4]
What changes at full scale? Pyrotek reports an average of 12.3 days for its cast iron tubes versus 5.8 days for a competitor across six casthouses. The difference was 6.5 days. Wall consistency and coating were part of the product design. Tube counts, alloy details and replacement criteria are missing, so the comparison cannot rank cast iron against ceramics. [5]
# cycling|Can the tube survive repeated thermal shock?
For a kiln held at 1450 °C, the catalog leaves PT1 and PT0 in the temperature screen. If cold tubes enter a hot furnace repeatedly, request cycling results for the proposed diameter and wall. Even a material known for thermal shock resistance can lose strength after repeated cooling. [1][6]
!tube-shock
Liu and colleagues tested hot-pressed silicon nitride specimens. Each bar averages three flexural strength readings in Table 1. After ten shocks the mean was 554.8 MPa, compared with 785.6 MPa initially. The calculated retention is 70.6%. The table lists a 23.48% loss, which differs from the 29.4% obtained from these group means. The graph uses only the individual Table 1 values. Neither percentage predicts tube life. [6]
# response|How much lag does an end plug add?
Zou and colleagues used two Type K probes with GH3039 tubes in a blackbody furnace. Probe 301 had no plug and 302 had a plug of the same alloy. The authors sampled every 10 seconds and reported three repeats per group. Switch between separate and simultaneous runs to see how much the comparison changes. [7]
!tube-test
At 850 °C the reported times were 50 and 190 seconds in separate runs. In the same furnace run both were 120 seconds. That 140-second difference cannot be used as a correction for other installations. The paper gives no 63.2% step criterion, so these times cannot be entered as a {thermocouple-response-time|time constant}. No time is reported for 950 °C.
For the simultaneous test, the four reported differences average 3.801 °C for 301 and 4.294 °C for 302. The paper gives 4.673 °C for 301. The graph recalculates from the published points. They do not establish a consistent accuracy advantage for the plug, or a change to the sensor’s {thermocouple-accuracy|initial tolerance class}. [7]
# field|What should go on the purchase specification?
In a sulfur refinery, a UMCo-50 protective tube tip suffered severe damage after about six months in hot SO₂-bearing gas. Ouampan and colleagues linked fluctuations between 550 and 1100 °C to chromium-rich carbide formation and sulfidation in chromium-depleted zones. This case shows why the gas composition and thermal history belong on the same specification. [8]
|Record|Ask the supplier to confirm
|Normal, peak, time above normal and cycles per shift|Usual and excursion limits in the stated atmosphere
|Gas composition or melt grade, flux and cleaning|Corrosion evidence for the actual grade, bonds and coating
|Outside diameter, bore, insertion depth, tip, supports|Hot strength, thermal shock limits, leakage and fit
|Reference location, operating ramp and acceptable lag|A test of the complete assembly with the same response criterion
For a field trial, mark the immersion line and photograph the tip before service. Compare parts at the same depth and record operating hours, cycles and reason for removal. Keep cracking, wall loss, leakage and {thermocouple-measurement-errors|measurement error} separate. Follow the plant’s isolation and inspection procedures before removal.
# faq|Frequently asked questions
? Can I use a 1150 °C tube continuously at 1100 °C?
The maximum alone cannot answer that. For the SUS310S and NCF600 rows here, 1100 °C exceeds both usual ratings. Request a documented rating for sustained duty in the actual atmosphere. [1]
? Can SiC replace alumina at 1350 °C?
Check gas isolation and electrical insulation first. The listed SiC tolerates thermal shock but lacks gas tightness and can conduct at high temperature. Verify any proposed dense grade or inner barrier as an assembly. [1]
? Will a thicker tube extend service life?
Extra wall can provide wear allowance but can also slow heat transfer. It may leave the main failure mechanism unchanged. Compare remaining wall, cracking and response using matched trial conditions. [5][7]`,
`# selector|按工况初选保护管
!tube-selector
尽量填保护管受热最强处的温度。炉膛控温点如果离火焰较远，显示值可能低于管端实际温度。图中两段色条标出厂家列出的常用值和最高值，竖线代表输入工况。点开任一行，可以查看两项温差和材料限制。[1]
常用温度超过表列常用值，或峰值超过表列最高值，工具就标为“超温”。恰好相等时没有给测量误差和过冲留余量。厂家未给出统一的最高温度允许时长，反复出现的高温还要核对每次持续多久、每班出现几次。
清洁空气工况从全部 10 种材料开始比较。铝液先查氮化硅，含硫烟气先查 SUH446。勾选气密隔离后，只保留资料中明确标注高气密性的两种氧化铝管。若同时要求频繁急冷急热，两者均需补查热震数据。这套保守筛法用来缩小询价范围，其他牌号仍可凭对应工况的试验资料另行评估。
# limits|10 种常用保护管的耐温范围
下表温度取自日本千野（CHINO）的保护管选材资料，保留原表的常用温度、最高温度两列及 PT0、PT1 标识。资料没有统一给出最低使用温度。表中数值只适用于所列管材系列，不能当作承压等级或内部热电偶的量程。[1]
!tube-table
回到开头的空气炉。两种管材的最高值都比峰值高 50 °C。如果生产节拍改变，原来偶尔达到的 1100 °C 变成保温温度，两者就都超过了常用值。即使峰值不变，选材结论也会改变。
# construction|保护管、铠装护套和承压套管怎么区分？
!tube-layers
先从装配图上确认哪一层接触介质。外置保护管套在测温组件外面。铠装热电偶的金属护套与内部偶丝、压实绝缘材料组成一体。内部的陶瓷绝缘管则负责隔开偶丝。采购单只写“陶瓷管耐温 1600 °C”，可能连要买的是哪一层都没说清楚。
外管选好后，按各部件实际所处位置的温度，分别核对{type-k-j-t-thermocouples|热电偶分度号}、绝缘材料、密封件和接线端的使用限制。外管耐高温，不能让内部偶丝的允许工作温度随之升高。
如果套管还承担压力边界，先查{thermowell|承压套管的结构}。ASME PTC 19.3 TW 的适用范围包括符合条件的棒材机加工套管，明确排除管材制成的套管。要把内孔、连接方式、无支撑长度、介质物性和流速交给工程人员核算，单凭耐温表无法判断承压能力和{thermowell-wake-frequency|流致振动风险}。[2]
# aluminum|铝液测温，氮化硅和碳化硅怎么选？
假设铝液常用温度为 730 °C，SUS304 距表列常用值还有 170 °C。但这个差值无法回答铝液会不会浸入孔隙、管壁会不会被侵蚀、熔体会不会被污染。比较材料时要把铝合金牌号、熔剂、渣线位置和清渣方式写在一起。
Schwabe 等比较了 8 种氮化硅和 2 种碳化硅材料。长时试验用的是边长约 5 mm 的小试样和 10 g 纯度为 99.99% 的铝，在 1000 °C 下分别保温 500 和 750 小时。另一个铝合金 AlZnMgCu1.5 坩埚试验同样在 1000 °C 进行，时间只有 48 小时。[3]
在最长的试验中，致密热压氮化硅（HPSN）和经热等静压处理的反应烧结氮化硅（HIPRBSN）几乎未受侵蚀。开口气孔率较高的反应烧结氮化硅更早受到侵蚀。渗硅碳化硅（SiSiC）中的游离硅容易溶解，在这组材料中表现最差。因此，向供应商索取烧结工艺和开口气孔率，比只问“是不是氮化硅”更有用。750 小时是试样暴露时间，不能据此制定整管更换周期。[3]
如果考虑赛隆（SiAlON）保护管，还要查具体牌号。CCPI 的产品资料说明，在最高 1000 °C 的条件下，其产品对多数有色金属具有不易润湿的特性。同一资料的安装段落要求超过 750 °C 时预热。前一个数字描述润湿特性，后一个涉及入液操作。实际预热和浸入程序应按对应产品说明及现场安全规程确定。[4]
整根管子在铸造厂能用多久？Pyrotek 公布的 6 家铸造厂现场评估中，其铸铁保护管平均使用 12.3 天，对照产品为 5.8 天，相差 6.5 天。厂家同时提到壁厚一致性和涂层。报告未列出各组管数、合金明细及判废标准，这组结果不足以给铸铁和陶瓷排寿命名次。[5]
# cycling|频繁急冷急热会损失多少强度？
一座常用 1450 °C 的窑炉，按表中常用温度能留下 PT1 和 PT0。若需要反复把冷管送进热炉，还应索取相同外径、壁厚下的热震试验。下面用另一种通常被认为抗热震较好的材料——氮化硅，看看重复冷却如何影响强度。[1][6]
!tube-shock
刘胜等对热压烧结氮化硅 S1 试样进行了 1200 °C 空冷热震试验。图中每组取论文表 1 的三个抗弯强度值。未热震组均值为 785.6 MPa，热震 10 次后为 554.8 MPa，两组均值之比为 70.6%。按此计算下降约 29.4%，与论文该行列出的 23.48% 不一致。这里保留表 1 各试样读数，按组均值重算，不把强度损失换算成保护管寿命。[6]
# response|端部加堵头，热电偶会慢多少？
邹峙剑等在黑体辐射炉中测试了两支采用 GH3039 保护套管的 K 型热电偶。301 型无堵头，302 型带同材质堵头。论文记录间隔为 10 秒，每组试验重复 3 次。切换“单独放置”和“同时放置”，可以看到同一组结构在两种测试安排下的差别。[7]
!tube-test
在 850 °C 节点，单独测试时两支热电偶的响应时间分别为 50 秒和 190 秒。同时放入炉中，两支均为 120 秒。因此，不能给所有带堵头的热电偶统一加上 140 秒延迟。论文没有给出达到阶跃变化量 63.2% 的判据，这些时间也不能直接代入{thermocouple-response-time|时间常数计算器}。950 °C 节点只报告温差，图中保留为空。
再切换到“同时放置”和“温差”。按原文逐点计算，301 型四点平均温差约为 3.801 °C，302 型约为 4.294 °C。论文给出的 301 型均值为 4.673 °C，与所列点值不符。图中采用逐点复算值。这组数据不足以证明加堵头总能提高准确性，也不能据此改变{thermocouple-accuracy|热电偶的允差等级}。[7]
# field|现场失效与采购核对清单
一支用于硫精炼炉的 UMCo-50 钴基保护管，在含 SO₂ 的热气中服役约 6 个月后，端部严重损坏。Ouampan 等将失效与 550–1100 °C 的温度波动联系起来。富铬碳化物形成后，局部贫铬区更容易受到硫化侵蚀。这个案例说明，询价时既要写气体成分，也要写温度变化过程。[8]
|现场记录什么|请供应商确认什么
|常用温度、峰值、超温时长、每班次数|该气氛下的常用值、允许峰值与持续时间
|气体组分或熔体牌号、熔剂、清渣方式|同牌号、同结合相或涂层的腐蚀试验
|外径、内孔、插深、端部结构、支撑方式|高温强度、抗热震条件、气密性及装配间隙
|参考测点位置、工艺升温速率、允许滞后|装配整支测温组件后，按相同判据对比响应
试用前标记浸入线，拍下管端状态。同一工位尽量保持插深一致，记录运行小时数、冷热循环次数和更换原因，分开统计开裂、减薄、渗漏和{thermocouple-measurement-errors|测温偏差}。拆检前按现场安全规程完成停机、隔离和状态确认。
# faq|常见问题
? 保护管最高耐温 1150 °C，能长期在 1100 °C 用吗？
只知道最高值还不能决定。以本文的 SUS310S 和 NCF600 为例，1100 °C 都超过了表列常用值。需要厂家提供实际气氛下持续运行的额定条件。[1]
? 1350 °C 的炉子可以用碳化硅替代氧化铝吗？
先核对是否要求隔绝炉气和保持电绝缘。表列碳化硅抗热震，但气密性不足且高温会导电。若改用致密牌号或加内管，要核对整套结构的气密性及绝缘性能。[1]
? 保护管壁厚增加就一定更耐用吗？
增厚能给磨损留出余量，也可能拖慢传热。如果失效来自热冲击或介质侵蚀，主因可能仍存在。应在相同工况下比较剩余壁厚、裂纹和整支响应时间。[5][7]`]
}
