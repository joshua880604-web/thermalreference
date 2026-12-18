// Each article keeps section IDs in sync across editions.
export const heaterArticles=[
{
 slug:"nichrome-wire",modified:"2026-12-17",subject:1,visual:"alloyHeat",kind:2,
 refs:["N80","N60","H"],tool:"calculators#wire-resistance",
 tags:"nichrome wire heater resistance alloy NiCr 80 heating element melting point hot cold temperature coefficient 镍铬丝 电热丝 熔点",
 title:["What is nichrome wire? Grades, resistivity and heat","什么是镍铬电阻丝？牌号、电阻率与发热"],
 intro:["Nichrome is a family of nickel–chromium resistance alloys. A current through the wire produces heat. Two wires with the same room-temperature resistance can draw different currents once hot, even with the same applied voltage.","镍铬电阻丝以镍和铬为主要合金成分，电流通过时产生热量。即使两根丝在室温时阻值相同、两端电压相同，升温后的电流也可能不同。"],
 body:[`# grade|Which grade is on the spool?
Look for a grade, bare diameter and resistance per unit length at a stated temperature. The two examples below use Kanthal’s Nikrothal wire data. Other suppliers may use different compositions or tolerances. [1][2]
|Property|Nikrothal 80|Nikrothal 60
|20 °C resistivity (Ω·mm²/m)|1.09|1.11
|Factor at 800 °C|1.04|1.10
|Melting point|1,400 °C|1,390 °C
|Max continuous in air|1,200 °C|1,150 °C
# hot|What happens to a 10 Ω sample?
Take two samples trimmed to 10 Ω at 20 °C. Holding dimensions constant for this estimate, multiply by the resistivity factor at the wire temperature. At 800 °C, the predicted difference is 0.60 Ω. [1][2]
@ alloyHeat|Starting at 10 Ω, the two samples reach an estimated 10.4 Ω and 11.0 Ω at 800 °C. [1][2]
Compare the same samples at fixed voltage and fixed current in the {nichrome-heating-element|hot power example}.
In a {tubular-heater|tubular element}, heat crosses compacted insulation and a sheath. The wire can be considerably hotter than the measured process. Ask for separate wire, sheath and termination limits. [3]
# faq|Common questions
? Can I identify a grade from resistance alone?
No. Length and diameter change the reading. Compare a known sample with the {nichrome-wire-resistance|wire chart} and confirm the material certificate.
? Does wire temperature equal the melting point in normal use?
The continuous air limits in the table are already below melting. Atmosphere, support and service life can reduce the allowable temperature further. [1][2]
? Is Kanthal A-1 a nichrome grade?
It is an iron–chromium–aluminum alloy. See the {kanthal-wire|same-size comparison} before specifying a replacement.`,
`# grade|线轴上标的是哪个牌号？
先核对牌号、裸丝直径和指定温度下的单位长度电阻。下表采用 Kanthal 的 Nikrothal 线材数据，其他厂家的成分或公差可能不同。[1][2]
|参数|Nikrothal 80|Nikrothal 60
|20 °C 电阻率 (Ω·mm²/m)|1.09|1.11
|800 °C 电阻率系数|1.04|1.10
|熔点|1,400 °C|1,390 °C
|空气中最高连续使用温度|1,200 °C|1,150 °C
# hot|10 Ω 样品升温后会怎样？
取两段在 20 °C 均为 10 Ω 的电阻丝。估算时忽略热膨胀，分别乘以丝温对应的电阻率系数。到 800 °C 时两者相差约 0.60 Ω。[1][2]
@ alloyHeat|均从 10 Ω 起算，升至 800 °C 后，估算阻值分别为 10.4 Ω 与 11.0 Ω。[1][2]
在{nichrome-heating-element|热态功率算例}中，可对比这两支样品在恒压和恒流下的表现。
在{tubular-heater|管状加热器}中，热量经过压实绝缘层与护套才能到达介质。丝温可能远高于工艺测温点，应分别核对电阻丝、护套和端子的温限。[3]
# faq|常见问题
? 测一次阻值能确定牌号吗？
不能。长度和直径都会影响读数。可用已知尺寸的样品对照{nichrome-wire-resistance|阻值表}，再核对材质证明。
? 正常工作时丝温能接近熔点吗？
表中空气连续使用上限已低于熔点，气氛、支撑和寿命要求还可能进一步限制工作温度。[1][2]
? Kanthal A-1 也是镍铬丝吗？
它属于铁铬铝合金。更换前可先看{kanthal-wire|相同尺寸下的对比}。`]
},
{
 slug:"nichrome-wire-resistance",modified:"2026-12-17",subject:1,visual:"strandArea",kind:1,
 refs:["N80","N60","A1"],tool:"calculators#wire-resistance",
 tags:"nichrome wire calculator resistance chart resistivity wire ohms per foot meter kanthal a1 NiCr wire diameter 镍铬丝电阻计算器 电阻丝阻值表",
 title:["Nichrome wire resistance chart and calculator","镍铬电阻丝阻值对照表与计算器"],
 intro:["At 20 °C, 0.50 mm Nikrothal 80 measures about 5.551 Ω/m or 1.692 Ω/ft nominally. Two metres give about 11.103 Ω. Select the exact alloy and use the unwound length to estimate a different sample.","20 °C 下，直径 0.50 mm 的 Nikrothal 80 标称阻值约为 5.551 Ω/m 或 1.692 Ω/ft。两米约为 11.103 Ω。估算其他样品时应选定合金牌号并使用展开长度。"],
 body:[`# calculation|Calculate from a measured diameter
For wound wire, calculate the {heating-element-coil|developed coil length} first.
! wire-resistance
For round wire, the electrical cross section A is πd²/4. Use d in millimetres, L in metres and resistivity ρ in Ω·mm²/m. For Nikrothal 80, ρ = 1.09 at 20 °C. [1]
= R = ρL/A = 4ρL/(πd²)
@ strandArea|Nikrothal 80 at 20 °C. Doubling diameter quadruples cross section. With the same alloy and length, resistance falls to one quarter.
# table|Resistance per metre at 20 °C
The NiCr columns represent Nikrothal 80 and 60. The third grade is Kanthal A-1. The CSV covers 0.10 to 2.00 mm in 0.01 mm increments with both Ω/m and Ω/ft. Values are calculated, and listed diameters do not imply stock availability. [1][2][3]
!wire-chart
# check|Why might a sample read high?
If the actual diameter is 0.49 mm instead of 0.50 mm, resistance rises by (0.50/0.49)² − 1 ≈ 4.12%. Check for coating, ovality and short-sample contact resistance before questioning the alloy.
# faq|Common questions
? How do I convert Ω/m to Ω/ft?
Multiply by 0.3048. For a ten-foot sample multiply the per-foot value by ten.
? Which diameter goes into the calculator?
Use the diameter of one bare metal strand. Coil outside diameter describes the winding geometry.
? Can the chart predict hot resistance?
Use the {nichrome-wire|grade-specific temperature factor} at the actual wire temperature to estimate the change. The table alone covers 20 °C.`,
`# calculation|由实测丝径计算
若电热丝已绕成螺旋，先算{heating-element-coil|线圈展开长}。
! wire-resistance
圆丝的导电截面积 A 为 πd²/4。直径 d 用毫米，长度 L 用米，电阻率 ρ 用 Ω·mm²/m。Nikrothal 80 在 20 °C 时的 ρ 为 1.09。[1]
= R = ρL/A = 4ρL/(πd²)
@ strandArea|以 20 °C 的 Nikrothal 80 为例，直径加倍后截面积变为四倍。材料和长度相同时，电阻降至四分之一。
# table|20 °C 每米阻值
两列镍铬牌号分别指 Nikrothal 80 和 60，另一列为 Kanthal A-1。CSV 从 0.10 到 2.00 mm，每隔 0.01 mm 给出 Ω/m 和 Ω/ft。表中均为计算值，所列直径不代表厂家有现货。[1][2][3]
!wire-chart
# check|为什么实测偏高？
实际丝径若从 0.50 mm 变为 0.49 mm，阻值会增加 (0.50/0.49)² − 1 ≈ 4.12%。先检查涂层、椭圆度和短样品接触电阻，再判断材质。
# faq|常见问题
? Ω/m 如何换成 Ω/ft？
每米阻值乘以 0.3048 即得每英尺阻值。十英尺样品再乘以十。
? 应输入哪一个直径？
输入单根裸金属丝的直径。绕组外径只描述线圈的外形。
? 这张表能预测热态阻值吗？
表格只覆盖 20 °C。可按实际丝温查{nichrome-wire|对应牌号的温度系数}估算变化。`]
},
{
 slug:"kanthal-wire",modified:"2026-12-17",subject:1,visual:"alloySwap",kind:0,
 refs:["A1","N80"],tool:"calculators#wire-resistance",
 tags:"kanthal wire a1 kanthal a-1 vs nichrome wire difference resistance FeCrAl NiCr ceramics 铁铬铝电热丝 镍铬丝 区别",
 title:["Kanthal A-1 vs nichrome wire at the same diameter","Kanthal A-1 与镍铬丝，同一线径如何比较？"],
 intro:["Kanthal A-1 is an iron–chromium–aluminum heating alloy. At equal diameter and length its nominal resistance at 20 °C is about 33% higher than Nikrothal 80. At the same voltage that leaves about 75% of the original cold power.","Kanthal A-1 是铁铬铝电热合金。与同直径、同长度的 Nikrothal 80 相比，其 20 °C 标称电阻约高 33%。电压不变时，冷态功率约为原来的 75%。"],
 body:[`# grades|Compare the actual wire grades
|Wire property|A-1|Nikrothal 80
|Family|FeCrAl|NiCr
|ρ at 20 °C (Ω·mm²/m)|1.45|1.09
|Factor at 1,000 °C|1.04|1.05
|Continuous air limit|1,400 °C|1,200 °C
These wire data apply to the named products. A furnace atmosphere, element supports and cycling conditions require their own review. The furnace setpoint alone cannot establish wire temperature. [1][2]
# compare|A replacement that fits but heats differently
@ alloySwap|Equal lengths of 0.50 mm bare wire at 20 °C. Resistance per metre is calculated from each data sheet. [1][2]
At fixed voltage, P = V²/R. The nominal cold power ratio is 1.09/1.45 = 0.752. A 100 W cold reference would become about 75.2 W. The hot operating point will also depend on how heat leaves the surface.
Matching resistance by shortening A-1 would also remove surface area. Have the manufacturer review surface load, {high-temperature-heating-element|thermal expansion} and supports before approving any change.
# faq|Common questions
? Is all Kanthal wire A-1?
Kanthal supplies several alloys including the two compared here. Request the full grade on the order. [1][2]
? Which one gives more ohms per foot?
At equal bare diameter and 20 °C, A-1 does. Use the {nichrome-wire-resistance|diameter table} to check the actual values.
? Does the higher air rating guarantee longer life?
Life also depends on actual metal temperature, atmosphere and mechanical support. Ask for experience in a comparable duty cycle.`,
`# grades|比较具体线材牌号
|线材参数|A-1|Nikrothal 80
|合金类别|铁铬铝|镍铬
|20 °C 电阻率 (Ω·mm²/m)|1.45|1.09
|1,000 °C 电阻率系数|1.04|1.05
|空气连续使用上限|1,400 °C|1,200 °C
数据适用于表中指定线材。需另行评估炉内气氛、元件支撑和冷热循环。只知道炉温设定值无法确定丝温。[1][2]
# compare|尺寸相同，发热为什么不同？
@ alloySwap|两种裸丝均取 0.50 mm，按厂家给出的 20 °C 电阻率计算每米阻值。[1][2]
电压固定时 P = V²/R。冷态功率比为 1.09/1.45 = 0.752。原先冷态为 100 W，替换后约为 75.2 W。热态工作点还取决于表面散热条件。
若缩短 A-1 来匹配电阻，散热面积也随之减小。批准替换前应由厂家复核表面负荷、{high-temperature-heating-element|热膨胀空间}和支撑。
# faq|常见问题
? Kanthal 线材都是 A-1 吗？
Kanthal 有多种合金产品，包括本页对比的两种。订单上应写明完整牌号。[1][2]
? 哪种每英尺的阻值更大？
裸丝直径相同、温度为 20 °C 时，A-1 更大。具体数值见{nichrome-wire-resistance|线径对照表}。
? 空气额定温度更高就更耐用吗？
寿命还取决于实际金属温度、气氛与机械支撑。应索取相近运行周期下的使用记录。`]
},
{
 slug:"heating-element",modified:"2026-12-17",subject:1,visual:"heatPath",kind:2,
 refs:["E","H","CAR","Q"],tool:"calculators#element-resistance",
 tags:"electric heating element how does a heating element work nichrome heating element industrial electric heater types watts energy 加热元件 发热体 原理",
 title:["How does an electric heating element work?","电加热元件如何工作？从电功率到工件温升"],
 intro:["A resistive heating element converts electrical energy to heat. The element rating describes electrical input at a stated voltage. How quickly the product warms depends on its heat capacity, the path from the element and losses to the surroundings.","电阻式加热元件把电能转化为热量。额定功率描述指定电压下的电输入。产品升温速度还取决于自身热容量、传热路径和环境散热。"],
 body:[`# energy|Where does one kilowatt go?
A 1 kW element energized continuously for 10 minutes receives 600 kJ. Suppose a test accounts for 420 kJ in the product and 120 kJ in the fixture. That leaves 60 kJ for losses and any unmeasured storage. Changing the fixture can change the warm-up time even with the same element. [1][4]
@ heatPath|Illustrative energy balance over ten minutes. The fractions describe one batch, not a rated efficiency.
# form|Choose the heat transfer surface
|Application|Typical form|Check first
|Drilled metal block|Cartridge|Bore contact
|Liquid tank|Immersed tube|Level and chemistry
|Forced air|Finned tube|Minimum airflow
|Radiant panel|{ceramic-heating-element|Ceramic emitter} or {quartz-heating-element|quartz cassette}|Exposure time and temperature profile
A {cartridge-heater|cartridge heater} transfers heat through its cylindrical wall into a bore. A formed {tubular-heater|tubular element} can spread the same watts over several passes through a tank. The transfer area changes the local surface load. [2][3]
# faq|Common questions
? How do I estimate the operating resistance?
For one resistive branch use R = V²/P with voltage and power for that branch. See the {heating-element-resistance|element calculator}. [1]
? Does doubling the watts halve the heat-up time?
Only in an ideal fixed-energy comparison with negligible losses. Verify heat transfer and the maximum permissible surface load.
? Is the outer tube the resistor?
In a typical sheathed tube, an internal coil generates heat. Compacted insulation transfers that heat to the outer metal. [2]`,
`# energy|一千瓦的功率去了哪里？
1 kW 元件持续通电 10 分钟，输入能量为 600 kJ。假设试验测得产品吸热 420 kJ、夹具吸热 120 kJ，余下 60 kJ 对应散热及未计入的蓄热。即使元件相同，换夹具也会改变升温时间。[1][4]
@ heatPath|十分钟内的能量分配示例。比例只对应这批工件，不能当作额定效率。
# form|按传热接触面选结构
|工况|常用形式|先核对
|带孔金属块|单头加热管|孔壁接触
|液槽|浸入式加热管|液位及成分
|强制送风|翅片管|最小风量
|辐射面板|{ceramic-heating-element|陶瓷辐射器}或{quartz-heating-element|石英加热盒}|照射时间与温度分布
{cartridge-heater|单头加热管}通过圆柱外壁向安装孔传热。弯制的{tubular-heater|管状元件}可沿槽内多个回程分布同样的功率。传热面积改变局部面负荷。[2][3]
# faq|常见问题
? 如何估算工作电阻？
单支纯电阻元件可按 R = V²/P 估算，电压和功率都应取该支路的数值。见{heating-element-resistance|元件电阻计算器}。[1]
? 加倍功率能让升温时间减半吗？
只有在所需能量固定且损失可忽略的理想条件下才成立。还需核对传热和最大允许面负荷。
? 外管本身就是发热电阻吗？
常规护套式加热管由内部线圈发热，压实的绝缘层把热量传到外管。[2]`]
},
{
 slug:"how-to-test-a-heating-element",subject:1,visual:"coldBand",kind:1,
 refs:["LOCK","MET","LV","E"],tool:"calculators#cold-range",
 tags:"how to test heating element multimeter ohms continuity open circuit cold tolerance resistance 加热管检测 万用表 断路 冷态电阻公差",
 title:["How to test a heating element with a multimeter","如何用万用表检测加热元件的冷态电阻"],
 intro:["A resistance check can reveal an open element or a reading outside the specified cold range. A continuity beep alone cannot verify wattage or insulation. Only qualified personnel should isolate equipment, verify absence of voltage and make measurements.","电阻检查能发现元件断路或冷态阻值超差。仅凭通断蜂鸣声无法确认功率和绝缘。设备隔离、验电和测量应由具备资质的人员执行。"],
 body:[`# isolate|Identify the circuit before interpreting ohms
Follow the site energy isolation procedure, including lockout, stored energy controls and verification of deenergization. A controller set to OFF is insufficient. Never use resistance mode on an energized circuit. Allow the element to cool to the specified temperature. [1]
Use the manufacturer’s diagram to isolate one element from parallel paths. Confirm meter operation and account for lead resistance. Record the temperature, instrument range and terminal pair. Two identical 20 Ω branches in parallel would read 10 Ω together. [4]
# limits|Compare against a cold specification
! cold-range
Tempco lists −5% and +10% resistance tolerance for a metric cartridge series. For an illustrative 20 Ω cold specification with those limits, the interval is 19 to 22 Ω. Confirm the reference temperature and tolerance on your drawing. [2]
@ coldBand|A 21.4 Ω reading lies inside the example interval. The reading gives no information about leakage to the sheath.
# faq|Common questions
? Does OL prove a break?
Verify range, probe contact and terminal identity. A persistent open reading across an isolated element expected to have a low finite resistance suggests a break.
? Can I use nameplate watts for the acceptance range?
The {heating-element-resistance|rated resistance calculation} refers to operating conditions. Obtain the specified cold value separately.
? Does a normal reading rule out insulation failure?
No. Keep suspect equipment isolated. Insulation testing requires the manufacturer’s procedure, appropriate equipment and limits for that assembly. [3] If the sheath shows damage, keep the element out of service and {tubular-heater-sheath-failure#diagnosis|use the damage location to guide the investigation}.`,
`# isolate|先确认测量的是哪一段
按现场能源隔离程序执行上锁、储能处置和验电。温控器显示关闭仍不足以确认安全。严禁带电测电阻。等待元件冷却至资料规定温度。[1]
按厂家图纸将待测元件与并联通路隔离。确认仪表正常，考虑表笔电阻，记录温度、量程和端子对。两支相同的 20 Ω 元件并联时合测只有 10 Ω。[4]
# limits|对照冷态阻值范围
! cold-range
Tempco 某公制单头加热管系列列出 −5% 和 +10% 的电阻公差。假设某冷态标称值为 20 Ω，采用这组公差，允许区间为 19 至 22 Ω。应按实际图纸确认基准温度和公差。[2]
@ coldBand|例中 21.4 Ω 落在指定区间内。该读数无法说明护套漏电情况。
# faq|常见问题
? 显示 OL 就是断路吗？
先确认量程、表笔接触和端子。若隔离后的元件本应有较低的有限阻值，持续开路才提示可能断路。
? 能用铭牌瓦数直接定验收范围吗？
{heating-element-resistance|额定阻值计算}对应工作状态。冷态标称值需另行索取。
? 阻值正常能排除绝缘故障吗？
不能。有疑问时保持隔离。绝缘检测须使用该组件规定的程序、仪器和判据。[3]发现护套破损时应继续停用，并{tubular-heater-sheath-failure#diagnosis|根据破损位置排查原因}。`]
},
{
 slug:"tubular-heater",modified:"2026-12-17",subject:1,visual:"tubeBend",kind:0,
 refs:["H","E"],tool:"calculators#watt-density",
 tags:"tubular heater tubular heating elements U bend radius construction magnesium oxide tube 管状电热管 U形管 弯曲半径 中心距",
 title:["Tubular heating elements and U-bend dimensions","管状加热元件的结构与 U 形弯尺寸"],
 intro:["A tubular heater encloses a resistance coil in a metal sheath with compacted electrical insulation. For a U-shaped replacement, specify tube diameter, leg center spacing, bend radius convention and cold sections. Overall length alone can leave the mounting holes misaligned.","管状加热元件以金属护套包覆电阻线圈，中间填充压实绝缘材料。更换 U 形管要写明管径、两腿中心距、弯曲半径基准及冷段。只有总长可能导致安装孔错位。"],
 body:[`# section|What sits inside the tube?
In Tempco’s example, a nickel–chromium coil joins the terminal pins. Compacted magnesium oxide separates the coil electrically from the sheath and conducts heat outward. The coil ends define the transition to the {tubular-heater-cold-ends|cold sections}. [1]
# drawing|Check the mounting centers
For a quote, use the {custom-heating-elements|custom element checklist and U-length calculator} to record the active path.
For a semicircular return between parallel legs, add half the tube diameter D to the inside radius Ri to obtain centerline radius Rc. The leg spacing S equals twice Rc.
= D = 8 mm · Ri = 16 mm · Rc = 20 mm · S = 40 mm
@ tubeBend|An 8 mm tube with 40 mm center spacing has a 48 mm outside width. Dimensions illustrate geometry only.
If the drawing instead means a 16 mm centerline radius, the centers move to 32 mm. Tempco lists different factory and field minimum inside radii for its 8 mm tube, 12.7 and 25.4 mm respectively. Ask the fabricator to confirm the formed part and insulation integrity. [1]
# faq|Common questions
? Which radius gives the arc length?
For a half circle use πRc. A 20 mm centerline radius contributes about 62.83 mm to the developed length.
? Do I count the bend for surface loading?
Include only the active portion shown on the drawing in the {tubular-heater-watt-density|heated surface calculation}. [2]
? What if air is the heating medium?
Compare a smooth tube with a {finned-tubular-heater|finned tube} using the minimum airflow and allowable sheath temperature.`,
`# section|加热管内部有什么？
Tempco 的示例用镍铬线圈接到引出棒。压实氧化镁将线圈与护套电气隔离，并把热传向外侧。线圈两端决定了与{tubular-heater-cold-ends|冷段}的分界。[1]
# drawing|核对安装孔中心距
询价时可用{custom-heating-elements|定制元件清单与 U 形管展开长度计算器}标出发热路径。
两条平行管腿由半圆相连时，内半径 Ri 加上半个管径 D 就是中心线半径 Rc。两腿中心距 S 等于 Rc 的两倍。
= D = 8 mm · Ri = 16 mm · Rc = 20 mm · S = 40 mm
@ tubeBend|管径 8 mm、中心距 40 mm 时，总外宽为 48 mm。图中尺寸仅说明几何关系。
如果图纸中的 16 mm 指中心线半径，中心距就变成 32 mm。Tempco 对其 8 mm 管列出的工厂与现场最小内弯半径分别为 12.7 和 25.4 mm。需由制造商确认成形尺寸及绝缘完整性。[1]
# faq|常见问题
? 算弧长用哪个半径？
半圆弧长为 πRc。中心线半径 20 mm 时，展开弧长约为 62.83 mm。
? 算面负荷要计入弯曲段吗？
按图纸确认弯曲段中实际发热的部分，再计入{tubular-heater-watt-density|发热面积计算}。[2]
? 加热空气如何选型？
结合最小风量和允许护套温度，对比光管与{finned-tubular-heater|翅片管}。`]
},
{
 slug:"finned-tubular-heater",subject:1,visual:"finAir",kind:1,
 refs:["FIN","FW"],tool:"calculators#air-duty",
 tags:"finned tubular heater finned tubular heating element air heater sizing calculator SCFM airflow duct 翅片式加热管 空气功率 风量",
 title:["Finned tubular heaters and air heating power","翅片管加热器与空气加热功率计算"],
 intro:["A finned tubular heater adds metal surface area to exchange heat with flowing air. At 500 SCFM, raising ambient air from 70 to 110 °F takes about 6.27 kW before losses using Tempco’s air formula. Minimum airflow still determines whether a particular heater can carry that load.","翅片管通过增加金属表面积与流动空气换热。按 Tempco 空气近似式，500 SCFM 的空气从 70 °F 升至 110 °F，未计损失时约需 6.27 kW。某款加热器能否承担该负荷还要核对最小风量。"],
 body:[`# fins|When do fins help?
Spiral fins carry heat away from the sheath into the airstream. Tempco describes brazed steel fins and wound stainless options. Review the gas chemistry, fouling, vibration, available space and pressure drop before choosing the construction. [1]
@ finAir|Illustrative crossflow. Check the air passing the elements, especially when bypass gaps are present.
# power|How much heat reaches the air?
! air-duty
= kW ≈ SCFM × (Tout − Tin in °F) / 3,190
This approximation uses air near 70 °F and 14.7 psia. At 500 SCFM a 40 °F rise requires 6.27 kW. If flow falls to 250 SCFM at the same heat transfer rate, the ideal rise doubles to 80 °F. Actual sheath temperature needs a separate review. [2]
# faq|Common questions
? Can I enter actual CFM directly?
Confirm the reference conditions first. Hot or compressed air requires conversion to the specified standard flow or a mass-flow calculation. [2]
? How do I convert a 20 °C rise?
Multiply a temperature difference by 1.8. Enter 36 °F. The 32-degree offset cancels when taking a difference.
? Can I use the whole fin area for a sheath limit?
Use the area definition of the supplier’s curve. Request the minimum velocity, airflow interlock and independent high-limit requirements for the chosen {tubular-heater|tube assembly}. [2]`,
`# fins|什么情况下翅片有用？
螺旋翅片把护套热量传给气流。Tempco 列出钎焊钢翅片和缠绕不锈钢翅片等选择。选型前核对气体成分、积灰、振动、空间及压降。[1]
@ finAir|横向送风示意。存在旁通间隙时，尤其要核对真正经过元件的风量。
# power|空气吸收多少热量？
! air-duty
= kW ≈ SCFM × 华氏温差 / 3,190
近似式适用于约 70 °F、绝压 14.7 psi 的空气。500 SCFM 升温 40 °F 需要 6.27 kW。若传热功率相同，风量降至 250 SCFM，理想温升将加倍到 80 °F。实际护套温度需另行评估。[2]
# faq|常见问题
? 实际 CFM 可以直接填吗？
先确认基准状态。热空气或压缩空气应先换算到指定标准风量，或改用质量流量计算。[2]
? 温升 20 °C 怎么换算？
温差乘以 1.8，填 36 °F。两温度相减时 32 度的偏移量会抵消。
? 核对护套限制时可以用全部翅片面积吗？
按供应商曲线使用的面积定义核对。向厂家确认该{tubular-heater|管状组件}的最低风速、风量联锁和独立超温保护要求。[2]`]
},
{
 slug:"cartridge-heater",modified:"2026-12-17",subject:1,visual:"cartridgeBody",kind:0,
 refs:["CAR","MET","CA"],tool:"calculators#cartridge-density",
 tags:"cartridge heater element applications mold platen hot runner heater cartridge selection high density swaged 单头加热棒 模具加热管 选型",
 title:["What is a cartridge heater? Applications and selection","什么是单头加热管？应用场景与选型"],
 intro:["A cartridge heater is a compact cylindrical electric heater commonly inserted into a drilled metal block. Leads typically exit one end. For a replacement, match the heated zone to the work and confirm the space needed for the lead exit and removal.","单头加热管是常插入金属块孔内的圆柱形电加热元件，引线通常从一端伸出。更换时应让发热区对准工件，并确认引出线和拆卸需要的空间。"],
 body:[`# layout|Where should the heat go?
Heated platens, sealing jaws and molds need heat near the working surface. A heater can fit the hole while its active section extends into a gap between plates. Mark each joint and relief on a section drawing before selecting the body length. [1][2]
@ cartridgeBody|Example of a 100 mm body in a block. The shaded section shows the heat-producing zone. Lead clearance lies outside the body.
For a ceramic or swaged design, compare the {ceramic-cartridge-heater|wire position and insulation}. With {miniature-cartridge-heater|miniature heaters}, check the actual diameter limits before converting nominal inch sizes.
# example|Check a 100 mm drawing
For a design with 9.5 mm unheated at the lead end and 6.4 mm at the tip, the active interval runs from 9.5 to 93.6 mm. A relief from 80 to 90 mm would interrupt contact across 10 mm of that interval. Review the location with the supplier before ordering. [2]
|Send with the order|Why it matters
|Bore limits and material|Heat transfer
|Voltage and watts per unit|Electrical match
|Sensor location and cycle|Local peaks
|Lead direction and temperature|Termination life
# faq|Common questions
? Can a standard cartridge heat liquid?
Select an {immersion-cartridge-heater|immersion-rated construction} with compatible seals and fittings. Check the specific product’s approval for the fluid and pressure. [1][3]
? Does a nominal 10 mm heater need a 10 mm hole?
Use actual tolerances on both components. The {cartridge-heater-mounting|bore fit example} shows how to calculate maximum clearance.
? Is a higher watt rating a direct upgrade?
Calculate the {cartridge-heater-watt-density|surface load} and check the {cartridge-heater-with-controller|sensor location}. More power can outrun heat transfer to the block. [3]`,
`# layout|热量要送到哪里？
热压板、封口夹和模具需要在工作面附近供热。即使加热管能插进孔，发热段也可能跨过板间空隙。确定管长前要在剖面图上标出接缝和避空槽。[1][2]
@ cartridgeBody|100 mm 管身装入金属块的示意图。色块表示发热区，引线净空另计。
比较陶瓷芯和缩管结构时，先看{ceramic-cartridge-heater|电阻丝位置与绝缘方式}。选用{miniature-cartridge-heater|微型加热棒}时，应核对实际外径上下限，再换算英制尺寸。
# example|核算一张 100 mm 图纸
假设引线端冷段为 9.5 mm，封口端为 6.4 mm，从引线端算起，发热区覆盖 9.5 至 93.6 mm。若在 80 至 90 mm 有避空槽，发热段就有 10 mm 失去接触。订货前应与厂家复核位置。[2]
|订货资料|用途
|孔径上下限与材质|判断传热
|单支电压与功率|电气匹配
|测温点和工作周期|判断局部峰值
|引线方向与温度|评估端子寿命
# faq|常见问题
? 普通单头加热管能直接放入液体吗？
应选{immersion-cartridge-heater|浸入式结构}并匹配密封和接头，核对产品对该介质及压力的适用性。[1][3]
? 标称 10 mm 就开 10 mm 孔吗？
应核对两者的实际公差。参见{cartridge-heater-mounting|安装孔配合算例}计算最大间隙。
? 能直接换成更高瓦数吗？
先计算{cartridge-heater-watt-density|表面负荷}并核对{cartridge-heater-with-controller|测温位置}。发热速度可能超过金属块的吸热能力。[3]`]
},
{
 slug:"cartridge-heater-with-controller",modified:"2026-12-17",subject:1,visual:"sensePoint",kind:0,
 refs:["MET","omron","CA"],tool:"calculators#output-cycle",
 tags:"cartridge heater with controller cartridge heater controller built in thermocouple sensor temperature control PID TK1 TK2 TK3 内置热电偶 控温 加热棒",
 title:["Cartridge heater with thermocouple and controller selection","内置热电偶的单头加热管如何匹配温控器？"],
 intro:["A cartridge heater with a thermocouple can report the temperature of its tip, core or nearby metal. Choose the feedback point according to the temperature the process must hold. Then match the sensor input, controller output and power stage separately.","单头加热管配热电偶后，可测量端部、芯部或附近金属的温度。先根据工艺要保持的温度选择反馈点，再分别匹配传感器输入、控制器输出及功率级。"],
 body:[`# junction|Which temperature is on the display?
In Tempco’s metric series, TK1, TK2 and TK3 all use Type K thermocouples. Their junctions occupy different positions. Check the suffix against the manufacturer’s drawing. These codes are specific to that series. [1]
|Option|Junction|Reading represents
|TK1|Grounded at disc|Tip region
|TK2|Isolated, ⅛ in behind disc|Near-tip reference
|TK3|Isolated at center|Heater core
@ sensePoint|Alternative sensor positions. The embedded core sensor and the work surface can follow very different temperature histories. [1]
# loop|A sealing jaw that runs cold
Suppose the core reads 180 °C while a calibrated working-face probe reads 155 °C. Record both through warm-up and a production cycle. A changing difference points to thermal lag or changing load. A fixed 25 °C offset could overheat the jaw during idle periods. [1][3]
Use synchronized readings with the same part and cycle timing. Calculate core minus face at each stage. This example uses a core sensor for observation only.
|Cycle stage|Core|Working face|Difference
|End of warm-up|180 °C|155 °C|+25 °C
|After idle soak|180 °C|176 °C|+4 °C
|Under load|181 °C|159 °C|+22 °C
Adding 25 °C to the idle face reading would imply 201 °C at the core, 21 °C above its actual reading. Verify the sensor pair together at equilibrium before interpreting the changing gap. Review thermal contact, {cartridge-heater-mounting|bore clearance} and cycle load.
Confirm the input type and junction grounding, then identify whether the {pid-temperature-controller|controller} provides a contact, drive signal or analog command. Confirm load ratings and independent overtemperature protection with the equipment designer. [2]
# faq|Common questions
? Can a core sensor control product temperature directly?
Tempco describes TK3 as a core measurement for research and advises against process control with it. [1]
? Does a Type K input guarantee compatibility?
Also check {thermocouple-junction-types|junction grounding}, isolation, extension cable and controller range.
? Can autotuning correct a misplaced sensor?
It adjusts the control response to the measured signal. Verify the process measurement before {pid-autotune|autotuning}.`,
`# junction|屏幕显示的是哪里温度？
Tempco 公制系列的 TK1、TK2 和 TK3 都采用 K 型热电偶，测量端位置却不同。应对照厂家图纸核实后缀，这些代号仅适用于该系列。[1]
|选项|测量端|读数含义
|TK1|端面接壳|端部附近
|TK2|距端面 ⅛ 英寸，绝缘|近端参考值
|TK3|中心绝缘|加热芯内部
@ sensePoint|不同测点示意。内置芯部测点与工作面温度随时间的变化可能差异很大。[1]
# loop|封口面温度偏低怎么办？
假设芯部显示 180 °C，已校准的工作面探头读到 155 °C。应记录整个升温和生产周期的两路数据。若差值变化，可能与热滞后或负载变化有关。固定补偿 25 °C 可能导致设备空闲时过热。[1][3]
同一工件、同一周期内同步读取两路温度，各阶段均用芯部温度减去工作面温度。本例芯部测点仅供观察。
|周期阶段|芯部|工作面|温差
|升温结束|180 °C|155 °C|+25 °C
|空闲均热后|180 °C|176 °C|+4 °C
|带载时|181 °C|159 °C|+22 °C
若将空闲时的工作面读数加上 25 °C，就会推算出芯部为 201 °C，比实测高 21 °C。分析温差变化前，先在热平衡条件下对比两支传感器，再复核热接触、{cartridge-heater-mounting|孔径配合}和周期负载。
先确认输入分度号与测量端接地形式，再核对{pid-temperature-controller|温控器}提供触点、驱动信号还是模拟量。负载额定参数及独立超温保护需与设备设计人员确认。[2]
# faq|常见问题
? 芯部传感器能直接代表产品温度吗？
Tempco 将 TK3 定义为研究用芯部测点，不建议用它控制工艺温度。[1]
? 有 K 型输入就一定匹配吗？
还应核对{thermocouple-junction-types|测量端接地形式}、隔离、补偿导线和控制器量程。
? 自整定能修正测点位置不当吗？
自整定根据实测信号调节控制响应。先确认测点能代表工艺温度，再进行{pid-autotune|自整定}。`]
},
{
 slug:"dc-cartridge-heater",subject:1,visual:"dcLoss",kind:1,
 refs:["E","MET","CA"],tool:"calculators#dc-drop",
 tags:"dc cartridge heater 12v 24v lead loss supply voltage drop calculator 直流单头加热管 压降 低压加热棒",
 title:["DC cartridge heaters at 12 V and 24 V","12 V 与 24 V 直流单头加热管的压降与功率"],
 intro:["A 120 W cartridge rated for 12 V draws 10 A at its rated point. A different 120 W cartridge rated for 24 V draws 5 A. The same lead resistance takes a larger share of the supply voltage in the 12 V system.","额定 12 V、120 W 的单头加热管在额定点需要 10 A，另一支 24 V、120 W 的加热管需要 5 A。线路附加电阻相同时，12 V 系统中导线压降占比更高。"],
 body:[`# model|How much power reaches the cartridge?
! dc-drop
Use separate heaters rated for each supply. With a fixed element resistance Rh and combined series resistance Rs in the two leads and contacts, calculate the current first. The loss is distributed along the external path. [1]
= Rh = V² / Prated     I = V / (Rh + Rs)     Ph = I²Rh
@ dcLoss|Two 120 W designs with 0.20 Ω total series resistance each. The bars compare actual heater watts against the same 120 W reference.
|Supply|Rh|Current|Heater|Lead loss
|12 V|1.2 Ω|8.57 A|88.16 W|14.69 W
|24 V|4.8 Ω|4.80 A|110.59 W|4.61 W
# limits|What changes outside the model?
The 24 V case draws 115.2 W from the source. Subtracting the 4.61 W loss gives the heater’s 110.59 W. Check supply current limiting, temperature-dependent resistance and ratings for leads, terminals and DC switching. Example losses are not acceptable design limits. [2][3]
# faq|Common questions
? Can a 12 V heater replace the 24 V version?
No. Doubling the applied voltage would quadruple ideal constant-resistance power. Use the correct rating and approved controls. [1]
? Should I include the return lead?
Yes. Enter the full outgoing and return path including contacts. Keep the heater resistance separate.
? Does the calculator predict pulse-controlled power?
It models steady DC. For time proportioning, distinguish the on-state watts from the {pid-vs-on-off|fraction of time on}.`,
`# model|加热管实际得到多少功率？
! dc-drop
两种电源各配对应额定电压的元件。假设元件电阻 Rh 恒定，两根导线和接点的附加串联电阻合计为 Rs，先求电流。线路损耗分布在元件外部通路中。[1]
= Rh = V² / P额定     I = V / (Rh + Rs)     Ph = I²Rh
@ dcLoss|两款额定 120 W 的设计各有 0.20 Ω 附加串联电阻。条形用同一 120 W 基准比较实际加热功率。
|电源|Rh|电流|加热管|线路损耗
|12 V|1.2 Ω|8.57 A|88.16 W|14.69 W
|24 V|4.8 Ω|4.80 A|110.59 W|4.61 W
# limits|还需核对哪些限制？
24 V 例中，电源提供 115.2 W，扣除 4.61 W 线路损耗，元件得到 110.59 W。还需核对电源限流、阻值温漂、引线与端子额定值及直流开关能力。示例损耗不能用作设计允许值。[2][3]
# faq|常见问题
? 12 V 元件能直接替代 24 V 款吗？
不能。按恒阻模型，电压加倍会使功率变为四倍。应采用匹配的额定电压和经确认的控制装置。[1]
? 回线也算吗？
要。填写去线、回线及接点电阻之和。元件本身的电阻单独计算。
? 能估算脉冲控制的平均功率吗？
本工具按稳态直流计算。时间比例控制还要区分接通功率和{pid-vs-on-off|接通时间占比}。`]
},
{
 slug:"oil-immersion-heater",subject:1,visual:"oilFilm",kind:0,
 refs:["PL","CA","LV","Q"],tool:"calculators#active-area",
 tags:"oil immersion heater hydraulic oil tank heating element heat transfer oil screw plug watt density viscosity 油箱加热器 导热油 黏度 浸入式",
 title:["Oil immersion heaters and watt density selection","油用浸入式加热器与表面功率密度选型"],
 intro:["Choose an oil immersion heater using two separate checks. Calculate the total heat needed by the tank, then verify that the available heated surface can transfer it at the coldest, most viscous operating condition. The same oil may circulate very differently after warm-up.","油用浸入式加热器要分两步核对。先算油槽总热负荷，再确认在低温、高黏度工况下，发热表面能否把所需热量传给油液。升温后同一种油的循环情况可能明显不同。"],
 body:[`# film|Why can the film overheat?
A sensor in the tank measures bulk oil. Heat must cross the fluid layer beside the sheath first. Poor circulation can raise local temperature and promote deposits. Deposits add thermal resistance and can raise the metal temperature further. [2]
@ oilFilm|Heat travels from the sheath through the adjacent film into the bulk oil. The film thickness is exaggerated.
# example|Read catalog examples in context
Tempco’s screw-plug catalog includes separate examples at 8 W/in² for some heavy fuel oils, 15 W/in² for medium oils and 23 W/in² for light oils. These are product examples. Obtain an application limit for the exact fluid, circulation, contamination and temperature. [1]
Suppose the {immersion-heater-sizing|tank calculation} calls for 3 kW. At a reviewed target of 15 W/in², the active surface would need 200 in². At 8 W/in² the same load requires 375 in². Check bundle space and minimum liquid level before accepting either proposal. [3][4]
# faq|Common questions
? Can I reuse a water element of equal wattage?
Equal watts do not establish surface loading, seal suitability or {heater-sheath-materials|sheath compatibility}. Request approval for the actual oil. [1]
? What should the vendor receive?
Send the oil data sheet, viscosity versus temperature, lowest start temperature, allowable film temperature, flow range, tank drawing, pressure and area classification.
? What happens if the level falls?
Exposure can overheat an active section. Specify low-level shutdown and independent temperature protection with the equipment designer. Keep the bundle above sediment. [3]`,
`# film|为什么贴壁油膜会过热？
油槽探头测量主体油温。热量首先要穿过护套旁的液层。循环不良可能使局部温度升高并形成沉积物，沉积层增加热阻，金属温度又会进一步升高。[2]
@ oilFilm|热量从护套穿过邻近油膜进入主体油液。图中油膜厚度已放大。
# example|如何理解目录示例
Tempco 螺纹式目录示例中，某些重质燃料油对应 8 W/in²，中等黏度油对应 15 W/in²，轻质油对应 23 W/in²。这些是特定产品示例。实际限制要根据油品牌号、循环、污染和温度确认。[1]
假设{immersion-heater-sizing|油槽热负荷}为 3 kW。若评审确定目标为 15 W/in²，需要 200 in² 有效面积。目标降为 8 W/in² 时，同一负荷需要 375 in²。应先确认管束空间和最低液位。[3][4]
# faq|常见问题
? 能换成同功率的水用元件吗？
功率相同无法确认面负荷、密封或{heater-sheath-materials|护套相容性}。应确认厂家允许使用具体油品。[1]
? 需要给厂家哪些资料？
提供油品资料、黏温曲线、最低启动温度、允许油膜温度、流量范围、槽体图、压力及场所危险区域分类。
? 液位下降有什么影响？
发热段露出液面可能过热。应与设计人员确定低液位停机和独立超温保护，并使管束高于沉积层。[3]`]
},
{
 slug:"low-watt-density-heating-element",subject:1,visual:"areaBars",kind:1,
 refs:["E","FL","PL"],tool:"calculators#active-area",
 tags:"low watt density water heater element high watt density heating element W/in2 W/cm2 surface load converter 低瓦密度 加热管 水垢 表面负荷 面积",
 title:["Low vs high watt density heating elements","低功率密度与高功率密度加热元件如何比较"],
 intro:["A low watt density heating element spreads each watt over more active surface. Two 3,000 W elements can have identical total power but very different surface loads. At 30 W/in² the required area is twice that at 60 W/in².","低功率密度元件让每瓦热量分布在更大的发热面积上。两支 3,000 W 元件总功率相同，表面负荷却可能差很多。30 W/in² 所需的面积是 60 W/in² 的两倍。"],
 body:[`# compare|Compare the same total watts
! active-area
Divide total watts by target watt density to obtain the required active area. One square inch equals 6.4516 cm². Divide W/in² by 6.4516 to get W/cm². Confirm whether the quoted area covers one element or the whole bundle. [1]
@ areaBars|Equal 3 kW inputs. Doubling the heated area halves the average surface load.
|Load|Metric load|Area at 3 kW
|60 W/in²|9.30 W/cm²|50 in²
|30 W/in²|4.65 W/cm²|100 in²
|15 W/in²|2.33 W/cm²|200 in²
# water|Why hard water changes the choice
Scale on a sheath impedes heat transfer. A larger surface lowers the heat flux through the deposit at equal power, but it also occupies more tank space. Verify the minimum level, clearance for removal and cleaning access. Compare catalog entries for the actual water chemistry. [2][3]
# faq|Common questions
? Is there a universal cutoff for low watt density?
The label depends on the product and medium. Compare numeric values on the same area basis. {oil-immersion-heater|Oil heating} has different constraints from water heating.
? Does a low-density element heat more slowly?
For the same liquid at equal input power, mass and losses, ideal heat-up time stays the same. Control cycling and scale can change delivered power.
? How do I check a proposed round tube?
Use π times outside diameter times total active length. Exclude the cold ends in the {tubular-heater-watt-density|tube calculation}. [1]`,
`# compare|按相同总功率比较
! active-area
总瓦数除以目标功率密度得到所需发热面积。1 平方英寸等于 6.4516 cm²。将 W/in² 除以 6.4516 得 W/cm²。还要确认报价面积对应单支还是整组元件。[1]
@ areaBars|同为 3 kW 输入，发热面积加倍后平均面负荷减半。
|面负荷|公制面负荷|3 kW 所需面积
|60 W/in²|9.30 W/cm²|50 in²
|30 W/in²|4.65 W/cm²|100 in²
|15 W/in²|2.33 W/cm²|200 in²
# water|硬水为什么影响选择
护套上的水垢阻碍传热。功率不变时，增大面积会降低穿过沉积层的热流密度，但也会占用更多槽内空间。应核对最低液位、拔出空间和清洗通道，并按实际水质比较目录参数。[2][3]
# faq|常见问题
? 低功率密度有没有统一分界值？
这种称呼与产品和介质有关。要统一面积口径后比较数值。{oil-immersion-heater|油加热}与水加热的限制不同。
? 低面负荷元件升温更慢吗？
同种液体在输入功率、质量及热损失一致时，理想升温时间相同。控制周期与结垢会影响实际传热。
? 怎样复核圆管方案？
将外径、发热总长度与 π 相乘。用{tubular-heater-watt-density|圆管计算器}核对时扣除冷端。[1]`]
}
]
