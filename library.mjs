export const sources={
 N:['NIST','Temperature Scale Database, SRD 60 · ITS-90','https://its90.nist.gov/'],
 M:['NIST','Monograph 175 · Tables 1.1.1, 6.3.1, 7.3.1 & 9.3.1','https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf'],
 TI:['Texas Instruments','Joseph Wu · A Basic Guide to Thermocouple Measurements, §1.1–1.3','https://www.ti.com/lit/an/sbaa274a/sbaa274a.pdf'],
 IEC:['IEC','60584-1:2013 · EMF specifications and tolerances','https://webstore.iec.ch/en/publication/2521'],
 IEC3:['IEC','60584-3:2021 · Extension and compensating cables','https://webstore.iec.ch/en/publication/63754'],
 TESTO:['Testo','0602 2693 · Type K immersion and penetration probe, technical data','https://www.testo.com/en-US/products/probes/probes-air-temperature-measurement/super-quick-waterproof-immersion-penetration-probe-t-c-typ/p/0602-2693'],
 WIRE:['Tempco','Thermocouple and Extension Wire · pp. 14-102, 14-105–106, 14-110–111','https://www.tempco.com/wp-content/uploads/2025/12/TCWire_ExtWireCatalogPages.pdf'],
 PL:['Tempco','Screw Plug Immersion Heaters · Construction and selection checklist','https://www.tempco.com/Tempco/Resources/11-Process-Resources/ScrewPlugHtrCatalogPages.pdf'],
 FL:['Tempco','Selecting the Proper Flanged Heater · Mounting and watt density','https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/Selecting-The-Proper-Flanged-Heater.pdf'],
 OT:['Chromalox','Over-the-Side Immersion Heaters · Overview','https://content.chromalox.com/-/media/chromalox/documents/design-guides/dg-immersion-heaters-over-the-side.ashx'],
 LV:['Chromalox','PD407-18 · Industrial Screw Plug Immersion Heaters, installation and operation','https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/im/im-pd407.ashx'],
 MET:['Tempco','Hi-Density Metric Cartridge Heaters · Dimensional specifications','https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeMetricCatalogPages.pdf'],
 FIT:['Tempco','Metric Hi-Density · Determining fit and recommended watt density, pp. 2-29–30','https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeMetricLifeExpctncy.pdf'],
 CA:['Tempco','Hi-Density Cartridge Heaters · Installation considerations, p. 2-7','https://www.tempco.com/wp-content/uploads/Resources/02-Cartridge-Resources/HiDensityCartridgeInstall.pdf'],
 H:['Tempco','Tubular Heater Introduction · Construction & design guidelines','https://www.tempco.com/wp-content/uploads/Resources/10-Tubular-Resources/TubularHeaterCatalogPages.pdf'],
 E:['Tempco','Electrical Information · Watt density calculations','https://www.tempco.com/wp-content/uploads/Resources/16-Engineering-Data/ElectricalInfo.pdf'],
 S:['Tempco','Sheath Material Selection Guide · Process variables','https://www.tempco.com/wp-content/uploads/Resources/16-Engineering-Data/RecommendedSheathMaterials.pdf'],
 Q:['Tempco','Heat Requirement Calculations · Start-up and operating heat','https://www.tempco.com/wp-content/uploads/Resources/16-Engineering-Data/HeatRequirementCalcs.pdf']
}
// Each entry has equivalent English and Chinese text. # marks section headings, = marks equations.
export const articles=[
{
 slug:'type-k-j-t-thermocouples', img:0, subject:0, kind:0, refs:['M','TI','N'], tool:'reference-tables', tags:'types selection K J T type k type j type t comparison range 分度号 量程 比较 对比 选型',
 title:['Type K vs. J vs. T thermocouples: Which should you choose?','K 型、J 型和 T 型热电偶怎么选？'],
 intro:['Start with the input type your instrument supports, then check the temperature and environment. At 100 °C with a 0 °C reference, types K, J and T produce 4.096, 5.269 and 4.279 mV respectively. The curves are different, even when the probes look identical.','先核对仪表支持的分度号，再看温度和使用环境。参考端为 0 °C、测量端为 100 °C 时，K、J、T 型热电偶分别输出 4.096、5.269 和 4.279 mV。即使外形相同，三者的分度特性也不同。'],
 body:[`# What the letter tells you
Each letter identifies a particular pair of thermoelectric alloys and a reference curve. The NIST intervals below describe the published relationship between temperature and voltage. A finished assembly can have a much narrower rating. [1]
|Type|Positive / negative leg|Reference interval
|K|Nickel-chromium / nickel-aluminum|−270 to 1372 °C
|J|Iron / copper-nickel|−210 to 1200 °C
|T|Copper / copper-nickel|−270 to 400 °C
# A quick selection test
Consider two jobs. A test fixture at 500 °C rules out T on reference range alone. K and J still need a check against the probe maker’s limits, the atmosphere and the lead insulation. In a refrigerated chamber at −40 °C, all three have defined values. A logger set up exclusively for T makes a matching T assembly the starting point. [2]
# Replacing an existing sensor
Record the letter on the old assembly, the controller input setting and the extension cable designation. Check that all three agree. A mechanically compatible connector can still carry the wrong signal. Compare a second known temperature as well as room temperature, since different curves can produce very similar readings near the reference junction. [3]`,
`# 字母代表什么
分度号代表一对特定的热电极材料及其对应的参考曲线。下表列的是 NIST 给出的温度与电压对应关系的范围，成品探头的额定温度可能窄得多。[1]
|分度号|正极 / 负极|参考函数范围
|K|镍铬 / 镍铝|−270 至 1372 °C
|J|铁 / 铜镍|−210 至 1200 °C
|T|铜 / 铜镍|−270 至 400 °C
# 用两个工况初筛
测试夹具工作在 500 °C 时，仅根据参考范围就能排除 T 型。K 型和 J 型仍要核对制造商的限温、环境气氛和引线绝缘。对于 −40 °C 的冷藏箱，三种分度号都有对应值。如果记录仪只支持 T 型，就从匹配的 T 型组件开始选。[2]
# 更换现有探头
记录旧探头的分度号、控制器的输入设置和延长线的型号，确认三者一致。接头能插进去并不能证明信号匹配。在室温之外再选一个已知温度做核对，因为在参考端温度附近，不同曲线读数可能很接近。[3]`]
},
{
 slug:'tubular-heater-watt-density',img:1,subject:1,kind:1,refs:['H','E'],tool:'calculators#watt-density',tags:'watt density heater design surface area power W/cm2 W/in2 diameter 热负荷 表面功率密度 瓦密度 发热管',
 title:['How to calculate tubular heater watt density','加热管表面功率密度怎么算？'],
 intro:['Divide element power by the outside area of the heated sheath. For a round, uniformly heated tube, a 1,000 W element with a 10 mm diameter and 500 mm of active length averages 6.37 W/cm².','将功率除以实际发热部分的护套外表面积。以均匀发热的圆管为例，功率 1,000 W、外径 10 mm、有效发热长度 500 mm 时，平均表面功率密度为 6.37 W/cm²。'],
 body:[`# Measure the active surface
Use the outside diameter D and the heated length L along the tube centerline. For a U-shaped element, include the active portion of both legs and the bend. Exclude the unheated terminal sections shown on the manufacturer’s drawing. [1]
= q = 100 P / (π D L)
Here P is in watts, D and L are in millimeters and q is in W/cm². The factor 100 converts square millimeters to square centimeters. With both dimensions in inches, use P / (π D L) directly for W/in². [2]
# How much can a length error change the answer?
Assume a 600 mm sheath with 50 mm unheated at each end. At 1,000 W and 10 mm diameter the difference is large enough to change a proposal.
|Length used|Area|Watt density
|500 mm active|157.08 cm²|6.37 W/cm²
|600 mm overall|188.50 cm²|5.31 W/cm²
Using the overall length understates the average by about 16.7%. For a bank of elements, pair total power with total heated area, or use the power and area of one element together.
# Interpreting the result
The calculation gives a surface average. A deposit can trap heat locally, and a drop in airflow can raise sheath temperature at the same power. Ask the supplier for the allowable loading for the medium, flow and sheath alloy before specifying a heater. [1]`,
`# 测量有效表面积
D 取护套外径，L 取沿管子中心线量得的发热长度。U 形管要计入两条直段和弯曲部分中实际发热的部分，并按厂家图纸扣除两端不发热的冷段。[1]
= q = 100 P / (π D L)
P 的单位为 W，D 和 L 的单位为 mm，计算得到的 q 单位为 W/cm²。系数 100 用于换算平方毫米与平方厘米。若两个尺寸均用英寸，直接用 P / (π D L) 即得 W/in²。[2]
# 长度取错会有多大影响？
假设护套总长 600 mm，两端各有 50 mm 冷段。取功率 1,000 W、外径 10 mm，可以得到两组明显不同的结果。
|所用长度|面积|表面功率密度
|发热长度 500 mm|157.08 cm²|6.37 W/cm²
|护套总长 600 mm|188.50 cm²|5.31 W/cm²
使用总长会把结果低估约 16.7%。多支管并用时，整组功率要对应整组发热面积，单支功率则要对应单支面积。
# 如何解释结果
公式给出表面平均值。结垢会阻碍局部散热，风量下降也会使相同功率下的护套温度升高。选型前应向供应商确认对应介质、流量和护套合金的允许负荷。[1]`]
},
{
 slug:'thermocouple-junction-types',img:2,subject:0,kind:0,refs:['TI'],tool:'reference-tables',tags:'junctions probe installation response time isolation noise grounded or ungrounded thermocouple exposed insulated ground loop 接地 绝缘 露端 地环路',
 alt:['Three sheathed industrial temperature probes','三支带金属护套的工业测温探头'],
 title:['Grounded or ungrounded thermocouple? How to choose','接地式和绝缘式热电偶怎么选？'],
 intro:['Choose a grounded junction for fast response when the instrument can accept a sensor connected to the sheath. Choose an ungrounded junction when a conductive path through the sheath could disturb the reading. Both designs can use the same Type K alloys.','仪表允许传感器与护套导通、又需要快速响应时，可选接地式。若护套形成的导电路径可能干扰读数，优先考虑绝缘式。同一对 K 型合金可做成这两种结构。'],
 body:[`# construction|Where does the junction touch the sheath?
The thermocouple letter identifies the alloy pair. The junction style tells you whether the weld between the two wires touches the protective tube. With the same sheath diameter, moving the weld away from the metal tip adds a thermal barrier. [1]
@ tips|Three tip constructions. The dot marks the measuring junction. The gap in the middle probe represents electrical insulation. [1]
|Tip|Electrical contact|Trade-off
|Grounded|Weld bonded to sheath|Short thermal path, possible ground loop
|Ungrounded|Weld insulated from sheath|Less electrical coupling, usually more lag
|Exposed|Bare weld touches the medium|Low thermal mass, little protection
# loop|When can a ground loop affect the reading?
Imagine a steel platen bonded to the machine frame. A grounded probe connects its measuring circuit to the platen. If the input also provides a path to earth, a potential difference between those points can drive current through the loop. A floating or isolated input can behave differently. Check the input's common-mode range and its channel-to-channel isolation. [1]
@ loop|Possible loop with a grounded tip and an earth-referenced input. An insulated tip breaks the connection at the sheath. [1]
An ungrounded tip does not give the instrument a certified isolation rating. Leave protective earth intact. When several probes share a non-isolated module, check the manual for allowable sensor connections before specifying the tips.
# response|Compare response times on the same basis
Suppose a test bath steps from 20 to 80 °C. A t63 measurement stops at 57.8 °C, while t90 stops at 74 °C. The same probe will give two different times. Compare the same percentage, sheath diameter, medium, flow and insertion depth. A water-bath result cannot predict a still-air response.
# faq|Common questions
? Does a thermocouple need to be grounded?
No. The Seebeck voltage comes from the temperature distribution along two conductors. The instrument may require a bias path for a floating input. Follow its wiring diagram. [1]
? Which tip should I use in a moving air stream?
An exposed weld is a candidate in clean, nonconductive air if it can withstand the flow. In an abrasive or corrosive stream, choose a protected construction compatible with the medium. [1]
? Why would both probes show the same offset?
A shared reference sensor or input setting can affect both probes. Check the {cold-junction-compensation|cold junction correction} before attributing a common offset to the tip style.`,
`# construction|测量端与护套在哪里接触？
热电偶分度号决定合金组合，测量端结构决定两根偶丝的焊点是否接触保护管。护套外径相同时，焊点与金属端部之间多一层绝缘材料，传热路径也会改变。[1]
@ tips|三种探头结构。圆点代表测量端，中间探头的焊点与护套之间填有绝缘材料。[1]
|结构|电气接触|主要取舍
|接地式|焊点与护套相连|传热路径短，可能形成地环路
|绝缘式|焊点与护套绝缘|减少电气耦合，通常响应较慢
|露端式|裸露焊点接触介质|热容量小，机械防护少
# loop|地环路怎样影响读数？
假设一块钢制热板与机架相连。接地式探头将测量回路连到热板。如果仪表输入也有对地通路，两处的电位差就可能在回路中产生电流。浮地输入或隔离输入的表现可能不同。需核对仪表允许的共模电压范围和通道间隔离情况。[1]
@ loop|测量端接地且仪表输入对地有通路时，可能形成图示回路。绝缘式测量端可断开焊点与护套之间的连接。[1]
端部绝缘不能证明仪表达到某个安全隔离等级。保护接地必须保留。多个测点共用非隔离模块时，先查说明书确认允许的连接方式，再选端部结构。
# response|响应时间要按相同条件比较
假设试验槽温度从 20 °C 阶跃到 80 °C。测 t63 时，以探头达到 57.8 °C 为终点，测 t90 则要等到 74 °C。同一支探头由此得到两种时间。比较时应统一比例、外径、介质、流速和插入深度。水浴结果不能直接套用到静止空气。
# faq|常见问题
? 热电偶一定要接地吗？
不需要。塞贝克电压来自两根导体上的温度分布。浮地测量时，仪表可能需要偏置电流通路，应按输入模块接线图配置。[1]
? 气流测温用哪一种？
在洁净、不导电的空气中，如果焊点能承受气流冲击，可以考虑露端式。存在磨蚀或腐蚀时，应选与介质相容的保护结构。[1]
? 两种探头为什么都有相同偏差？
共用的参考端传感器或输入设置可能同时影响两支探头。可先核对{cold-junction-compensation|冷端补偿}，再判断问题是否来自测量端结构。`]
},
{
 slug:'tubular-heater-cold-ends',img:4,subject:1,kind:2,refs:['H','E'],tool:'calculators#watt-density',tags:'unheated length terminal pin bend active heating zone cold section 冷端 冷段 弯管 长度',
 title:['Where does the heated length of a tubular element start?','加热管的有效发热长度从哪里起算？'],
 intro:['The active length follows the resistance coil inside the sheath. The straight distance between terminals and the overall outside dimensions of a bent heater cannot tell you where the coil begins.','有效发热长度沿护套内的电阻丝发热段计算。单靠端子间的直线距离和弯管外形尺寸，无法判断电阻丝从哪里开始发热。'],
 body:[`# Read the three dimensions
A typical tubular element has a resistance coil joined to terminal pins and surrounded by compacted insulating powder. A drawing may give overall length including terminals, sheath length without protruding terminals, and heated length between cold sections. For a simple two-ended element, use the last of these for surface loading. [1]
# A U-bend example
Suppose a drawing shows two 250 mm straight sheath legs and a semicircle of 30 mm centerline radius. The developed sheath length is 500 + π × 30, or 594.25 mm. If each end contains 40 mm of unheated sheath and the whole bend is active, the active length is 514.25 mm.
= L = 2 × 250 + π × 30 − 2 × 40 = 514.25 mm
# What to confirm before ordering
Ask the supplier to mark where each cold section ends and whether the bend has uniform loading. A cold section can still conduct heat from the coil. Specify the terminal environment and seal rating separately. If the drawing has several heating zones, calculate each zone from its own power and heated area. [2]`,
`# 读懂三种长度
典型加热管中，电阻丝与引出棒相接，周围填有压实的绝缘粉末。图纸可能同时标有含端子的总长、不含突出端子的护套长度，以及两冷段之间的发热长度。普通双端管计算表面负荷时采用最后一个尺寸。[1]
# U 形管算例
假设图纸给出两段各 250 mm 的直管，半圆弯的中心线半径为 30 mm。护套展开长为 500 + π × 30，即 594.25 mm。若每端冷段长 40 mm 且整个弯段发热，有效发热长度就是 514.25 mm。
= L = 2 × 250 + π × 30 − 2 × 40 = 514.25 mm
# 订货前确认什么
请供应商在图纸上标出每个冷段的终点，确认弯段负荷是否均匀。冷段仍可从发热区导热，所以还要单独确认端子环境和密封件耐温。图纸若有多个发热区，应按各区自身的功率和面积分别计算。[2]`]
},
{
 slug:'cold-junction-compensation',img:3,subject:0,kind:1,refs:['TI','M'],tool:'calculators#cold-junction',tags:'cold junction compensation cjc reference temperature mV voltage 冷端补偿 参考端 毫伏',
 title:['Cold junction compensation with a Type K example','用 K 型算例理解热电偶冷端补偿'],
 intro:['Cold junction compensation accounts for the temperature where thermocouple wires meet the measuring instrument. Convert the terminal temperature to its equivalent voltage, add the measured voltage, then use the same type’s curve to find the hot junction temperature.','冷端补偿要考虑热电偶导线与测量仪表相接处的温度。将端子温度换算为对应热电势，加上实测电压，再用相同分度号的曲线反查测量端温度。'],
 body:[`# Why the terminal matters
The instrument measures the difference between two thermoelectric potentials. A table normally takes the reference junction as 0 °C. When both lead transitions are at a known common temperature, their equivalent voltage can be restored mathematically. [1]
= E(hot, 0) = V(measured) + E(reference, 0)
# A 25 °C terminal block
At 25 °C, the Type K reference voltage is approximately 1.000 mV. A measured difference of 3.096 mV therefore corresponds to 4.096 mV at a 0 °C reference, or about 100 °C. These values are rounded to the nearest microvolt. [2]
# Two checks for a drifting reading
If an instrument already displays a compensated temperature, applying compensation again introduces an error. If the two terminal transitions sit at different temperatures, a single ambient sensor may not represent either one well. Check where the reference sensor sits relative to the terminals and nearby heat sources before adjusting calibration. [1]`,
`# 为什么端子温度很重要
仪表测得的是两端热电势的差值。分度表通常以 0 °C 为参考端。当两根导线的转换接点处于相同的已知温度时，可以用计算方法把对应电压补回去。[1]
= E(测量端, 0) = 实测电压 + E(参考端, 0)
# 端子排为 25 °C 的例子
K 型在 25 °C 时的参考热电势约为 1.000 mV。若实测差值为 3.096 mV，补偿后得到以 0 °C 为参考的 4.096 mV，对应约 100 °C。此处电压四舍五入到微伏。[2]
# 读数漂移先查两件事
若仪表已经显示补偿后的温度，重复补偿会引入误差。若两个接线端温度不同，单个环境温度传感器可能无法代表任一接点。调整校准值之前，先查看参考传感器与端子、附近热源的相对位置。[1]`]
},
{
 slug:'heater-sheath-materials',img:5,subject:1,kind:0,refs:['S','H'],tool:'calculators#watt-density',tags:'steel copper stainless corrosion alloy material scale chemistry 护套 不锈钢 铜 材料 腐蚀',
 title:['Choosing a sheath material for an immersion heater','浸入式加热管的护套材料怎么选？'],
 intro:['Choose a sheath against the actual fluid, the local surface temperature and the cleaning cycle. A label such as “water” leaves out mineral content, contaminants, flow and the chemistry of any wash solution.','选择护套要同时考虑实际液体、局部表面温度和清洗周期。仅写“水”会遗漏矿物质含量、污染物、流速和清洗液成分。'],
 body:[`# Build a fluid profile
List the fluid composition and concentration range, contaminants, operating temperature and any change in aeration. Include every cleaning and rinse fluid that will contact the heater. Material guides depend on assumptions about these variables. [1]
# Why two tanks can behave differently
A recirculating tank and a stagnant tank can have identical bulk temperatures. Different flow past the sheath changes heat transfer. Scale can add thermal resistance and increase the temperature at the heater even while the bulk reading stays stable. [2]
# A short specification to send a supplier
|Field|Information to include
|Fluid|Composition, concentration, pH and contaminants
|Operation|Temperature range, flow and duty cycle
|Surface|Active area, power and expected deposits
|Compatibility|Tank alloy, cleaning chemistry and rinse interval
Ask for a written review of each candidate grade against both normal operation and cleaning. If composition varies, define the limits of that variation in the request. A generic material name alone cannot establish corrosion life. [1]`,
`# 先描述接触介质
列明液体成分和浓度范围、污染物、工作温度以及曝气程度的变化。所有会接触加热管的清洗液与漂洗液都应列入。材料选型表的适用性取决于这些条件。[1]
# 为什么两个水槽表现不同
循环水槽与静止水槽的主体温度可能完全相同，但流经护套的速度不同，换热情况也不同。水垢会增加热阻，导致主体温度稳定时，发热体局部温度仍然升高。[2]
# 发给供应商的工况清单
|项目|建议提供的信息
|介质|成分、浓度、pH 与污染物
|运行|温度范围、流量与通断周期
|表面|有效面积、功率与预计沉积物
|相容性|槽体合金、清洗剂成分和漂洗周期
请供应商分别核对候选牌号在工作和清洗状态下的相容性。若溶液组成会变化，询价时写明变化范围。仅凭材料通用名称无法判断抗腐蚀寿命。[1]`]
},
{
 slug:'thermocouple-millivolts',img:6,subject:0,kind:2,refs:['TI','M'],tool:'calculators#cold-junction',tags:'what is a thermocouple how do thermocouples work used for seebeck principle emf voltage sensitivity output millivolt 原理 塞贝克效应 热电势 灵敏度 工作原理',
 alt:['Two thermocouple wires joined at a bead','两根热电偶丝连接形成焊点'],
 title:['What is a thermocouple and how does it work?','什么是热电偶？它如何测量温度？'],
 intro:['A thermocouple is a temperature sensor made of two different conductors joined at one end. A temperature gradient along the conductors produces a small voltage through the Seebeck effect. The instrument needs both that voltage and the terminal temperature to determine the temperature at the tip.','热电偶是由两根不同导体在一端连接而成的温度传感器。沿导体的温度梯度通过塞贝克效应产生微小电压。仪表要同时知道这个电压和端子温度，才能算出测量端温度。'],
 body:[`# signal|What the meter actually measures
Follow the two wires from the weld to the input terminals. The wires develop different voltages along the same temperature gradient. The meter reads the difference. For homogeneous wires and two terminals at one known temperature, the measurement can be expressed with a single reference function E for the chosen type. [1]
@ meter|Type K at 100 °C with both copper transitions at 25 °C. The meter shows the raw voltage before compensation. [1][2]
= V = E(Tₘ) − E(Tᵣ)
Tₘ is the measuring junction temperature and Tᵣ is the reference temperature. E is tabulated relative to 0 °C. Add E(Tᵣ) to V before looking up the tip temperature. See the {cold-junction-compensation|25 °C terminal example} for the steps. [1]
# output|How many millivolts should a thermocouple produce?
Consider four ideal Type K circuits. The voltages below use the NIST reference function and are rounded to 0.001 mV. The two 100 °C temperature differences give different readings because the curve is nonlinear. [2]
|Tip|Terminals|Raw voltage
|80 °C|80 °C|0.000 mV
|100 °C|25 °C|3.096 mV
|100 °C|0 °C|4.096 mV
|200 °C|100 °C|4.042 mV
Using 4.096 mV per 100 °C as a fixed multiplier would predict 8.192 mV at 200 °C with a 0 °C reference. The curve gives 8.138 mV. A sensitivity in µV/°C describes a local slope. For a wider span use the {type-k-thermocouple|Type K table} or the curve for your actual alloy pair. [2]
# faq|Common questions
? Does zero millivolts mean zero degrees?
No. Both ends can be at 80 °C and the ideal net voltage is still zero. The reading alone cannot establish the temperature or confirm the sensor is healthy.
? What is a thermocouple used for?
Examples include a furnace probe, a refrigerated test chamber and a heated mold. Match the alloy pair to the instrument and the {thermocouple-junction-types|tip construction} to the electrical and mechanical environment.
? Does it need a power supply?
The sensing pair generates its own voltage. A display, transmitter or data acquisition module still needs power to process it. [1]`,
`# signal|仪表实际测量的是什么？
从测量端焊点沿两根偶丝看到输入端子。两根偶丝处于相同温度梯度下，产生的热电势各不相同，电压表读到两者的差值。对于均质偶丝，当两个输入端子处于同一已知温度时，可以用该分度号的参考函数 E 表示读数。[1]
@ meter|K 型测量端为 100 °C，两处转接铜线的位置均为 25 °C。仪表显示补偿前的原始电压。[1][2]
= V = E(Tₘ) − E(Tᵣ)
Tₘ 代表测量端温度，Tᵣ 代表参考端温度。E 以 0 °C 为参考端。先将 E(Tᵣ) 加回 V，再查表得到测量端温度。具体步骤见{cold-junction-compensation|端子温度为 25 °C 的补偿算例}。[1]
# output|热电偶应该输出多少毫伏？
以下四组理想 K 型回路均按 NIST 参考函数计算，结果保留至 0.001 mV。最后两组温差同为 100 °C，但由于曲线非线性，读数有所差异。[2]
|测量端|端子温度|原始电压
|80 °C|80 °C|0.000 mV
|100 °C|25 °C|3.096 mV
|100 °C|0 °C|4.096 mV
|200 °C|100 °C|4.042 mV
如果固定按每 100 °C 对应 4.096 mV 计算，参考端为 0 °C 时，200 °C 的预测值是 8.192 mV。分度表给出的结果是 8.138 mV。以 µV/°C 表示的灵敏度只描述局部斜率。大温区换算应使用{type-k-thermocouple|K 型分度数据}或实际合金组合对应的曲线。[2]
# faq|常见问题
? 电压为零就代表零摄氏度吗？
不一定。两端都是 80 °C 时，理想净电压也为零。单靠这一读数既无法确定温度，也无法确认传感器完好。
? 热电偶用于哪些场景？
常见场景包括炉温测量、低温试验箱及加热模具。合金组合应匹配仪表，{thermocouple-junction-types|端部结构}则要适应现场的电气和机械环境。
? 热电偶需要供电吗？
偶丝本身即可产生电压。显示仪、变送器或数据采集模块处理信号时仍需供电。[1]`]
},
{
 slug:'immersion-heater-sizing',img:7,subject:1,kind:1,refs:['Q','H'],tool:'calculators#heat-up',tags:'heat up sizing tank liquid water mass energy specific heat kW power heating time 水箱 升温 功率 计算 比热容',
 title:['Estimating heater power for a liquid tank','如何估算液体储罐的升温功率？'],
 intro:['For a first estimate, multiply liquid mass by specific heat and temperature rise, then divide by heat-up time. Heating 20 kg of water by 40 °C in 30 minutes requires about 1.86 kW for the water alone.','初步估算时，将液体质量、比热容及温升相乘，再除以升温时间。让 20 kg 水在 30 分钟内升高 40 °C，仅加热水就需要约 1.86 kW。'],
 body:[`# Specify time and units
For a single liquid with approximately constant specific heat and no phase change, enter mass in kg, specific heat in kJ/(kg·K), temperature rise in °C and time in seconds. The result is in kW. [1]
= P = m × c × ΔT / t
Taking 4.18 kJ/(kg·K) as an illustrative water value gives 20 × 4.18 × 40 = 3344 kJ. Divide by 1,800 seconds to obtain 1.858 kW. Halving the time doubles this part of the power requirement.
# Include the tank and losses
If a 5 kg tank has an assumed specific heat of 0.50 kJ/(kg·K) and rises by the same 40 °C, add 100 kJ. The combined ideal load becomes 1.91 kW before accounting for wall losses, evaporation, fixtures or replenishment. These are illustrative inputs. [1]
# Check sustained operation separately
Estimate the power needed to maintain the setpoint at the highest expected throughput. Compare that with the full start-up requirement, then confirm the element surface loading, minimum liquid level and independent overtemperature protection with the equipment designer. [1][2]`,
`# 统一时间和单位
对于比热容近似恒定且无相变的单一液体，质量取 kg，比热容取 kJ/(kg·K)，温升取 °C，时间取秒，所得功率单位为 kW。[1]
= P = m × c × ΔT / t
举例取水的比热容为 4.18 kJ/(kg·K)，得到 20 × 4.18 × 40 = 3344 kJ。除以 1,800 秒即为 1.858 kW。若把升温时间减半，这部分功率需求就会翻倍。
# 加上容器与散热
若槽体质量为 5 kg，假设比热容为 0.50 kJ/(kg·K)，同样升高 40 °C，就要额外计入 100 kJ。此时总理想负荷为 1.91 kW，尚未考虑槽壁散热、蒸发、夹具和补液。以上为演示参数。[1]
# 单独核算维持温度的工况
估算最大预期处理量下维持设定温度所需的功率，并与完整的启动需求比较。再与设备设计方确认元件表面负荷、最低液位及独立超温保护。[1][2]`]
},
{
 slug:'type-k-thermocouple',img:8,subject:0,kind:2,refs:['M','IEC','TI','TESTO'],tool:'reference-tables',tags:'K type temperature thermocouple accuracy tolerance class 1 2 output chart voltage sensor probe nickel K型 热电偶 误差 允差 等级 精度 温度范围 毫伏表',
 alt:['Yellow thermocouple plug and braided lead','黄色热电偶插头与编织护套引线'],
 title:['Type K thermocouple range, accuracy and millivolt chart','K 型热电偶的量程、精度和毫伏分度表'],
 intro:['The NIST Type K reference function covers −270 to 1,372 °C. A finished probe can have a much narrower rating. For example, Testo specifies −60 to 800 °C for its 0602 2693 probe. At 100 °C, an ideal Type K pair produces 4.096 mV with a 0 °C reference.','NIST 的 K 型热电偶参考函数覆盖 −270 至 1,372 °C。成品探头的额定范围可能窄得多，例如德图 0602 2693 的标称量程是 −60 至 800 °C。参考端为 0 °C 时，理想 K 型偶在 100 °C 下输出 4.096 mV。'],
 body:[`# limits|Which temperature range applies?
A Type K thermocouple pairs a nickel-chromium positive leg with a nickel-aluminum negative leg. The letter selects the voltage curve. It does not specify the insulation, protection tube, transition seal or cable. [1][3]
@ range|The Testo example is one assembly. At 900 °C the reference curve is still defined, but this particular probe is outside its specified measuring range. [1][4]
Before selecting a probe, check the continuous and short-duration ratings for each part in its actual location. A hot junction in a furnace and a cable outside the furnace see very different temperatures. Check the input module's range separately.
# chart|Type K millivolts at a 0 °C reference
These selected ITS-90 values come from NIST Monograph 175, chapter 7. They are rounded to the nearest microvolt. The Fahrenheit column represents the same measuring temperatures, with the reference held at 32 °F. [1]
|Tip (°C)|Tip (°F)|Output (mV)
|−200|−328|−5.891
|−100|−148|−3.554
|0|32|0.000
|100|212|4.096
|200|392|8.138
|400|752|16.397
|500|932|20.644
|800|1,472|33.275
|1,000|1,832|41.276
|1,200|2,192|48.838
|1,372|2,501.6|54.886
# accuracy|How accurate is a Type K thermocouple?
A tolerance class limits permissible initial deviation over a stated interval. For the positive temperatures below, TI's Table 1-4 gives the larger of 1.5 °C and 0.004 times temperature in °C for Class 1, or 2.5 °C and 0.0075 times temperature for Class 2. Confirm the specified standard and grade on the order. [2][3]
|Temperature|Class 1|Class 2
|100 °C|±1.5 °C|±2.5 °C
|500 °C|±2.0 °C|±3.75 °C
|800 °C|±3.2 °C|±6.0 °C
At 500 °C the Class 1 percentage term gives 2.0 °C, so it governs. A process needing ±2 °C overall would have no worst-case allowance left for the instrument, {cold-junction-compensation|reference sensor}, cable or installation. Check calibration and drift before assigning a system accuracy.
# faq|Common questions
? Are all Type K probes interchangeable?
They share a nominal curve. Check junction style, temperature rating, immersion depth, polarity and connector compatibility. A Type K plug alone cannot establish those limits.
? Can a Type K probe replace a Type J?
Only if the whole measurement chain supports the change. At 100 °C and a 0 °C reference, Type J gives 5.269 mV. See the {type-k-j-t-thermocouples|K, J and T comparison}. [1]
? Why does my meter show 3.096 mV at 100 °C?
With the terminals at 25 °C, their Type K equivalent is about 1.000 mV. The raw reading is the difference. Use the {thermocouple-millivolts|voltage examples} to distinguish raw and corrected readings. [1][3]`,
`# limits|应该看哪一个温度范围？
K 型热电偶正极为镍铬合金，负极为镍铝系合金。分度号决定电压曲线，绝缘层、保护管、过渡密封和电缆的耐温需要另外确认。[1][3]
@ range|图中德图探头仅为一个型号示例。900 °C 仍可查到分度数据，却已超出这支探头的额定测量范围。[1][4]
选型时，按各部件所在位置分别确认长期与短时额定温度。炉内焊点和炉外电缆承受的温度可能相差很大，仪表输入模块的量程也要单独核对。
# chart|参考端为 0 °C 的 K 型毫伏分度表
下表按 NIST 第 175 号专著第 7 章的 ITS-90 参考函数计算，取至最接近的微伏。华氏列与摄氏列表示同一测量端温度，参考端保持在 32 °F。[1]
|测量端 (°C)|测量端 (°F)|输出 (mV)
|−200|−328|−5.891
|−100|−148|−3.554
|0|32|0.000
|100|212|4.096
|200|392|8.138
|400|752|16.397
|500|932|20.644
|800|1,472|33.275
|1,000|1,832|41.276
|1,200|2,192|48.838
|1,372|2,501.6|54.886
# accuracy|K 型热电偶的精度是多少？
允差等级限定指定温区内的初始允许偏差。按 TI 表 1-4，在下列正温测点，1 级取 1.5 °C 和摄氏温度乘以 0.004 中的较大值，2 级取 2.5 °C 和摄氏温度乘以 0.0075 中的较大值。订货时应核对采用的标准和等级。[2][3]
|温度|1 级|2 级
|100 °C|±1.5 °C|±2.5 °C
|500 °C|±2.0 °C|±3.75 °C
|800 °C|±3.2 °C|±6.0 °C
在 500 °C 时，1 级的比例项为 2.0 °C，取该值。若工艺要求整套系统控制在 ±2 °C 以内，按最坏情况估算，仪表、{cold-junction-compensation|参考端传感器}、电缆和安装偏差已没有余量。评估系统精度还应考虑校准结果和漂移。
# faq|常见问题
? 所有 K 型探头都能互换吗？
它们共用一条标称分度曲线。替换前还要检查测量端形式、额定温度、浸入深度、极性与连接器匹配性。单看 K 型插头无法确认这些条件。
? K 型可以替代 J 型吗？
整条测量链支持变更时才可以。参考端为 0 °C 时，J 型在 100 °C 下输出 5.269 mV，详见{type-k-j-t-thermocouples|K、J、T 型对比}。[1]
? 为什么测量端为 100 °C 时只读到 3.096 mV？
若端子处于 25 °C，对应的 K 型热电势约为 1.000 mV，原始读数是两端电势差。可对照{thermocouple-millivolts|毫伏算例}区分补偿前后的读数。[1][3]`]
},
{
 slug:'immersion-heater',img:9,subject:1,kind:0,refs:['H','PL','FL','OT','LV','Q'],tool:'calculators#heat-up',tags:'what is an immersion heater how does work electric industrial water oil liquid tank heating flange screw plug over the side 浸入式加热器 浸入式加热管 法兰 螺纹 水箱 加热原理',
 alt:['Tubular immersion elements mounted on a circular flange','安装在圆形法兰上的管状浸入式元件'],
 title:['What is an immersion heater and how does it work?','什么是浸入式加热器？它如何工作？'],
 intro:['An electric immersion heater transfers heat directly to a fluid through the outside of a heated element. In a common tubular design, an insulated resistance coil heats a metal sheath. The liquid touches the sheath while the coil stays electrically separated from the liquid.','电浸入式加热器通过发热元件的外表面直接向流体传热。常见管状结构中，电阻丝发热并将热量传至金属护套。液体与护套接触，电阻丝与液体之间保持电气绝缘。'],
 body:[`# operation|Follow the heat from wire to water
Current heats a resistance coil inside a metal tube. Compacted magnesium oxide conducts heat to the tube and electrically insulates the coil. The liquid carries heat away from the sheath by natural or forced convection. A domestic hot-water cylinder and an industrial process tank can use this same principle, but their connection, pressure and control requirements differ. [1][2]
@ tank|Side-entry liquid heater, shown schematically. The active portion stays below the lowest operating liquid level and above sediment. [5]
For a liquid-service element, the lowest level during draining, pumping or agitation matters more than the normal fill line. Exposing an active section to air can overheat it even when the measured bulk liquid is cool. Check the manufacturer's required coverage, low-level protection and independent high-temperature limit. [5]
# mounting|Three ways to mount an industrial immersion heater
|Mount|Typical reason to choose it|Check first
|Screw plug|A threaded tank coupling is available|Thread, sealing and removal space
|Flange|A mating flange accepts an element bundle|Pressure and temperature ratings, gasket and withdrawal length
|Over the side|An open tank has top access|Support, clearances and lowest liquid level
A flange alone does not establish a pressure rating. Check the complete assembly against the tank design. Top-entry designs may also need extra clearance for a lid or agitator. [2][3][4]
# sizing|How much power does a water tank need?
Suppose a batch contains 50 kg of water at 20 °C. To reach 60 °C in 30 minutes, take the specific heat as 4.18 kJ/(kg·K) and ignore tank mass and losses for the first estimate. [6]
= 50 × 4.18 × 40 ÷ 1,800 = 4.64 kW
A 5 kW heater would leave about 0.36 kW for everything else. If the tank and losses require another 0.60 kW on average, the target needs about 5.24 kW. Check the {immersion-heater-sizing|start-up and holding loads} separately. These are illustrative loads, not a product rating.
# faq|Common questions
? Can a water heater be used for oil?
Do not assume the same element is suitable. Oil viscosity, flow, permissible film temperature and {heater-sheath-materials|sheath compatibility} affect the choice. Verify the allowable {tubular-heater-watt-density|surface watt density} for the specific fluid. [2][3]
? Why can a submerged heater still overheat?
Scale or sludge can impede heat transfer. A sensor in the tank measures the bulk fluid, which can be much cooler than the covered section of sheath. [2][5]
? Is an immersion heater the same as a tubular heater?
Immersion describes how the heater contacts the fluid. Tubular describes its construction. Tubular elements also heat air and solid parts. [1]`,
`# operation|热量怎样从电阻丝传到水里？
电流通过金属管内的电阻丝产生热量。压实的氧化镁将热量传给护套，同时使电阻丝与护套绝缘。液体通过自然或强制对流带走热量。家用储水罐与工业工艺槽可以采用同样的原理，但接口、压力和控制要求各不相同。[1][2]
@ tank|侧装液体加热器示意图。有效发热段应位于最低工作液位以下、沉积层以上。[5]
液用元件选型时，应关注放液、抽送或搅拌过程中的最低液位。即使主体液温仍很低，露出水面的发热段也可能过热。应核对制造商规定的浸没深度、低液位保护和独立超温限制要求。[5]
# mounting|工业浸入式加热器的三种安装方式
|安装方式|典型选择理由|首先核对
|螺纹式|槽壁已有螺纹接头|螺纹、密封及拆卸空间
|法兰式|设备有匹配的管束安装法兰|温压等级、垫片和抽出长度
|槽边挂入式|敞口槽顶部可以进入|支撑、间距与最低液位
仅凭法兰形式无法确定耐压等级，需按储罐设计核对总成。顶部装入时还应为盖板或搅拌器留出空间。[2][3][4]
# sizing|一个水箱需要多大功率？
假设水箱中有 50 kg 水，初温 20 °C，目标是 30 分钟内升至 60 °C。取水的比热容为 4.18 kJ/(kg·K)，初算暂不考虑容器吸热和散热。[6]
= 50 × 4.18 × 40 ÷ 1,800 = 4.64 kW
若使用 5 kW 加热器，留给其他热负荷的功率约为 0.36 kW。如果容器吸热与热损失平均还需要 0.60 kW，目标总功率约为 5.24 kW。还需分别核算{immersion-heater-sizing|启动和保温负荷}。这些数据仅用于演示计算。
# faq|常见问题
? 水用加热管能直接加热油吗？
要重新核对。油的黏度、流动性、允许油膜温度以及{heater-sheath-materials|护套相容性}都会影响选型，还要核对该介质允许的{tubular-heater-watt-density|表面功率密度}。[2][3]
? 加热管浸在水里为什么还会过热？
水垢和污泥会阻碍传热。槽内传感器测到的是主体液温，可能比被沉积物覆盖部位的护套温度低很多。[2][5]
? 浸入式加热器和管状加热器是一回事吗？
浸入式描述加热器与流体的接触方式，管状描述元件结构。管状元件也能用于加热空气或固体零件。[1]`]
},
{
 slug:'thermocouple-extension-wire',img:10,subject:0,kind:0,refs:['IEC3','WIRE','TI','M'],tool:'calculators#cold-junction',tags:'how to extend connect wire thermocouple wiring cable extension compensating connector polarity KX copper splice terminal 延长 导线 补偿导线 热电偶线 补偿线 接线 极性 铜线',
 alt:['Two pairs of insulated conductors in extension cables','两组带绝缘层的延长线芯'],
 title:['How to extend thermocouple wire without shifting the reference junction','热电偶怎样延长接线，才能保持参考端位置？'],
 intro:['Use a compatible pair of extension or compensating conductors from the probe to the instrument’s reference terminals. Match the thermocouple type, preserve polarity and check the temperature limits at both ends of the cable. For Type K, KX is a common extension designation.','从探头到仪表参考端，应使用匹配的延长型或补偿型导线。核对分度号、保持极性一致，并检查电缆两端的温度是否符合规格。K 型热电偶常用的延长型导线标记为 KX。'],
 body:[`# cable|Which wire belongs in each part of the circuit?
The instrument compensates for the transition from the thermocouple circuit to its copper input. Keep the two transition points at the temperature measured by the reference sensor. A junction box at a different temperature can cause an offset if the cable changes to copper there. [1][3]
@ cable|Ideal Type K circuit with a 50 °C splice and 25 °C input. The colors distinguish paths and do not specify an insulation standard. [2][3]
|Conductor pair|Function|Selection check
|Thermocouple grade|Forms the sensing junction|Alloy pair and service range
|Extension grade, such as KX|Extends the matching pair to the input|Cable tolerance and insulation rating
|Compensating cable|Uses substitute alloys with a specified EMF match|Exact type and permitted temperature interval
IEC 60584-3 covers identification and manufacturing tolerances for extension and compensating cables within its scope. A jacket can impose a lower limit than the conductor pair. For example, Tempco lists 105 °C insulation for its PVC KX model TCWR-1026. This is a cable limit, independent of the {type-k-thermocouple|Type K reference range}. [1][2]
# copper|What happens if I extend a Type K probe with copper?
Assume an ideal tip at 100 °C, both splices at 50 °C and both instrument terminals at 25 °C. With matched KX, the raw voltage is approximately 4.096 − 1.000 = 3.096 mV. Now replace the whole extension run with ordinary copper. The reference transitions move to the 50 °C box. [3][4]
|Quantity|Matched KX|Copper pair
|Raw reading|3.096 mV|2.073 mV
|Instrument adds at 25 °C|1.000 mV|1.000 mV
|Corrected result|4.096 mV|3.073 mV
The copper run leaves a deficit of about 1.023 mV. The instrument compensates for 25 °C while the transitions are at 50 °C. If the box and terminals happen to be at the same temperature during a bench check, the error can disappear and then return in service. [3][4]
# faq|Common questions
? How do I check a connection before commissioning?
Trace the positive and negative legs through every connector. Match the cable markings and pin alloys to the probe, confirm the input type and locate the {cold-junction-compensation|reference sensor}. Confirm readings at a known temperature with the junction box at a representative operating temperature. [1][2]
? Which Type K extension wire is positive?
On the ANSI KX example in Tempco's catalog, yellow is positive and red is negative. Color systems vary. Verify the manufacturer's legend and terminal markings first. [2]
? How long can the extension be?
Check the instrument's maximum source resistance, the loop resistance for the selected wire gauge and length, and the electrical noise along the route. Cable length alone does not determine accuracy.`,
`# cable|测量回路各段应该用什么线？
仪表要补偿热电偶回路转接到铜输入端时产生的参考端效应。两处转接点都应处于参考端传感器测得的温度。若在温度不同的接线盒就换成铜线，会引入偏差。[1][3]
@ cable|理想 K 型回路，接线盒为 50 °C，仪表端为 25 °C。图中颜色仅区分线路，不代表绝缘层色标。[2][3]
|导体组合|作用|选型检查
|热电偶级偶丝|构成测量端|合金组合与使用温区
|延长型导线，如 KX|将相应合金对延续至输入端|允差与绝缘层耐温
|补偿型导线|用替代合金在规定温区内匹配热电势|具体型号与允许温区
IEC 60584-3 规定了适用范围内延长型和补偿型电缆的标识及制造允差。绝缘层的温度限制可能更低。例如 Tempco 目录中 PVC 绝缘的 KX 型 TCWR-1026 耐温为 105 °C。这个电缆限值应与{type-k-thermocouple|K 型分度范围}分开核对。[1][2]
# copper|用铜线延长 K 型热电偶会怎样？
假设测量端为 100 °C，接线盒内两个接点均为 50 °C，仪表两端子均为 25 °C。用理想匹配的 KX 线时，原始电压约为 4.096 − 1.000 = 3.096 mV。若将整段延长线换成普通铜线，参考端就移到了 50 °C 的接线盒。[3][4]
|项目|匹配的 KX 线|普通铜线
|原始读数|3.096 mV|2.073 mV
|仪表按 25 °C 加回|1.000 mV|1.000 mV
|补偿结果|4.096 mV|3.073 mV
铜线方案的结果少了约 1.023 mV。实际转接点为 50 °C，仪表却按 25 °C 补偿。若台架检查时接线盒和仪表恰好同温，误差可能暂时消失，投入运行后又出现。[3][4]
# faq|常见问题
? 投用前如何核对热电偶接线？
逐段追踪正负两极，核对电缆标记和接插件合金是否与探头匹配，确认输入分度号并找到{cold-junction-compensation|参考端传感器}。让接线盒处于接近实际工况的温度，再用已知温度点核对读数。[1][2]
? K 型延长线哪根是正极？
在 Tempco 目录给出的 ANSI KX 示例中，黄色为正极，红色为负极。不同色标体系有差异，应先查制造商图例和端子标记。[2]
? 热电偶延长线最长可以接多远？
核对仪表允许的最大信号源电阻、线径与长度对应的回路电阻，以及沿线的电气干扰。单靠长度无法判断测量精度。`]
},
{
 slug:'cartridge-heater-mounting',img:11,subject:1,kind:0,refs:['MET','FIT','CA'],tool:'calculators#watt-density',tags:'cartridge heater mounting installation install how to bore hole size tolerance clearance mold die fit watt density 单头加热管 模具 加热棒 孔径 单端 间隙 安装 配合',
 alt:['Cartridge heater beside the machined bore in a metal block','单头加热棒与金属块上的加工孔'],
 title:['Cartridge heater mounting and bore fit','单头加热棒安装与孔径配合怎么算？'],
 intro:['For a cartridge heater in a metal block, calculate the largest diametral clearance by subtracting the smallest heater diameter from the largest bore. Use dimensions on the heated section. The acceptable fit depends on watt density, block temperature and the manufacturer’s data for that heater series.','单头加热棒装入金属块时，最大直径间隙等于最大孔径减去最小棒径。棒径应取发热段尺寸。允许间隙取决于表面功率密度、金属块温度以及对应产品系列的制造商数据。'],
 body:[`# bore|What size hole does a 10 mm cartridge heater need?
A cartridge heater is a cylindrical heating element designed to transfer heat through its sheath. In a mold, the path from that sheath to the bore wall affects the internal wire temperature. Two rods with the same nominal diameter can have different manufacturing tolerances. [1][2]
@ bore|Cross section with an exaggerated gap. The difference between diameters equals the sum of the two opposite gaps along a diameter.
The dimensional table for Tempco's metric Hi-Density series lists 9.93 ± 0.05 mm for the nominal 10 mm size. Assume a drawing calls for a 10.01 ± 0.01 mm bore. This bore is a calculation example, not a recommended machining tolerance. [1]
|Dimension|Smallest|Largest
|Heated sheath|9.88 mm|9.98 mm
|Illustrative bore|10.00 mm|10.02 mm
|Diametral clearance|0.02 mm|0.14 mm
The tightest combination is 10.00 − 9.98 = 0.02 mm. The loosest is 10.02 − 9.88 = 0.14 mm. Use the latter when checking the maximum fit on the manufacturer's chart. Even if the rod were perfectly centered, each radial gap would be only half the diametral clearance. [2]
# load|Check the clearance against the heat load
Consider an illustrative 200 W, 100 mm heater. For the standard Type N termination in Tempco's example, the cold lengths are 9.5 and 6.4 mm. That leaves 84.1 mm of active length. With a representative diameter of 9.93 mm, the mean surface loading is 7.62 W/cm². [2]
= 200 ÷ (π × 0.993 × 8.41) ≈ 7.62 W/cm²
On Figure 1 of the metric guide, locate 0.14 mm on the fit axis. Read across to the applicable block temperature curve, then down to the watt density axis. At the same fit, the 600 °C curve permits less loading than the 400 °C curve. The chart assumes oxidized mild steel with the temperature sensor 12.5 mm from the heater. An aluminum tool requires its own check. [2]
# faq|Common questions
? How should the bore be prepared?
Check the specified diameter, straightness and finish along the full heated section. Tempco recommends reamed holes for close fits and through holes where practical for removal. Check the lead exit and service clearance on the drawing. [3]
? Can I measure the rod at the end?
An unheated end can be smaller after swaging. Use the heated portion and confirm its limits on the drawing. See {tubular-heater-cold-ends|active and unheated lengths} for the distinction. [2]
? What if a larger gap exceeds the chart limit?
Recheck actual dimensions and the {tubular-heater-watt-density|surface loading}. Options to review with the supplier include improving fit, distributing the power over more elements or increasing heated length. [2]`,
`# bore|标称 10 mm 的单头加热棒应该配多大的孔？
单头加热棒是通过护套向外传热的圆柱形加热元件。用于模具时，护套到孔壁之间的传热条件会影响内部电阻丝温度。标称直径相同的两支加热棒，实际制造公差可能不同。[1][2]
@ bore|截面示意图将间隙放大。沿同一直径方向，两侧间隙之和等于孔径与棒径之差。
Tempco 公制 Hi-Density 系列尺寸表中，标称 10 mm 的实际棒径为 9.93 ± 0.05 mm。假设一张图纸要求孔径 10.01 ± 0.01 mm。此处孔径仅为演算假设，不能作为通用加工公差。[1]
|尺寸|最小值|最大值
|发热段护套|9.88 mm|9.98 mm
|示例孔径|10.00 mm|10.02 mm
|直径间隙|0.02 mm|0.14 mm
最紧配合为 10.00 − 9.98 = 0.02 mm。最松配合为 10.02 − 9.88 = 0.14 mm。核对厂商曲线上的最大配合间隙时取后者。即使棒体完全居中，每侧径向间隙也只有直径间隙的一半。[2]
# load|结合热负荷检查配合间隙
假设加热棒功率为 200 W，总长为 100 mm。按 Tempco 算例中的标准 N 型引出结构，两端冷段分别为 9.5 和 6.4 mm，有效发热长度为 84.1 mm。取代表性外径 9.93 mm，平均表面功率密度为 7.62 W/cm²。[2]
= 200 ÷ (π × 0.993 × 8.41) ≈ 7.62 W/cm²
在公制选型指南图 1 的间隙轴上找到 0.14 mm，水平移动到对应的金属块温度曲线，再向下读取功率密度。同一间隙下，600 °C 曲线允许的负荷小于 400 °C 曲线。该图的条件是表面氧化的低碳钢块，测温点距加热棒 12.5 mm。铝模具需要单独校核。[2]
# faq|常见问题
? 安装孔应该怎样加工？
按图纸检查整个发热段对应孔位的直径、直线度和表面质量。Tempco 建议紧密配合时使用铰孔，结构允许时采用通孔以方便拆卸。还应核对引线出口及检修空间。[3]
? 能在棒端测量直径吗？
缩管工艺可能让不发热的端部直径偏小。应根据图纸确认发热段范围，并在发热段测量。可参考{tubular-heater-cold-ends|发热段与冷段的区别}。[2]
? 间隙偏大，超过曲线允许范围时怎么办？
先核对实测尺寸与{tubular-heater-watt-density|表面功率密度}。可与供应商讨论改善配合、增加元件数量以分摊功率，或延长有效发热段。[2]`]
}
]
