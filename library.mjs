export const sources={
 N:['NIST','Temperature Scale Database, SRD 60 · ITS-90','https://its90.nist.gov/'],
 M:['NIST','Monograph 175 · Tables 1.1.1, 6.3.1, 7.3.1 & 9.3.1','https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf'],
 TI:['Texas Instruments','Joseph Wu · A Basic Guide to Thermocouple Measurements, §1.2–1.3','https://www.ti.com/lit/an/sbaa274a/sbaa274a.pdf'],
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
 slug:'thermocouple-junction-types',img:2,subject:0,kind:0,refs:['TI'],tool:'reference-tables',tags:'junctions probe installation response time isolation noise grounded ungrounded exposed 接地 绝缘 露端',
 title:['Grounded vs. ungrounded thermocouple junctions','接地式和绝缘式热电偶有什么区别？'],
 intro:['A grounded junction touches the metal sheath and usually responds faster. An ungrounded junction separates the measuring junction from the sheath, reducing the chance of an unwanted electrical path through the probe.','接地式测量端与金属护套相连，通常响应更快。绝缘式将测量端与护套隔开，减少通过探头形成意外电流路径的可能。'],
 body:[`# Compare three constructions
Junction style and thermocouple letter answer different questions. A Type K probe can have any of the following tip constructions. The response comparison assumes similar dimensions and test conditions. [1]
|Junction|Physical construction|Main trade-off
|Grounded|Junction bonded to sheath|Fast heat transfer, electrical contact
|Ungrounded|Insulation inside sheath|Isolation, usually more lag
|Exposed|Bare junction in medium|Fast response, little physical protection
# A practical decision
For a metal block on a machine with a non-isolated measuring input, first ask whether the sheath and input can sit at different electrical potentials. An insulated junction can interrupt that path. For a clean air transient, the mass of the tip can matter more, making an exposed junction worth testing if the environment permits. [1]
# Comparing response claims
Ask for the time to reach the same percentage of a stated temperature step under matching conditions. Record probe diameter, medium, flow and immersion depth. A response recorded in moving water cannot be transferred directly to still air. Electrical isolation of a sensing tip alone does not establish a system safety rating.`,
`# 比较三种测量端
分度号描述热电特性，端部结构描述热量和电信号的传递路径。K 型探头可以采用下列任一种结构。比较响应速度时，应尽量保持尺寸和测试条件一致。[1]
|测量端|物理结构|主要取舍
|接地式|测量端焊接到护套|传热快，电气连通
|绝缘式|测量端与护套间有绝缘层|电气隔离，通常滞后更大
|露端式|裸露接点接触介质|响应快，机械防护较少
# 按工况判断
金属机台上的测量通道若没有隔离，应先判断护套与输入端是否可能存在电位差。绝缘式测量端有助于切断这一路径。测量洁净空气的瞬态变化时，端部热容量可能更关键，环境允许时可测试露端式。[1]
# 比较响应时间
要求供应商在相同条件下给出达到指定温度阶跃相同比例所需的时间，并记录外径、介质、流速和插入深度。流动水中的响应时间不能直接套用到静止空气。测量端绝缘也无法单独证明整个系统的安全等级。`]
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
 slug:'thermocouple-millivolts',img:6,subject:0,kind:2,refs:['TI','M'],tool:'reference-tables',tags:'seebeck principle emf voltage sensitivity output millivolt thermoelectric 原理 塞贝克效应 热电势 灵敏度',
 title:['Why thermocouples produce millivolts','热电偶为什么能产生毫伏信号？'],
 intro:['A temperature gradient along two dissimilar conductors produces a small net voltage through the Seebeck effect. If both junctions are at the same temperature, an ideal homogeneous thermocouple produces zero net voltage.','两种不同的导体沿长度方向存在温度梯度时，会因塞贝克效应产生微小的净电压。理想、均质热电偶的两端温度相同时，净电压为零。'],
 body:[`# What a zero reading means
With the measuring junction and reference junction both at 80 °C, their contributions cancel. A zero millivolt reading alone therefore cannot identify an absolute temperature. You also need the temperature of the reference connection. [1]
# Why a constant multiplier is approximate
A Type K probe with a 0 °C reference generates 4.096 mV at 100 °C, 8.138 mV at 200 °C and 16.397 mV at 400 °C. The increase from 100 to 200 °C is 4.042 mV, slightly different from the first 100 °C interval. [2]
# Reading a specification
A sensitivity in microvolts per degree describes the local slope of the curve. It is useful for estimating what a small voltage error means near one operating point. For conversion across a broad interval use the reference function for that thermocouple letter and account for terminal temperature. [1]`,
`# 零读数意味着什么
若测量端和参考端均处于 80 °C，两者的热电势相抵。单靠零毫伏读数无法确定绝对温度，还需知道参考端的温度。[1]
# 为什么固定系数只能近似换算
参考端为 0 °C 时，K 型热电偶在 100 °C、200 °C 和 400 °C 分别产生 4.096、8.138 和 16.397 mV。100 至 200 °C 段的增量为 4.042 mV，与前一个 100 °C 区间略有不同。[2]
# 怎样理解规格书
以微伏每摄氏度表示的灵敏度描述曲线在局部的斜率，适合估算某个工作点附近微小电压误差会对应多大温差。跨较宽区间换算时，应使用对应分度号的参考函数并计入端子温度。[1]`]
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
}
]
