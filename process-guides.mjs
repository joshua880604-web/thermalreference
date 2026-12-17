// Each pair uses the same identifiers for section links and language switching.
export const processArticles=[
{
 slug:"thermistor",
 subject:3,
 visual:"coefficients",
 kind:2,
 refs:["NTM","PT","TT"],
 tool:"calculators#ntc-beta",
 tags:"what is a thermistor sensor used for NTC vs PTC thermistor definition resistance principle 热敏电阻 工作原理 正负温度系数",
 title:["What is a thermistor? NTC and PTC behavior","什么是热敏电阻？NTC 与 PTC 的区别"],
 intro:["A thermistor is a resistor whose resistance changes with its own temperature. A sensing NTC falls in resistance as it warms. A switching PTC can stay nearly flat before rising steeply near a transition. The circuit needs the correct curve to turn a reading into a temperature.","热敏电阻的阻值随元件自身温度变化。测温型 NTC 升温时阻值下降。开关型 PTC 的阻值在转变区前可能变化很小，随后快速上升。仪表要选对曲线，才能把读数换算为温度。"],
 body:[`# slope|Read the slope before reading the label
@ coefficients|The two sketches use independent resistance scales. A switching PTC can change very little below its transition. [1][2]
A technician warms two similar probes from 25 to 40 °C. A 10 kΩ NTC with B = 3950 K falls to about 5.30 kΩ in the constant B model. A platinum {pt100-temperature-sensor|Pt100} rises from about 109.73 to 115.54 Ω. Both readings can be correct. The instrument has to know which sensor it is reading.
# circuit|From resistance to a useful signal
Check the {thermistor-symbol|schematic symbol} and the resistor positions. One common input puts the NTC between a signal node and ground. A fixed resistor connects the node to the supply. As the probe warms, the voltage falls. Swap the two components and the voltage trend reverses. Try the {thermistor-voltage-divider|voltage divider example}. [3]
# replace|What to record before ordering
|Data sheet entry|Why it matters
|R25 and tolerance|Sets the resistance near room temperature
|Curve ID or B interval|Sets how the reading changes away from 25 °C
|Dissipation and test medium|Relates measuring power to self-heating
|Package and working range|Determines contact and environmental limits
A bead in still air and a bonded surface probe can reach the same final temperature at very different rates. Compare {fast-response-thermistor|response times} under comparable conditions. For replacement parts, use the {thermistor-assembly|probe checklist}. [1]
# faq|Common questions
? Is a 10 kΩ marking enough to select a replacement?
Check the reference temperature and curve too. Compare at least one point away from 25 °C using the {10k-thermistor-chart|10 kΩ chart}.
? Can I infer the type from two wires?
Several passive sensors use two wires. Check the part number and the direction of resistance change.
? Does a thermistor measure air temperature directly?
It measures its own temperature. Airflow, contact with a mounting surface and electrical power all affect that temperature. [1]`,
`# slope|先看变化方向，再看标称值
@ coefficients|两张示意图的电阻刻度各自独立。开关型 PTC 在转变区之前可能变化很小。[1][2]
把两支外观相似的探头从 25 °C 升至 40 °C。按固定 B 值模型，10 kΩ、B 为 3950 K 的 NTC 会降至约 5.30 kΩ。铂电阻 {pt100-temperature-sensor|Pt100} 则从约 109.73 Ω 升至 115.54 Ω。两组读数都可能正常，关键在于仪表识别了哪种传感器。
# circuit|电阻如何变成可读信号？
先看{thermistor-symbol|电路符号}和两个电阻的位置。常用输入电路把 NTC 接在信号节点和地之间，用固定电阻把节点接到电源。探头升温时节点电压下降。对调两个电阻的位置，电压趋势随之反转。可以用{thermistor-voltage-divider|分压算例}验证。[3]
# replace|选购替换件前记录什么？
|数据表项目|用途
|R25 和允差|确定室温附近的阻值
|曲线编号或 B 值区间|判断偏离 25 °C 后的阻值变化
|耗散系数及测试介质|估算测量功率造成的自热
|封装和工作范围|确认接触方式和环境限制
静止空气中的珠状元件和粘贴式表面探头，即使最终达到相同温度，所需时间也可能相差很大。比较{fast-response-thermistor|响应时间}前应统一测试条件。选替换件时可用{thermistor-assembly|组件核对清单}。[1]
# faq|常见问题
? 只凭 10 kΩ 标记能选替换件吗？
还要核对参考温度和曲线。可用{10k-thermistor-chart|10 kΩ 电阻表}比较至少一个偏离 25 °C 的温度点。
? 两根引线能说明传感器类型吗？
多种无源传感器都有两根引线。应核对型号及阻值变化方向。
? 热敏电阻直接测到的是空气温度吗？
它感知自身温度。气流、安装面的接触以及电功率都会影响读数。[1]`]
},
{
 slug:"10k-thermistor-chart",
 subject:3,
 visual:"ntcPlot",
 kind:1,
 refs:["NTM","ADT","NTC"],
 tool:"calculators#ntc-beta",
 tags:"10k thermistor chart ohm table temperature resistance calculator ntc 10 k 3950 3977 beta curve 10K热敏电阻 温度阻值 对照表 换算器",
 title:["10k thermistor chart and NTC calculator","10 kΩ 热敏电阻对照表与 NTC 换算器"],
 intro:["A 10 kΩ NTC specified at 25 °C reads 10,000 Ω at that point. At 50 °C the B = 3950 K model gives about 3,588 Ω. Enter the B value for your sensor, or choose Ω to estimate temperature from a measured resistance.","以 25 °C 为标称温度的 10 kΩ NTC 在该温度下标称阻值为 10,000 Ω。按 B = 3950 K 估算，50 °C 时约为 3,588 Ω。可输入实际器件的 B 值，或选择 Ω 用实测阻值反查温度。"],
 body:[`! ntc-beta
# table|10 kΩ resistance table by B value
Both columns use the same 10 kΩ starting point. The headings give B in kelvin and the cells give estimated resistance in ohms. The CSV runs from −40 to 100 °C in 1 °C increments. Values outside a specified B interval are extrapolations. [1][2]
!ntc-chart
@ ntcPlot|Calculated curve for B = 3950 K. A fixed resistance change represents a larger temperature step at the hot end. [1][2]
# model|How the conversion works
Use absolute temperature T in kelvin. Add 273.15 to the Celsius value before taking the reciprocal. The inverse uses the natural logarithm. [1]
= R = R₂₅ × exp[B × (1/T − 1/298.15)]
= T = 1 / (1/298.15 + ln(R/R₂₅)/B)
For a check, select Ω and enter 3588.183 with the default R25 and B. The result rounds to 50.00 °C.
# compare|Why the manufacturer table can disagree
Vishay specifies B25/85 = 3977 K for its NTCLE100E3103 series. That number describes two temperatures. Compare a constant B estimate with the published nominal curve. [1][3]
|°C|B model (Ω)|Vishay (Ω)
|0|33,900|32,554
|25|10,000|10,000
|50|3,563|3,605
|85|1,070|1,070
At 0 °C the model is about 4.1% high relative to the catalog. Even at 50 °C, inside the B interval, the two differ. For acceptance testing use the specific manufacturer table and tolerance. See {how-to-test-a-thermistor|how to test an NTC}.
# faq|Common questions
? Can I use this chart for every 10k sensor?
No. Verify R25, the B temperature pair and the curve ID. Other 10k sensors may follow different curves.
? What if the meter reads 3.588 kΩ?
Multiply by 1,000 and enter 3588 in Ω mode. The calculator uses ohms throughout.
? Does the CSV change when I edit the calculator?
The download always contains both 10 kΩ example curves. Only the interactive result uses your inputs.`,
`! ntc-beta
# table|不同 B 值的 10 kΩ 电阻表
两列在 25 °C 时都为 10 kΩ。表头用开尔文标示 B 值，表中阻值单位为欧姆。CSV 从 −40 至 100 °C，每 1 °C 一行。超出指定 B 值区间的结果属于外推。[1][2]
!ntc-chart
@ ntcPlot|B = 3950 K 的计算曲线。在高温端，相同阻值变化对应的温差更大。[1][2]
# model|温度和电阻如何互算？
公式中的绝对温度 T 用开尔文表示。摄氏温度先加 273.15 再取倒数。反算时使用自然对数。[1]
= R = R₂₅ × exp[B × (1/T − 1/298.15)]
= T = 1 / (1/298.15 + ln(R/R₂₅)/B)
保留默认 R25 与 B 值，选择 Ω，输入 3588.183，换算结果为 50.00 °C。
# compare|为什么计算结果与厂家表不同？
Vishay NTCLE100E3103 系列的 B25/85 为 3977 K。这个参数由两个温度点确定。下表比较固定 B 值估算与厂家发布的标称曲线。[1][3]
|°C|B 值估算 (Ω)|Vishay (Ω)
|0|33,900|32,554
|25|10,000|10,000
|50|3,563|3,605
|85|1,070|1,070
0 °C 时，估算结果比厂家表高约 4.1%。即使在 B 值区间内的 50 °C，两者也有差异。验收应查对应型号的厂家表和允差，具体参见{how-to-test-a-thermistor|热敏电阻检测方法}。
# faq|常见问题
? 这张表适用于所有 10k 传感器吗？
不同 10k 传感器可能采用不同曲线。应核对 R25、B 值对应的两个温度点和曲线编号。
? 万用表读到 3.588 kΩ 应怎么输入？
先乘以 1,000，在 Ω 模式下输入 3588。工具中的电阻统一用欧姆。
? 修改计算器参数会改变下载内容吗？
下载文件固定包含两条 10 kΩ 示例曲线。修改参数只影响交互结果。`]
},
{
 slug:"how-to-test-a-thermistor",
 subject:3,
 visual:"thermCheck",
 kind:2,
 refs:["NTM","NTC","TT"],
 tool:"calculators#ntc-beta",
 tags:"how to test a thermistor resistance multimeter check bad sensor troubleshooting 测试 热敏电阻 万用表 好坏",
 title:["How to test a thermistor with a multimeter","如何用万用表检测热敏电阻"],
 intro:["Isolate the passive sensor, measure its resistance at a known temperature, then repeat at a second stable temperature. A falling resistance supports an NTC identification. Compare both numbers with the table for that exact part.","将无源传感器与电路隔离，在一个已知温度下测电阻，再换到第二个稳定温度复测。升温时阻值下降符合 NTC 的特征。两次结果都要与该型号的阻值表比较。"],
 body:[`# prepare|Remove alternate current paths
Follow the equipment isolation procedure. Verify the circuit is de-energized before using resistance mode. Disconnect the probe from its input so the meter sees the element alone. Never apply this test to an energized loop or an active transmitter.
A 10 kΩ element in parallel with a 10 kΩ path measures 5 kΩ. A low reading taken in circuit can therefore be misleading. See the {thermistor-voltage-divider|input circuit}. [3]
# measure|Record the reference and the meter reading
Place a reference thermometer beside the sensor in a stable, compatible environment. Keep exposed connections dry. Let both readings settle, avoid hand warming and check the meter test current against the part limits. [1]
@ thermCheck|Illustrative 10 kΩ NTC with B = 3950 K. These three estimates show direction and scale. [1]
For a different example, the Vishay NTCLE100E3103 nominal values are 10,000 Ω at 25 °C and 3,605 Ω at 50 °C. A 3,650 Ω reading at 50 °C is about 1.25% high. Include the part tolerance at 50 °C and uncertainty in the reference temperature before deciding whether it passes. [2]
# faults|Separate a connection fault from a curve mismatch
|Observation|Next check
|OL|Range, disconnected lead or open circuit
|Near zero|Shorted leads, wrong units or wrong part
|Good at 25 °C only|Curve ID, B interval and thermal contact
|Drift at constant temperature|Test current, settling and contact pressure
# faq|Common questions
? Is a continuity beep useful?
Many normal NTC values exceed a continuity threshold. Use the resistance display.
? Can I immerse a bare sensor in water?
Use only a medium approved for the complete assembly. A dry reference setup avoids wetting unsealed parts.
? Why does the resistance rise when warmed?
It may be a PTC or a platinum sensor. Check the {thermistor|sensor type} before diagnosing a failure.`,
`# prepare|排除并联通路
按设备隔离规程操作，确认电路已断电后才能使用电阻档。把探头从输入端断开，让仪表只测元件本身。此方法不适用于带电回路或有源变送器。
10 kΩ 元件若与另一条 10 kΩ 通路并联，测得值只有 5 kΩ。因此在电路中测到偏低值时应先核对{thermistor-voltage-divider|输入电路}。[3]
# measure|记录参考温度和万用表读数
在稳定、适合探头的环境中，将参考温度计放在元件旁。外露接点保持干燥，避免手温影响，等两边读数稳定，并核对万用表测试电流是否符合元件要求。[1]
@ thermCheck|10 kΩ、B = 3950 K 的 NTC 示例。三个估算值用于判断变化方向和数量级。[1]
另以 Vishay NTCLE100E3103 为例，25 °C 和 50 °C 的标称值分别为 10,000 Ω 和 3,605 Ω。若 50 °C 时实测 3,650 Ω，偏高约 1.25%。判断合格与否还要计入该温度点的元件允差和参考温度的不确定度。[2]
# faults|区分接线故障和曲线不匹配
|现象|下一步检查
|OL|量程、引线脱落或开路
|接近零|引线短路、单位或型号
|仅 25 °C 符合|曲线编号、B 值区间与热接触
|恒温下读数漂移|测试电流、稳定时间与接触压力
# faq|常见问题
? 通断档蜂鸣能判断好坏吗？
很多正常 NTC 的阻值超过蜂鸣阈值。应读取电阻档数值。
? 裸露传感器可以放入水中吗？
介质要符合整支探头的要求。未密封部件可采用干式参考环境，避免进水。
? 为什么加热时电阻反而变大？
可能是 PTC 或铂电阻。先核对{thermistor|传感器类型}再判断是否故障。`]
},
{
 slug:"thermistor-voltage-divider",
 subject:3,
 visual:"divider",
 kind:1,
 refs:["TT","NTM"],
 tool:"calculators#ntc-divider",
 tags:"ntc thermistor voltage divider circuit ADC resistor calculator 10k 热敏电阻分压 电路 采样",
 title:["Thermistor voltage divider and ADC readings","热敏电阻分压电路与 ADC 读数"],
 intro:["With a fixed resistor to the supply and an NTC to ground, warming the NTC lowers the output voltage. Two 10 kΩ resistors across 3.3 V give 1.65 V at their midpoint. Swapping their positions reverses the voltage trend.","固定电阻接电源，NTC 接地时，NTC 升温会使输出电压下降。两只 10 kΩ 电阻串联接到 3.3 V 电源，中点电压为 1.65 V。对调两只电阻，电压变化方向也随之反转。"],
 body:[`# circuit|Which resistor is connected to ground?
@ divider|The ADC reads the midpoint relative to ground. The lower component is the NTC. [1]
= Vout = Vs × Rntc / (Rfixed + Rntc)
! ntc-divider
Use the resistance at the actual sensing temperature. A {10k-thermistor-chart|10 kΩ NTC with B = 3950 K} is approximately 3,588 Ω at 50 °C. With the same supply and fixed resistor, the output falls to about 0.871 V.
# invert|Recover resistance from a voltage
= Rntc = Rfixed × Vout / (Vs − Vout)
At a measured 1.10 V with a 3.30 V supply and a 10 kΩ fixed resistor, the inferred NTC resistance is 5 kΩ. Enter 5000 in the NTC converter in Ω mode. A reading at either rail needs a circuit check before conversion.
# budget|Check loading and self-heating
At the midpoint the example draws 0.165 mA. The thermistor dissipates 0.27225 mW. With an illustrative dissipation constant of 2 mW/°C, that gives about 0.136 °C of self-heating. Use the value for the actual mounting and medium. [2]
An ADC that uses the divider supply as its reference measures a ratio. Check input settling time and source impedance as well. A fixed resistor equal to R25 centers the signal at 25 °C, while other choices can better cover another interval. [1]
# faq|Common questions
? Which resistance goes in the calculator?
Enter the fixed and measured NTC resistances in Ω. For 10 kΩ use 10000.
? Why is the output close to the supply?
An open lower leg can produce a high reading. Check the connection and the expected cold resistance.
? Will a lower supply reduce self-heating?
At fixed resistances, halving supply voltage quarters the power. Check that the ADC can resolve the smaller signal.`,
`# circuit|哪只电阻接地？
@ divider|ADC 读取中点对地电压。下臂是 NTC。[1]
= Vout = Vs × Rntc / (Rfixed + Rntc)
! ntc-divider
请输入测量温度下的实际阻值。{10k-thermistor-chart|10 kΩ、B 为 3950 K 的 NTC} 在 50 °C 时约为 3,588 Ω。保持电源和固定电阻不变，输出降至约 0.871 V。
# invert|怎样从电压反算电阻？
= Rntc = Rfixed × Vout / (Vs − Vout)
电源为 3.30 V，固定电阻 10 kΩ，中点实测 1.10 V，反算 NTC 为 5 kΩ。在 NTC 换算器的 Ω 模式输入 5000 即可估算温度。若读数贴近任一电源轨，应先检查电路。
# budget|检查负载与自热
示例在中点电压下的电流为 0.165 mA，热敏电阻功率为 0.27225 mW。假设耗散系数为 2 mW/°C，则自热温升约 0.136 °C。实际应查相应安装方式和介质下的参数。[2]
ADC 以分压电源为参考时测得的是比值。还要检查输入建立时间和信号源阻抗。固定电阻取 R25 可使 25 °C 时输出居中，其他温区可能需要不同阻值。[1]
# faq|常见问题
? 计算器里的电阻怎么填？
固定电阻和 NTC 当时的阻值都用 Ω 表示。10 kΩ 输入 10000。
? 为什么输出接近电源电压？
下臂开路可能导致高电压。检查连接，再对照低温时的预期电阻。
? 降低供电电压能减小自热吗？
阻值固定时，电压减半，功率降至四分之一。还要确认 ADC 能分辨更小的信号。`]
},
{
 slug:"thermowell",
 subject:4,
 visual:"wellSection",
 kind:0,
 refs:["W1","W5"],
 tool:"calculators#well-fit",
 tags:"what is a thermowell thermowells types probe stainless steel threaded flanged rtd thermocouple protection tube 温度计保护套管 热电偶套管 选型",
 title:["What is a thermowell? Types and probe selection","什么是温度计保护套管？结构与探头选型"],
 intro:["A thermowell is a closed-end pocket that separates a temperature probe from the process fluid. The probe sits in the bore. The outside of the well sees the fluid, pressure and flow. An RTD or a thermocouple can use the same well if the mechanical and thermal requirements match.","保护套管是将温度探头与工艺介质隔开的封闭盲孔结构。探头装在内孔，套管外部承受介质、压力和流动作用。若机械和传热条件符合要求，热电阻和热电偶可使用同一款套管。"],
 body:[`# parts|Follow the heat path
@ wellSection|The probe sits inside the blind bore. Fluid meets the outside of the shank. Schematic cross section. [1]
Heat travels through the well wall and the interface to the sensing element. A loose fit or a tip that stops short can slow the reading. A well can allow a probe to be serviced while the barrier remains in place. Confirm integrity, isolation requirements and the approved maintenance procedure before any removal.
# geometry|Choose the connection and shank separately
{threaded-vs-flanged-thermowell|Threaded and flanged} describe the process connection. Straight, tapered and stepped describe the shank profile. A single item can be both threaded and stepped. These examples are from the Tempco catalog. [1]
|Series|Feature to compare
|10|Stepped shank, threaded connection
|15|Stepped shank with lagging extension
|20|Tapered shank
|30|Straight shank
|50 and 55|Flanged, two bore sizes
A request for a {stainless-steel-thermowell|stainless steel well} still needs a grade. Check fluid compatibility, cleaning chemicals, pressure and temperature before choosing between options such as 304 and 316.
# match|Will the replacement probe work?
For a ¼ in probe, a 0.260 in bore leaves a nominal 0.010 in diameter difference. Verify {thermowell-dimensions|bore depth and insertion length} too. When replacing a thermocouple with a {pt100-temperature-sensor|Pt100}, check that the sensing region reaches the intended zone and that the input accepts the new signal.
Review the {thermowell-wake-frequency|mechanical assessment} for the actual flow. ASME lists sensor thermal equilibrium outside the scope of PTC 19.3 TW. [2]
# faq|Common questions
? Is the thermowell itself a sensor?
The insert measures temperature. The well provides the process barrier.
? Can a threaded well also have an extension?
Yes. Check the drawing for the length that clears insulation and the separate detail for insertion into the process.
? Does a pressure rating cover vibration?
A pressure rating alone cannot establish acceptable behavior in flowing fluid. Check the service conditions and geometry. [1]`,
`# parts|沿着传热路径看结构
@ wellSection|探头位于盲孔内，流体接触套管杆部外壁。此图为剖面示意。[1]
热量经过套管壁和接触界面到达感温元件。间隙过大或探头未到位可能使响应变慢。套管可在检修探头时保留介质隔离屏障。任何拆卸前都要确认屏障完好、隔离要求和批准的检修规程。
# geometry|过程连接和杆部外形分开选
{threaded-vs-flanged-thermowell|螺纹和法兰}描述过程连接，直杆、锥形和阶梯形描述杆部外形。同一款套管可以同时是螺纹连接和阶梯形。下表选自 Tempco 目录。[1]
|系列|对比特征
|10|阶梯形，螺纹连接
|15|阶梯形，带保温延长段
|20|锥形杆
|30|直杆
|50 和 55|法兰连接，两种孔径
订购{stainless-steel-thermowell|不锈钢套管}还需明确牌号。比较 304 和 316 等材料前，应核对介质相容性、清洗剂、压力和温度。
# match|替换探头能否使用？
¼ 英寸探头装入 0.260 英寸内孔，标称直径差为 0.010 英寸。还需核对{thermowell-dimensions|孔深和插入长度}。从热电偶改用 {pt100-temperature-sensor|Pt100} 时，要确认感温区到达目标位置，仪表也支持新信号。
结合实际流动工况复核{thermowell-wake-frequency|机械校核资料}。ASME 将传感器与介质之间的热平衡列在 PTC 19.3 TW 范围之外。[2]
# faq|常见问题
? 保护套管本身测温吗？
插入的感温元件负责测温，套管负责隔离介质。
? 螺纹套管能带延长段吗？
可以。图纸上需分别核对穿过保温层的延长尺寸和伸入介质的插入尺寸。
? 压力等级能说明抗振能力吗？
单凭压力等级无法确认流体中的振动表现。还要核对工况和几何尺寸。[1]`]
},
{
 slug:"thermowell-dimensions",
 subject:4,
 visual:"wellFit",
 kind:1,
 refs:["W1","W5"],
 tool:"calculators#well-fit",
 tags:"thermowell dimensions sizing insertion length U length immersion depth bore diameter lagging extension probe size clearance 插入深度 长度 孔径 配合间隙",
 title:["Thermowell dimensions, insertion length and probe fit","保护套管尺寸、插入长度与探头间隙"],
 intro:["Start with the drawing datums. Insertion length U locates the well tip from the specified process reference. The probe is measured from its own seating point to the inside bottom. Copying U onto a probe order can leave the sensor short.","先找图纸上的尺寸基准。插入长度 U 从指定过程基准量到套管外端，探头则需要从自身安装基准量到盲孔内底。直接把 U 当成探头订货长度，可能使感温端够不到目标位置。"],
 body:[`# drawing|Three lengths on the same installation
Tempco Series 10 lists a 6 in stem length A with a 4½ in insertion length U for one size. That 1½ in difference belongs to this design. A lagging extension or another process connection changes the stack of dimensions. [1]
|Dimension|Check against
|U|Process reference to exterior tip
|Usable bore depth|Probe seating reference to inside bottom
|Projection into flow|Interior pipe wall to exterior tip
For a perpendicular installation with U = 150 mm and an inner pipe wall 42 mm from the same reference, the tip projects 108 mm beyond that wall. Confirm the sensing zone and opposite-wall clearance separately.
# fit|Two ways to describe a gap
@ wellFit|Example based on a Tempco 0.260 in bore and a ¼ in element. The centered radial gap is half the diameter difference. [1]
= 0.260 in − 0.250 in = 0.010 in = 0.254 mm
! well-fit
If the smallest permitted bore is 6.55 mm and the largest allowed probe is 6.40 mm, the worst-case diametral gap is 0.15 mm. Check straightness, tolerances along the full length, deposits and the required seating arrangement.
# scope|What still needs review?
The same clearance is possible in wells with different external shapes. Send the actual drawing and operating cases for {thermowell-wake-frequency|wake frequency review}. The ASME scope explicitly excludes standard dimensions and sensor thermal equilibrium. [2]
# faq|Common questions
? Can I measure U from the top of the head?
Use the process reference on the specific drawing. Head height varies independently.
? Is the bore diameter the same as the thread size?
No. The bore accepts the probe. A process thread mates the well to the installation.
? What does changing mm to in do?
It labels both inputs with the chosen unit. Enter both dimensions in that unit. The example in inches uses 0.260 and 0.250.`,
`# drawing|同一套装配中的三个长度
Tempco 10 系列有一款杆长 A 为 6 英寸，插入长度 U 为 4½ 英寸。两者相差的 1½ 英寸仅适用于该设计。改变保温延长段或过程连接后，应重新核对尺寸链。[1]
|尺寸|核对基准
|U|过程基准至套管外端
|可用孔深|探头安装基准至盲孔内底
|伸入流体长度|管道内壁至套管外端
垂直于管壁安装时，假设 U 为 150 mm，同一基准到管道内壁为 42 mm，则套管伸入流体 108 mm。还要单独确认感温区位置及与对侧管壁的距离。
# fit|直径间隙与单侧间隙
@ wellFit|以 Tempco 的 0.260 英寸内孔和 ¼ 英寸元件为例，同心时单侧间隙等于直径差的一半。[1]
= 0.260 in − 0.250 in = 0.010 in = 0.254 mm
! well-fit
若最小允许孔径为 6.55 mm，最大允许探头外径为 6.40 mm，最不利情况下直径间隙为 0.15 mm。还要检查全长直线度、沿程公差、沉积物和就位要求。
# scope|哪些项目还要单独校核？
外形不同的套管可以有相同的配合间隙。应把实际图纸和各工况提交给负责{thermowell-wake-frequency|尾流频率校核}的工程师。ASME 的适用范围明确排除了标准尺寸和传感器热平衡。[2]
# faq|常见问题
? 能从接线盒顶部开始量 U 吗？
使用该型号图纸标出的过程基准。接线盒高度可以独立变化。
? 内孔直径等于螺纹尺寸吗？
内孔用于容纳探头，过程螺纹用于把套管连接到设备，两者是不同尺寸。
? 把 mm 切换为 in 会怎样？
两项输入都按新单位解释。请按新单位填写两个尺寸。英寸示例应输入 0.260 和 0.250。`]
},
{
 slug:"thermowell-wake-frequency",
 subject:4,
 visual:"wake",
 kind:0,
 refs:["W1","W5"],
 tool:"calculators#well-fit",
 tags:"wake frequency calculation for thermowell ASME PTC 19.3 TW vibration vortex shedding velocity resonance 保护套管 尾流频率 共振 校核",
 title:["Thermowell wake frequency calculation inputs","保护套管尾流频率校核需要哪些数据？"],
 intro:["Flow past a thermowell can shed alternating vortices. A mechanical review compares the resulting excitation with how the installed well vibrates. Start with the actual shank geometry, support conditions and a range of flow cases.","流体绕过保护套管时可能形成交替脱落的旋涡。机械校核要比较流动激励与套管在实际安装状态下的振动特性。起点是实际杆部几何、支撑条件和一组流动工况。"],
 body:[`# flow|Why a single velocity can miss a problem
@ wake|View across a shank in crossflow. The wake changes with fluid velocity and the external diameter. [1]
At a fixed diameter and approximately constant Strouhal number, doubling local velocity roughly doubles the shedding frequency. If the flow changes from 2 to 4 m/s during startup, the intermediate speeds also matter. This scaling alone gives no allowable velocity.
# inputs|What to send for review
|Record|Include
|Drawing revision|Root and tip diameters, profile, bore, tip thickness
|Mounting|Support plane, unsupported length, nozzle geometry
|Process cases|Fluid phase, local velocity, density, viscosity, pressure and temperature
|Material|Grade, temperature-dependent properties and corrosion allowance
Use the flow area at the well and the actual fluid state. A volumetric rate reported at standard gas conditions needs conversion before it describes the local velocity. A {thermowell-dimensions|probe fit check} covers only the internal dimensions.
# scope|Check the standard before accepting a report
ASME PTC 19.3 TW covers specified bar-stock constructions. Its public description excludes pipe construction, special surface features such as spiral ridges and certain welded shank or tip constructions. Ask the reviewer to document applicability, assumptions, load cases and limiting results. [2]
If the {thermowell|well profile} or unsupported length changes, return the revised drawing for review. Recheck sensing location and response independently. [1][2]
# faq|Common questions
? Is a static pressure rating enough?
A static pressure rating does not describe vibration from a moving fluid.
? Can I use the probe diameter for the flow calculation?
Flow acts on the outside of the well. Use the external geometry required by the selected method.
? Is this page an ASME calculation?
It is a checklist for requesting one. A qualified review of the installation is still required.`,
`# flow|为什么只提供一个流速可能漏掉问题？
@ wake|横向来流下的杆部截面示意。流体速度和套管外径会影响尾流。[1]
当直径固定且斯特劳哈尔数近似不变时，局部流速加倍，涡脱落频率约加倍。若启动中流速从 2 变到 4 m/s，中间经过的流速也值得考虑。仅凭这种比例关系不能确定允许流速。
# inputs|提交校核时准备哪些资料？
|项目|需要包含
|图纸版本|根部及端部外径、轮廓、孔径、底厚
|安装|支撑面、无支撑长度、接管几何尺寸
|工况|相态、局部流速、密度、黏度、压力与温度
|材料|牌号、随温度变化的材料参数及腐蚀裕量
应采用套管处的流通面积和介质实际状态。气体的标况体积流量需先换算为工况流量才能求局部流速。{thermowell-dimensions|探头配合核对}仅涉及内部尺寸。
# scope|接受报告前先核对适用范围
ASME PTC 19.3 TW 涵盖特定的整棒机加工结构。公开说明将管材制品、螺旋凸棱等特殊表面及某些杆部或端部焊接结构排除在外。请校核人员记录适用性、假设、载荷工况和限制性结果。[2]
若{thermowell|套管外形}或无支撑长度改变，应提交新版图纸重新评估。感温位置和响应速度仍需单独确认。[1][2]
# faq|常见问题
? 只看静压等级够吗？
静压等级无法描述流动介质引起的振动。
? 能用探头外径计算绕流吗？
流体接触套管外壁。应按采用的方法提供套管外部几何尺寸。
? 这篇文章能给出 ASME 校核结论吗？
这是一份送审资料清单。实际安装仍需具备相应资质的人员评估。`]
},
{
 slug:"pid-temperature-controller",modified:"2026-12-17",
 subject:5,
 visual:"pidLoop",
 kind:2,
 refs:["omron","omtech","ommore"],
 tool:"calculators#output-cycle",
 tags:"what is a pid temperature controller how does a temperature controller work proportional integral derivative control PV SP temperature PID温控器 原理 温控仪",
 title:["How a PID temperature controller works","PID 温控器如何工作？"],
 intro:["A PID temperature controller compares the set point (SP) with the measured process value (PV) and adjusts the heating or cooling demand. Proportional action responds to current error, integral action to accumulated error and derivative action to the rate of change.","PID 温控器比较设定值 SP 和实测过程值 PV，调节加热或冷却需求。比例项响应当前偏差，积分项响应累积偏差，微分项响应变化速率。"],
 body:[`# display|Read three numbers together
@ pidLoop|Heating example with a target of 80 °C and a reading of 76 °C. The temperature signal closes the loop. [1]
The error SP − PV is +4 °C. If the panel also shows 35% output, that number describes the command to the output stage. It does not say how far the product has warmed. A time-proportional controller could translate 35% into 3.5 seconds on in a 10 second window. [2]
To turn the duty reading into watts and energy, check the {pid-controller-for-heating-element|heater output and power example}.
# terms|What does each term contribute?
|Term|At an 80 °C set point
|P|Responds immediately when PV falls to 76 °C
|I|Builds more demand if the error persists
|D|Can reduce demand during a rapid approach to target
For a proportional-only example, assume 50% output at zero error and a gain of 5 percentage points per °C. A +4 °C error gives 70% demand. A real PID may give a different result because of integral history, derivative action and limits. [1]
# diagnose|Why is the load still cold?
If output remains at 100% while the temperature levels off, check actual heat delivery, losses and the {immersion-heater-sizing|heating requirement}. More gain cannot produce more than the available heater power. If PV disagrees with an independent reference, check the sensor type, units and offset first. [3]
Check the {digital-temperature-controller|input and output specifications} when replacing a panel. For a timed process, verify {pid-oven-temperature-controller|when the soak timer starts}.
Compare {pid-vs-on-off|PID and on/off control} before reviewing {pid-autotune|autotuning and overshoot}.
# faq|Common questions
? Can output remain on at the set point?
Yes. A system losing heat needs power to hold temperature even at zero error.
? Does 35% output prove that 35% of rated power is delivered?
It describes a command. Actual power depends on the switching stage, supply and load.
? Is proportional band the same as gain?
A wider proportional band generally means less gain. Check the controller's definition and units before transferring values.`,
`# display|同时看懂三个数字
@ pidLoop|加热示例的目标为 80 °C，实测为 76 °C。温度信号反馈到温控器形成闭环。[1]
偏差 SP − PV 为 +4 °C。若面板还显示输出 35%，这个数表示送给输出级的指令，不能据此判断产品已经升温多少。时间比例控制器可把 35% 换算为每 10 秒接通 3.5 秒。[2]
把占空比换算为瓦数和用电量，参阅{pid-controller-for-heating-element|加热器输出与功率算例}。
# terms|三个控制项分别做什么？
|控制项|设定为 80 °C 时的表现
|比例 P|PV 降至 76 °C 时立即响应
|积分 I|偏差持续时逐步增加需求
|微分 D|快速接近目标时可提前减小需求
假设仅采用比例控制，零偏差对应 50% 输出，增益为每摄氏度 5 个百分点。偏差 +4 °C 时输出为 70%。实际 PID 还受积分历史、微分作用和输出限幅影响，结果可能不同。[1]
# diagnose|为什么负载还没升到目标温度？
输出持续为 100% 而温度已趋于稳定时，先核对实际加热功率、散热和{immersion-heater-sizing|加热需求}。增加增益不能突破加热器功率上限。若 PV 与独立参考温度不符，先核对传感器类型、单位和偏移设置。[3]
替换仪表时先查{digital-temperature-controller|输入和输出规格}。对于定时工艺，还需核实{pid-oven-temperature-controller|保温计时起点}。
可以先比较{pid-vs-on-off|PID 与开关控制}，再看{pid-autotune|自整定和超调}。
# faq|常见问题
? 达到设定值后还可能继续加热吗？
会。持续散热的系统即使偏差为零，也需要功率维持温度。
? 输出 35% 能证明实际功率等于额定值的 35% 吗？
它表示控制指令。实际功率还取决于开关器件、电源和负载。
? 比例带和增益相同吗？
比例带越宽，通常增益越低。移植参数前先核对控制器定义和单位。`]
},
{
 slug:"pid-vs-on-off",
 subject:5,
 visual:"windowPlot",
 kind:0,
 refs:["omron","omtech"],
 tool:"calculators#output-cycle",
 tags:"pid vs on off temperature controller hysteresis differential deadband switching time proportional output SSR relay cycle duty PID 控温 回差 滞环 开关控制 时间比例",
 title:["PID vs. on/off temperature control and hysteresis","PID 与开关温控的区别、回差及时间比例输出"],
 intro:["On/off control switches at temperature thresholds. A PID controller calculates demand continuously or at regular intervals. Both can operate a switching output, so a flashing output indicator alone cannot identify the control mode.","开关控制根据温度阈值切换输出。PID 控制器连续或定时计算输出需求。两者都可以驱动开关型输出，仅凭面板指示灯闪烁无法判断控制模式。"],
 body:[`# band|Follow an on/off cycle
Consider a heating controller that turns off at 80 °C and back on at 78 °C. Its hysteresis is 2 °C. At 79 °C it remembers its previous state. Some controllers place the band differently, so verify both thresholds in the manual. [1][2]
|Reading|Direction|Heater command
|79 °C|Rising from 77 °C|On
|80 °C|Rising|Off
|79 °C|Falling from 81 °C|Off
|78 °C|Falling|On
After switch-off the stored heat can still raise the measured temperature. A 2 °C threshold difference does not guarantee a 2 °C total swing.
# time|Follow a PID output window
@ windowPlot|A steady 35% command translated into a time-proportional output. The horizontal axis shows elapsed time. [2]
= On time = period × demand (%) / 100
! output-cycle
A 2 kW resistive heater delivers about 7 kJ during 3.5 seconds at full rating. Over the 10 second period that averages 0.70 kW, assuming the actual on-state power is 2 kW.
# choose|What should determine the choice?
Use on/off control where the observed temperature swing is acceptable. Consider {pid-temperature-controller|PID control} when tighter regulation or recovery from changing loads matters. Check switching life, permitted cycle times and minimum pulse width against the specific output device. An analog command may have no switching window. [1][2]
# faq|Common questions
? Does a shorter cycle reduce hysteresis?
Cycle time is measured in seconds. Hysteresis is a temperature difference. They describe different functions.
? Can a relay output run PID?
Some controllers implement time proportioning with a relay. Check the relay duty and life for the actual load and switching rate.
? Is the example a recommended cycle time?
The example illustrates the arithmetic. Choose settings from the controller, switching device and process requirements.`,
`# band|跟踪一个开关控制周期
假设加热控制器在 80 °C 断开，降到 78 °C 再接通，回差为 2 °C。处于 79 °C 时，输出保持之前的状态。不同型号的回差带位置可能不同，应查手册确认两个阈值。[1][2]
|读数|变化方向|加热指令
|79 °C|从 77 °C 升温|接通
|80 °C|升温|断开
|79 °C|从 81 °C 降温|断开
|78 °C|降温|接通
断电后的余热仍可能使测温点继续升温。阈值相差 2 °C，实际温度峰谷差可能更大。
# time|跟踪一个 PID 输出周期
@ windowPlot|将稳定的 35% 需求转换为时间比例输出。横轴表示经过的时间。[2]
= 接通时间 = 控制周期 × 输出百分数 / 100
! output-cycle
一支 2 kW 电阻加热器按额定功率接通 3.5 秒，输入能量约 7 kJ。若接通时的实际功率为 2 kW，则 10 秒周期内平均功率为 0.70 kW。
# choose|如何选择控制方式？
若实测温度波动可以接受，可采用开关控制。若要求更小的波动或更快适应负载变化，可考虑 {pid-temperature-controller|PID 控制}。要按具体输出器件核对开关寿命、允许周期和最小脉宽。模拟量指令可能完全没有开关周期。[1][2]
# faq|常见问题
? 缩短控制周期可以减小回差吗？
控制周期用秒表示，回差用温差表示。它们对应不同的功能。
? 继电器输出能做 PID 吗？
部分控制器采用继电器实现时间比例输出。需核对实际负载和开关频率下的继电器工作能力及寿命。
? 示例中的周期是推荐设定值吗？
示例用于演示计算。实际设定取决于控制器、开关器件和工艺要求。`]
},
{
 slug:"pid-autotune",
 subject:5,
 visual:"response",
 kind:0,
 refs:["omtech","ommore","omron"],
 tool:"calculators#output-cycle",
 tags:"autotune pid temperature controller auto tuning manual tuning overshoot oscillation settling time temperature control PID自整定 手动整定 超调 振荡",
 title:["PID autotuning and temperature overshoot","PID 自整定与温度超调怎么看？"],
 intro:["Autotuning estimates control parameters from the response of a particular process. It may deliberately cycle the output and move the temperature beyond the target. Before a trial, confirm that those excursions are permitted for the equipment and load.","自整定根据特定对象的响应估算控制参数。过程中可能主动切换输出，使温度超过目标。试验前要确认设备和负载允许这样的温度变化。"],
 body:[`# baseline|What to record before tuning
Save the original mode, gains or proportional band, time units, output limits and control period. Record the load, sensor location and airflow. Verify the input against a reference and confirm independent temperature limits are functional. Follow the specific equipment procedure. [1][2]
If the process cannot tolerate excursions, use an approved alternative test plan. OMRON describes step-response and limit-cycle methods. The former observes the response to a change in output, while the latter deliberately produces oscillations. [1]
# plot|Read the trace after tuning
@ response|Illustrative response to a target of 80 °C. The peak is 86 °C. The shaded region represents a chosen acceptance band.
If the initial temperature was 60 °C, the requested step was 20 °C. The peak is 6 °C above target, or 30% of the step. Use the initial-to-final step as the denominator.
= Overshoot = (86 − 80) / (80 − 60) × 100% = 30%
For a settling requirement of 80 ± 1 °C, record the first time after which the reading stays inside 79–81 °C for the specified observation interval. A brief crossing does not count.
# diagnose|What to check if the result is poor
|Trace|Check first
|PV differs from reference|Input type, units, offset and probe position
|Long pulses and repeated swings|Output mode and control period
|PV stalls below target at full output|Available power and heat loss
|Response changed after maintenance|Probe seating, load and airflow
OMRON lists a narrow proportional band and short integral time among possible causes of overshoot. Check the model’s parameter conventions before interpreting those numbers. Review the {pid-vs-on-off|output timing} and compare runs under the same conditions. [2][3]
# faq|Common questions
? Can I copy PID settings to an identical controller?
The connected process determines the response. Compare load, delay, sensor location and output stage before any transfer.
? Does autotuning calibrate the sensor?
No. A controller can regulate tightly around an incorrect reading. Verify the sensor separately.
? Should I run autotune every time the set point changes?
Review performance at the intended operating points. Follow the manufacturer’s criteria and the permitted process limits.`,
`# baseline|整定前记录什么？
保存原控制模式、增益或比例带、时间单位、输出限制和控制周期。记录负载、测温位置及气流。用参考温度核对输入，并确认独立限温功能正常。按对应设备的操作规程执行。[1][2]
若工艺不允许温度越界，应采用经过批准的替代试验方案。欧姆龙介绍了阶跃响应法和极限环法。前者观察输出变化后的响应，后者主动产生振荡。[1]
# plot|整定后怎样读曲线？
@ response|目标为 80 °C 的示意响应，峰值为 86 °C。阴影表示选定的验收带。
若起始温度为 60 °C，要求升温幅度就是 20 °C。峰值超过目标 6 °C，占本次阶跃幅度的 30%。计算时用目标值与初始值之差作分母。
= 超调量 = (86 − 80) / (80 − 60) × 100% = 30%
若稳定要求为 80 ± 1 °C，应记录读数从何时起在规定观察期内始终保持在 79–81 °C。短暂穿过合格区间还不能判定已经稳定。
# diagnose|效果不好时先检查什么？
|曲线现象|优先核对
|PV 与参考温度不符|输入类型、单位、偏移和探头位置
|长脉冲伴随反复波动|输出模式和控制周期
|满输出时仍低于目标并趋于稳定|可用功率和散热
|维护后响应发生变化|探头就位、负载和气流
欧姆龙将比例带过窄、积分时间过短列为可能造成超调的原因。解释这些数值前，应先核对型号的参数定义。复核{pid-vs-on-off|输出时序}，并在相同条件下比较各次记录。[2][3]
# faq|常见问题
? 相同型号的控制器能照搬 PID 参数吗？
实际响应由被控对象决定。移植前应比较负载、滞后、测温位置和输出级。
? 自整定能校准传感器吗？
不能。控制器可能把错误的读数控制得很稳定。传感器需要单独核对。
? 每次更改设定值都要自整定吗？
应评估计划工作点下的表现，并遵守厂家规定及工艺允许范围。`]
},
]
