// Shared with the article index, search, bookmark pages and sitemap.
export const sensorArticles=[
{
 slug:'pt100-temperature-sensor',subject:2,visual:'element',kind:2,refs:['RT','RTA','RC'],tool:'calculators#rtd-converter',
 tags:'pt100 rtd temperature sensor 100 ohm platinum definition how does it work output signal resistance thermometer 铂热电阻 工作原理 温度传感器',
 title:['What is a Pt100 temperature sensor?','Pt100 铂电阻温度传感器的工作原理'],
 intro:['A Pt100 is a platinum resistance temperature detector (RTD) with a nominal resistance of 100 Ω at 0 °C. At 25 °C the common IEC 60751 curve gives 109.73 Ω. The instrument supplies a small current, measures voltage and converts resistance to temperature.','Pt100 是一种铂热电阻（RTD），在 0 °C 时的标称电阻为 100 Ω。按常用的 IEC 60751 曲线，25 °C 时约为 109.73 Ω。仪表提供小电流，测量电压，算出电阻后换算成温度。'],
 body:[`# signal|What signal reaches the instrument?
A bare Pt100 has two ends. The sensing path may be a platinum film on a substrate or a fine winding. Extra wires give the instrument more ways to measure the same element. A {pt100-output-signal|transmitter} can convert that resistance into a current output. [1][3]
@ element|Simplified film element at 0 °C. The patterned path sets the resistance. Both terminals belong to one resistor. [1]
# example|From voltage to a bath temperature
Suppose a four-wire channel applies 0.500 mA and measures 54.867 mV across the element. Dividing millivolts by milliamps gives ohms.
= 54.867 mV ÷ 0.500 mA = 109.734 Ω ≈ 25.00 °C
This assumes negligible self-heating. Use the {pt100-resistance-chart|resistance table} for the curve and check the current against the probe data sheet. A thermocouple input measures a different signal. [1][2] An {thermistor|NTC thermistor} also changes resistance, but its resistance falls as it warms.
# specify|Which details belong on the order?
|Specify|Example|Why it matters
|Element|Pt100, IEC 60751|Sets the conversion curve
|Circuit|Single, three-wire|Must suit the input
|Performance|Class A over the required span|Limits element deviation
|Assembly|Stem, fitting, immersion and cable rating|Determines fit and usable range
Check the {rtd-wiring|lead arrangement} and the {pt100-accuracy|class range} separately. A {pt100-rtd-probe|replacement probe} with identical stem dimensions can still have a different electrical interface. For a probe installed in a {thermowell|thermowell}, check the bore and usable depth against the probe drawing.
# faq|Common questions
? Does a Pt100 deliver 4–20 mA?
Only an assembly with a suitable transmitter can provide that signal. Look for a transmitter model and range before connecting a loop.
? Is a Pt100 always 100 Ω at room temperature?
At 20 °C expect about 107.79 Ω before lead resistance. A 100 Ω reading corresponds to roughly 0 °C. [2]
? Can I use the full table range?
Only if the complete assembly is rated for it. Check element construction, seals, insulation and the specified class interval. [1]`,
`# signal|仪表接收到什么信号？
Pt100 感温元件有两个端点，可以采用基片上的铂薄膜，也可以采用细铂丝绕组。增加引线可以让仪表用不同的方式测量同一个元件。配套的{pt100-output-signal|温度变送器}可将电阻转换为电流信号。[1][3]
@ element|0 °C 时的薄膜元件示意。铂膜走线决定电阻，两端属于同一个电阻元件。[1]
# example|从测得的电压推算槽温
假设四线制通道提供 0.500 mA 电流，在元件两端测得 54.867 mV。毫伏除以毫安，结果就是欧姆。
= 54.867 mV ÷ 0.500 mA = 109.734 Ω ≈ 25.00 °C
算例忽略自热。可查阅{pt100-resistance-chart|电阻分度表}换算温度，并根据探头资料核对激励电流。热电偶输入通道测量的信号不同。[1][2] {thermistor|NTC 热敏电阻}同样靠电阻变化测温，但其阻值随温度升高而下降。
# specify|订货时要说明哪些参数？
|项目|示例|用途
|感温元件|Pt100，IEC 60751|确定换算曲线
|回路|单支三线制|匹配输入通道
|性能|所需温区内达到 A 级|限定元件偏差
|组件|杆径、接头、浸入深度与电缆耐温|核对安装和使用范围
分别核对{rtd-wiring|引线形式}和{pt100-accuracy|精度等级适用范围}。两支{pt100-rtd-probe|探头}的外形尺寸相同，电气接口仍可能不同。若装入{thermowell|保护套管}，还需对照探头图纸核对孔径和可用孔深。
# faq|常见问题
? Pt100 能直接输出 4–20 mA 吗？
需要配套变送器。接入电流回路前，先确认变送器型号和量程。
? Pt100 在室温下也是 100 Ω 吗？
20 °C 时，未计引线电阻的标称值约为 107.79 Ω。100 Ω 对应约 0 °C。[2]
? 可以按整张分度表的范围使用吗？
要看完整组件的额定范围。需核对元件结构、密封、绝缘材料及精度等级对应的温区。[1]`]
},
{
 slug:'pt100-resistance-chart',subject:2,visual:'ptcurve',kind:1,refs:['RT','RTA'],tool:'calculators#rtd-converter',
 tags:'pt100 rtd table pt1000 chart resistance to temperature calculator ohms conversion csv IEC 60751 3850 铂电阻 分度表 电阻值 温度对照表',
 title:['Pt100 and Pt1000 resistance chart and calculator','Pt100 与 Pt1000 电阻分度表及换算器'],
 intro:['At 100 °C a nominal Pt100 reads 138.5055 Ω and a Pt1000 reads 1,385.055 Ω. Choose the element on the nameplate, then enter °C, °F or Ω below. The downloadable table covers −200 to 850 °C in 1 °C steps.','在 100 °C 时，Pt100 的标称电阻为 138.5055 Ω，Pt1000 为 1,385.055 Ω。按铭牌选择元件，输入 °C、°F 或 Ω 即可换算。下载表以 1 °C 为步长，覆盖 −200 至 850 °C。'],
 body:[`! rtd-converter
# table|Temperature and resistance table
For the common 0.00385 platinum family. These are calculated values with extra digits for conversion. Actual uncertainty depends on the probe, leads, current and readout. [1][2]
!platinum-chart
# curve|What curve does the calculator use?
@ ptcurve|Nominal Pt100 response from −200 to 800 °C. The slope decreases as temperature rises. [1]
With t in °C and R₀ equal to the resistance at 0 °C, the Callendar–Van Dusen relation is [1]
= R(t) = R₀ [1 + At + Bt² + C(t − 100)t³]
A = 3.9083 × 10⁻³ and B = −5.775 × 10⁻⁷. Below zero use C = −4.183 × 10⁻¹². Set C to zero at and above 0 °C. The inverse calculation narrows a temperature interval until the calculated resistance matches the input.
# reverse|How do I read a negative temperature?
Select Pt100 and Ω. Enter 60.25584 to obtain −100 °C. For a Pt1000 the equivalent input is 602.5584 Ω. The term containing C matters below zero. A constant 0.385 Ω/°C shortcut would put the Pt100 at 61.5 Ω here. [1][2]
# faq|Common questions
? Why does my two-wire reading look high?
The meter includes both leads. Subtract their combined resistance before inversion or estimate the {rtd-wiring|lead error}.
? Why reject a resistance outside the table?
The specified curve ends at −200 and 850 °C. Check the sensor type, lead continuity and input units before extrapolating.
? Is a displayed digit a guaranteed accuracy?
No. Check the {pt100-accuracy|element tolerance} and the measurement system. The CSV retains six decimals to reduce rounding in further calculations.`,
`! rtd-converter
# table|温度与电阻对照表
适用于常见的 0.00385 系列铂电阻。计算值保留多位小数以便换算。实际测量不确定度还与探头、引线、激励电流和读出仪表有关。[1][2]
!platinum-chart
# curve|换算器采用哪条曲线？
@ ptcurve|−200 至 800 °C 的 Pt100 标称曲线。温度越高，斜率越小。[1]
设 t 为摄氏温度，R₀ 为 0 °C 时的电阻，采用 Callendar–Van Dusen 关系式。[1]
= R(t) = R₀ [1 + At + Bt² + C(t − 100)t³]
A = 3.9083 × 10⁻³，B = −5.775 × 10⁻⁷。零下取 C = −4.183 × 10⁻¹²，0 °C 及以上取 C = 0。反算温度时逐步缩小温度区间，直到计算电阻与输入值相符。
# reverse|如何反查负温？
选择 Pt100，单位选 Ω，输入 60.25584 得到 −100 °C。换用 Pt1000 时，对应电阻为 602.5584 Ω。负温区需要保留含 C 的项。若按固定的 0.385 Ω/°C 估算，Pt100 在这里会算成 61.5 Ω。[1][2]
# faq|常见问题
? 为什么二线制读数偏高？
仪表也测到了两根引线的电阻。反算时先扣除两线总电阻，或估算{rtd-wiring|引线误差}。
? 为什么超出表格范围后不再换算？
本工具采用的曲线限定在 −200 至 850 °C。外推前应先检查元件型号、线路通断及输入单位。
? 显示位数代表测量精度吗？
精度取决于{pt100-accuracy|元件允差}和测量系统。CSV 保留六位小数，方便后续计算时减少舍入误差。`]
},
{
 slug:'rtd-wiring',subject:2,visual:'wiring',kind:0,refs:['RT','RC'],tool:'calculators#lead-error',
 tags:'rtd sensor wiring diagram 2 wire 3 wire 4 wire pt100 connection three four leads resistance Kelvin error 二线制 三线制 四线制 热电阻 接线图 线阻补偿',
 title:['Pt100 RTD wiring diagrams for 2, 3 and 4 wires','Pt100 二线制、三线制与四线制接线图'],
 intro:['A two-wire input reads both leads along with the RTD. A three-wire input estimates lead resistance assuming matched paths. A four-wire input measures voltage on a separate pair. Start by finding which leads share an element end.','二线制输入会把两根引线电阻一起测进去。三线制依靠匹配的引线路径补偿线阻。四线制使用独立的测压线。接线前先确认哪些引线连接到元件的同一端。'],
 body:[`# map|Identify the two ends
@ wiring|One sensing element per drawing. Compare the {dual-pt100|dual-element map}. A and B mark its ends. Duplicated leads join at the sensor. These are functional diagrams. Terminal numbers depend on the instrument. [1][2]
A common three-wire cable has two red wires on end A and a white wire on end B. Check the probe drawing before relying on color. On an isolated three-wire probe the A–A pair gives the low, lead-only reading. [2]
|Input|Sensor leads|Connection principle
|2 wire|A, B|Current and voltage share one pair
|3 wire|A, A, B|Take both A leads separately to the matched input terminals
|4 wire|A, A, B, B|One current and one sense lead at each end
Use the module diagram to identify excitation, sense and any required jumpers. With four leads the high-impedance sense pair carries very little current. With three, a mismatch in lead paths or excitation can leave a residual error. [1]
# error|What does 1 Ω of cable add?
At 0 °C two 0.5 Ω leads make a Pt100 look like 101 Ω. Inverting the nominal curve gives 2.560 °C. Enter the resistance of each conductor at its actual temperature below.
! lead-error
# choice|Choosing a circuit for a retrofit
For an existing cable, compare the worst-case two-wire offset to the allowed error. If it is too large, check support for a third matched conductor or a four-wire channel. Changing a menu setting cannot create a missing sense lead.
# faq|Common questions
? Can I join two same-color leads at the panel?
That loses the independent path used by the compensating input. Keep the leads separate according to the channel diagram.
? Why does a three-wire reading change in the sun?
Different conductor temperatures, sizes or terminal resistances can upset matching. Check the {how-to-test-a-pt100|three resistance readings} before replacing the sensor.
? Can the calculator predict a three-wire error?
It models only uncompensated two-wire resistance. For three wires use the specific input circuit and its mismatch specifications. [1]`,
`# map|先找出元件两端
@ wiring|每幅图对应一只感温元件。可与{dual-pt100|双支示意图}对照。A、B 表示元件两端，重复引线在传感器端相连。图示为功能连接，实际端子号以仪表说明书为准。[1][2]
常见三线制电缆的两根红线接 A 端，白线接 B 端。颜色仅供参考，应核对探头接线图。断开仪表后，在三根线中测量 A–A 这对，只会读到较低的引线电阻。[2]
|输入|引线|连接原理
|二线|A、B|激励与测压共用一对线
|三线|A、A、B|两根 A 线分别接至相应的补偿输入端
|四线|A、A、B、B|每端各接一根激励线和一根测压线
按模块接线图确认激励端、测压端及所需跳线。四线制测压输入阻抗很高，测压线的电流极小。三线制中，引线或激励电流不匹配仍会产生残余误差。[1]
# error|1 Ω 线阻会造成多大误差？
0 °C 时，两根各 0.5 Ω 的引线会让 Pt100 的读数变成 101 Ω，按标称曲线反算为 2.560 °C。下面分别输入各根引线在实际温度下的电阻。
! lead-error
# choice|改造项目如何选线制？
先比较现有电缆最不利条件下的二线制偏差和允许误差。若超限，检查是否可增加第三根匹配引线，或改为四线制通道。仅更改菜单设置无法补足缺少的测压线。
# faq|常见问题
? 可以在仪表端把两根同色线并接吗？
这样会失去补偿所需的独立通路。请按通道接线图分别接入。
? 三线制读数为何在日晒后变化？
各线温度、截面或接触电阻不同都可能破坏匹配。换探头前先检查{how-to-test-a-pt100|三组电阻读数}。
? 计算器能预测三线制误差吗？
本工具只计算未补偿的二线制线阻影响。三线制需结合输入电路和失配指标评估。[1]`]
},
{
 slug:'how-to-test-a-pt100',subject:2,visual:'checkPt',kind:2,refs:['RT','DIAG','RTA'],tool:'calculators#rtd-converter',
 tags:'how to check rtd sensor testing pt100 with multimeter continuity resistance open circuit 三线 万用表 检测 断线 排查',
 title:['How to test a Pt100 sensor with a multimeter','如何用万用表检测 Pt100 传感器'],
 intro:['With the probe isolated, measure each pair in ohms and compare the element resistance with an independent temperature reading. A typical three-wire Pt100 gives one small reading and two similar larger ones.','将探头与仪表隔离后，用电阻档测量所有线对，再按独立测得的温度核对元件电阻。正常的三线制 Pt100 通常有一组较小的读数，另两组较大且相近。'],
 body:[`# setup|Before connecting an ohmmeter
Have the process made safe and the channel de-energized and isolated by qualified personnel. An open sensor can trigger control action. Label conductors before disconnecting. Verify that the terminals go to a passive RTD. Never use ohms mode on an energized circuit or through a transmitter. [2]
Short the meter leads together and record their resistance or use the relative function. Allow the sensing tip and a reference thermometer to stabilize together. At 20 °C the element should be near 107.79 Ω, at 25 °C near 109.73 Ω. [1][3]
# pairs|Work through three readings
@ checkPt|With equal leads, B and C share one end. Each reading includes two lead resistances. The meter leads are already nulled in this example. [1]
In a stable 0 °C reference, suppose AB and AC are both 101.00 Ω and BC is 1.00 Ω. Average the two high readings and subtract the low reading.
= (101.00 + 101.00) ÷ 2 − 1.00 = 100.00 Ω
This estimate assumes lead A equals the average of B and C. Agreement between AB and AC alone cannot prove that. For a critical check use a suitable reference readout and the correct {rtd-wiring|wire configuration}.
# faults|Where to look next
|Observation|Possible cause|Next check
|AB and AC open, BC low|Broken A or open element|Isolate the cable from the probe
|All pairs nearly zero|Short across element|Check terminal bridges
|AB and AC diverge|Unequal paths|Inspect contacts B and C
|Ohms agree, display differs|Input configuration|Check Pt100 vs Pt1000 and wire count
These patterns narrow the search. Leakage, thermal gradients and self-heating can also shift the result. [2]
# faq|Common questions
? Does the continuity buzzer prove a fault?
Buzzer thresholds vary. Read the resistance value and the range indicator.
? How much does one ohm matter?
Near 0 °C an extra 1 Ω corresponds to about +2.56 °C for Pt100. [1]
? Is this a calibration?
A single resistance check can reveal a gross fault. A calibration needs a suitable reference, documented conditions and uncertainty.`,
`# setup|接入电阻表之前
开路可能触发控制动作。先由合格人员将工艺置于安全状态，停电并隔离通道。拆线前做好标记，确认测量端直通无源铂电阻。严禁在带电回路或隔着变送器使用电阻档。[2]
短接万用表表笔，记录表笔电阻或使用相对值功能。将感温端与参考温度计放在一起等到稳定。20 °C 时元件约为 107.79 Ω，25 °C 时约为 109.73 Ω。[1][3]
# pairs|三组读数怎么算？
@ checkPt|假设三根线阻相同，B、C 接同一端。每次读数均含两根引线电阻。算例已扣除万用表表笔电阻。[1]
在稳定的 0 °C 参考环境中，若 AB、AC 均为 101.00 Ω，BC 为 1.00 Ω，取两组较大读数的平均值，再减去较小读数。
= (101.00 + 101.00) ÷ 2 − 1.00 = 100.00 Ω
估算假定 A 线电阻等于 B、C 线阻的平均值。仅凭 AB 与 AC 读数相同无法证明这一点。关键测量请使用合适的参考仪表和正确的{rtd-wiring|接线方式}。
# faults|下一步查什么？
|现象|可能原因|下一步
|AB、AC 开路，BC 较小|A 线或元件断路|分段检查电缆与探头
|三组都接近零|元件两端短接|检查端子跨接
|AB、AC 相差较大|支路阻值不等|检查 B、C 的触点
|电阻正常，显示异常|输入设置错误|核对型号与线制
以上现象可以缩小排查范围。绝缘漏电、温度梯度及自热也可能使读数偏移。[2]
# faq|常见问题
? 能根据通断蜂鸣声判断故障吗？
各仪表的蜂鸣阈值不同。请读取实际电阻和量程指示。
? 多出 1 Ω 影响多大？
0 °C 附近，Pt100 多出 1 Ω 约相当于温度偏高 2.56 °C。[1]
? 这算校准吗？
单点电阻检查可以发现明显故障。校准还需要合适的参考标准、记录测量条件并评估不确定度。`]
},
{
 slug:'pt100-vs-pt1000',subject:2,visual:'comparison',kind:0,refs:['RT','RTA'],tool:'calculators#lead-error',
 tags:'which is better difference between Pt100 and Pt1000 RTD cable resistance current input 铂电阻 对比 区别 长线 精度',
 title:['Pt100 vs. Pt1000 for long cables and low current','Pt100 与 Pt1000 怎么选？线阻与激励电流对比'],
 intro:['At a given temperature, a Pt1000 has ten times the nominal resistance of a Pt100 on the same IEC curve. It reduces the temperature error from a fixed cable resistance. At the same current it also dissipates ten times the power.','在同一条 IEC 标准化曲线下，相同温度时 Pt1000 的标称电阻是 Pt100 的十倍。相同线阻造成的温度误差更小，但在相同电流下，元件发热功率也变为十倍。'],
 body:[`# cable|A two-wire run with 1 Ω of lead resistance
@ comparison|Both probes are at 0 °C. Adding 1 Ω to each nominal resistance and inverting the respective curves gives the two offsets. [1]
A Pt100 input sees 101 Ω, while a Pt1000 input sees 1,001 Ω. The same cable causes about one tenth the temperature error with Pt1000. Correctly configured {rtd-wiring|four-wire sensing} can remove most of this advantage. [1]
# current|What changes at the input?
|At 0 °C|Pt100|Pt1000
|Resistance|100 Ω|1,000 Ω
|Local slope|0.391 Ω/°C|3.908 Ω/°C
|Voltage at 0.5 mA|50 mV|500 mV
|Power at 0.5 mA|0.025 mW|0.250 mW
If the instrument supports it, 0.05 mA through Pt1000 gives the same 50 mV as 0.5 mA through Pt100. The Pt1000 then dissipates 0.0025 mW. Actual {rtd-self-heating|self-heating} depends on heat transfer to the surroundings. [1]
# select|Check the hot end before ordering
At 100 °C a Pt1000 is already about 1,385 Ω. A readout limited to 400 Ω cannot cover that point even if it accepts four leads. Check the curve menu, resistance span, current and permitted cable resistance. [2]
# faq|Common questions
? Which is more accurate?
Compare the specified {pt100-accuracy|tolerance class} over the process range and the complete electronics error. A larger resistance alone gives no class guarantee.
? Can I divide a Pt1000 reading by ten?
Yes for nominal element resistance on the same normalized curve. Remove external series resistance first. Do not divide the temperature by ten.
? Can I swap the probe without changing settings?
Select the matching input type and verify the channel with a known resistance. A Pt100-only device may flag a Pt1000 as overrange.`,
`# cable|两根引线总电阻为 1 Ω 的例子
@ comparison|两支探头都处在 0 °C。分别在标称值上加 1 Ω，再用对应曲线反算，得到图中的温度偏差。[1]
Pt100 通道读到 101 Ω，Pt1000 通道读到 1,001 Ω。相同电缆下，Pt1000 的温度误差约为前者的十分之一。正确配置的{rtd-wiring|四线制测量}可以大幅缩小这一差距。[1]
# current|输入电路有什么变化？
|0 °C 时|Pt100|Pt1000
|电阻|100 Ω|1,000 Ω
|局部斜率|0.391 Ω/°C|3.908 Ω/°C
|0.5 mA 下的电压|50 mV|500 mV
|0.5 mA 下的功率|0.025 mW|0.250 mW
若仪表支持，Pt1000 采用 0.05 mA 就能获得与 Pt100 在 0.5 mA 时相同的 50 mV 信号。此时 Pt1000 的耗散功率为 0.0025 mW。实际{rtd-self-heating|自热温升}还取决于周围介质的传热条件。[1]
# select|订货前检查最高温度下的输入范围
100 °C 时 Pt1000 已约为 1,385 Ω。即使仪表支持四线制，若电阻量程上限为 400 Ω，也无法测到这一点。需确认分度号菜单、电阻范围、激励电流和允许线阻。[2]
# faq|常见问题
? 哪种精度更好？
比较两者在工艺温区内的{pt100-accuracy|允差等级}与仪表的总误差。电阻更大不能保证精度等级更高。
? Pt1000 读数可以除以十吗？
两者采用相同的标准化曲线时，扣除外部串联电阻后，标称电阻可以这样换算。温度值不能除以十。
? 换探头可以不改设置吗？
应选用匹配的分度号并用已知电阻验证通道。仅支持 Pt100 的仪表接入 Pt1000 后可能显示超量程。`]
},
{
 slug:'pt100-accuracy',subject:2,visual:'accuracy',kind:0,refs:['RT'],tool:'calculators#temperature-error',
 tags:'PT100 accuracy tolerance IEC 60751 Class A B AA platinum rtd sensor error precision temperature range 精度等级 允差 A级 B级 误差',
 title:['Pt100 accuracy classes AA, A and B at temperature','Pt100 的 AA、A、B 级允差如何随温度变化？'],
 intro:['At 100 °C the IEC tolerance formulas give ±0.27 °C for AA, ±0.35 °C for A and ±0.80 °C for B. Confirm the class applies at that temperature for the specific element construction. Then budget for the rest of the channel.','在 100 °C 时，按 IEC 允差公式计算，AA 级为 ±0.27 °C，A 级为 ±0.35 °C，B 级为 ±0.80 °C。先确认该结构的等级适用于这一温度，再为回路其他环节预留误差。'],
 body:[`# limits|Compute the limit at the process temperature
Use the absolute value of temperature in °C. In the formulas below x is the magnitude of t. For example, −50 °C and +50 °C both use x = 50. Each number is the magnitude of a symmetric tolerance in °C. [1]
|Class|Limit in °C|0 °C|200 °C
|AA|0.10 + 0.0017x|0.10|0.44
|A|0.15 + 0.002x|0.15|0.55
|B|0.30 + 0.005x|0.30|1.30
@ accuracy|Calculated limits for A and B. The lines show the formula over an illustrative interval. Individual film and wire-wound elements may have different qualified spans. [1]
# budget|Can Class A meet a ±0.50 °C channel limit?
At 100 °C, ±0.35 °C for the element leaves 0.15 °C under worst-case addition. If the readout contributes another 0.10 °C and wiring up to 0.08 °C, the sum is 0.53 °C. That already exceeds the target before installation effects.
A useful next step is to reduce the {rtd-wiring|wiring contribution} or review a tighter class. Record the temperature range beside the class in the purchase specification.
# faq|Common questions
? Is the tolerance a calibration correction?
No. A limit bounds permitted deviation. A correction comes from comparing a particular instrument with a reference.
? Does a reading with two decimals guarantee ±0.01 °C?
The display increment describes resolution. The element, electronics and thermal contact set additional limits.
? Is one tenth DIN the same as AA?
No. TI lists one tenth DIN separately as an industry designation outside IEC 60751. Ask for the actual equation and covered interval. [1]`,
`# limits|按工艺温度计算限值
温度以 °C 表示，下式的 x 取温度 t 的绝对值。例如 −50 °C 和 +50 °C 都代入 x = 50。表中数字是对称允差的绝对值，单位为 °C。[1]
|等级|限值（°C）|0 °C|200 °C
|AA|0.10 + 0.0017x|0.10|0.44
|A|0.15 + 0.002x|0.15|0.55
|B|0.30 + 0.005x|0.30|1.30
@ accuracy|A 级与 B 级允差公式的计算结果。图示区间用于比较，薄膜和绕线元件各自的合格温区可能不同。[1]
# budget|A 级能否满足整条通道 ±0.50 °C 的要求？
100 °C 时，按最不利情况相加，扣除元件的 0.35 °C 后只剩 0.15 °C。若读出仪表还贡献 0.10 °C，接线最多贡献 0.08 °C，总和就是 0.53 °C。尚未考虑安装影响就已超出目标。
可先降低{rtd-wiring|接线误差}，或评估更严格的元件等级。采购技术要求中应将适用温区与精度等级写在一起。
# faq|常见问题
? 允差可以作为校准修正值吗？
不可以。允差限定允许偏差的范围。修正值需要将具体仪表与参考标准进行比较后得到。
? 显示两位小数就能保证 ±0.01 °C 吗？
显示步长反映分辨力。元件、电子电路及热接触还会引入其他误差。
? 1/10 DIN 等同于 AA 级吗？
两者不同。TI 将 1/10 DIN 单独列为 IEC 60751 之外的行业标称。请确认实际允差公式和覆盖温区。[1]`]
},
{
 slug:'rtd-self-heating',subject:2,visual:'heating',kind:1,refs:['RT','DIAG'],tool:'calculators#rtd-heating',
 tags:'Pt1000 self heating excitation current dissipation constant platinum RTD measurement error 自热效应 激励电流 耗散常数',
 title:['RTD self-heating and excitation current','铂电阻自热误差与激励电流'],
 intro:['An RTD warms up when the measuring current flows. Halving that current cuts the electrical power to one quarter at a fixed resistance. To estimate the temperature rise, use the probe’s dissipation constant in the actual medium.','测量电流流过铂电阻会使元件升温。电阻不变时，电流减半，功率降至四分之一。估算温升要用探头在实际介质中的耗散系数。'],
 body:[`# model|Estimate the steady rise
For continuous excitation, current I in mA and resistance R in Ω, divide the electrical power in mW by dissipation constant D in mW/°C. The estimate uses the resistance at the medium temperature and assumes a small rise. [1]
= P = I² R / 1000 mW     ΔT ≈ P / D
@ heating|At 100 Ω, doubling the current from 0.5 to 1 mA raises the power from 0.025 to 0.100 mW. [1]
! rtd-heating
# units|Check the units on the data sheet
A dissipation constant of 2.5 mW/°C corresponds to a thermal resistance of 0.4 °C/mW. At 0.025 mW either calculation gives 0.010 °C. Enter 2.5 in the calculator. If the data sheet gives only °C/mW, take the reciprocal first.
Air speed, fluid motion and immersion affect heat transfer. A value measured in moving water may seriously understate the rise in still air. Use the relevant manufacturer data. [1]
# check|Compare two excitation settings
If the instrument permits it, keep the bath and immersion stable and compare readings at two approved currents after settling. A shift that tracks current squared suggests self-heating. Check for readout gain changes and drift before assigning a correction. [2]
# faq|Common questions
? Is less current always better?
The signal voltage also falls. Confirm the readout noise and resolution remain adequate. [1]
? Does four-wire sensing remove self-heating?
It suppresses lead voltage error. Current still heats the sensing element.
? Does the calculation apply to pulses?
It gives the steady estimate. Pulse width, duty cycle and thermal response affect the transient result.`,
`# model|估算稳态温升
连续激励时，电流 I 用 mA，电阻 R 用 Ω，先求出以 mW 为单位的电功率，再除以单位为 mW/°C 的耗散系数 D。计算采用介质温度下的电阻，假定温升较小。[1]
= P（mW）= I² R / 1000     ΔT ≈ P / D
@ heating|电阻为 100 Ω 时，电流从 0.5 mA 增至 1 mA，功率从 0.025 mW 增至 0.100 mW。[1]
! rtd-heating
# units|先看数据表上的单位
耗散系数 2.5 mW/°C 对应热阻 0.4 °C/mW。功率为 0.025 mW 时，两种算法都得到 0.010 °C。计算器中应填 2.5。若厂家只给出 °C/mW，先取倒数。
风速、液体流动及浸入深度均会影响传热。用流动水中的数据估算静止空气中的温升，可能严重低估误差。应采用对应工况的厂商数据。[1]
# check|比较两档激励电流
若仪表允许，保持槽温和浸入深度稳定，在两档允许的电流下分别等待稳定后读数。若偏差随电流平方变化，可能存在自热。修正前还应排查仪表增益变化和漂移。[2]
# faq|常见问题
? 激励电流越小越好吗？
电流减小时信号电压也会降低。需确认仪表噪声和分辨力仍满足要求。[1]
? 四线制能消除自热吗？
四线制可减小引线压降带来的误差。测量电流仍会使元件发热。
? 可以用来计算脉冲激励吗？
本工具估算稳态温升。瞬态结果还受脉宽、占空比与热响应影响。`]
},
{
 slug:'thermocouple-connectors',subject:0,visual:'plugs',kind:0,refs:['STD','MINI','CC','TI','WIRE'],tool:'reference-tables',
 tags:'thermocouple connectors mini plug socket standard round flat pins polarity type k j yellow green 接插件 热电偶插头 正负极',
 title:['Thermocouple connectors: standard or miniature?','热电偶连接器怎么选？标准型与微型的区别'],
 intro:['Match the thermocouple letter, contact material, polarity and mating dimensions. Standard plugs commonly use round pins and miniature plugs use flat blades. Check the conductor diameter and the temperature at the connector before choosing a part.','先核对分度号、触点材料、极性和配合尺寸。常见标准型插头用圆插针，微型用扁插片。选定型号前，还要核对导体直径和接头所在位置的温度。'],
 body:[`# identify|Read the markings on both halves
A handheld meter has a miniature Type K input. A probe marked K with round pins has the right thermoelectric type but needs a compatible transition. Choose a K adapter with the appropriate socket and plug. Trace the marked + and − all the way to the input. [1][2]
@ plugs|Two common Type K formats in ANSI yellow. The marks are illustrative. Follow the markings on the actual parts. [1][2][3]
The same letter can come in two colors. A Type K housing may be yellow under ANSI or green under IEC. Check the {thermocouple-wire-color-code|color chart} before joining parts from different suppliers. [3]
# fit|Will a 20 AWG conductor fit?
Check the stripped conductor against the terminal limit. The dimensions below apply to two TC Ltd connector series with the washer fitted. Cable entry and strain relief have separate limits. [1][2]
|Example series|Pin shape|Max. conductor
|Standard|Round|1.29 mm
|Miniature|Flat|0.80 mm
A solid 20 AWG conductor is about 0.81 mm across, just above the miniature rating. A solid 24 AWG conductor is about 0.51 mm. For the thicker wire, select a rated termination or confirm compatibility with the manufacturer. Keep every strand intact on stranded cable. [5]
# gradient|Why does the reading drift near a hot panel?
If a copper splice replaces a length of {type-k-thermocouple-wire|Type K wire} across a temperature difference, the missing section changes the voltage reaching the meter. The {cold-junction-compensation|reference sensor} at the meter measures its own terminal temperature. It cannot measure a remote splice. [4]
Check the contact alloys and look for a temperature gradient between the front and back of the connector. Keep the connection away from hot surfaces and check the housing rating at that location.
# faq|Common questions
? Does a yellow plug prove the probe is Type K?
No. Check the letter and the wiring inside the plug. A replacement housing may have been fitted to another probe.
? Can I use a Type J plug on a Type K probe?
Select K contacts for a K circuit. A J connector can introduce an error across a gradient, even if the pins fit.
? Does changing the adapter change the meter setting?
No. Select the probe type on the instrument and verify that the adapter preserves polarity.`,`# identify|核对插头和插座的标记
假设手持表使用微型 K 型输入，探头上标着 K，却带圆插针。分度号相同，机械接口不同，需要选用两端接口都匹配的 K 型转接件。从探头到仪表逐段核对 + 和 − 标记。[1][2]
@ plugs|按 ANSI 配色绘制的两种 K 型插头。极性位置仅为示意，接线时以实物标记为准。[1][2][3]
同一个分度号可能对应两种颜色。K 型外壳按 ANSI 常用黄色，按 IEC 常用绿色。混用不同供应商的部件前，先查{thermocouple-wire-color-code|热电偶色标表}。[3]
# fit|20 AWG 导线装得下吗？
把剥去绝缘层的导体直径与端子上限比较。下表是 TC Ltd 两个系列保留垫片时的参数。电缆入口和夹紧件还有各自的尺寸要求。[1][2]
|示例系列|插针形状|导体直径上限
|标准型|圆形|1.29 mm
|微型|扁平|0.80 mm
20 AWG 实芯导体直径约 0.81 mm，略大于这款微型端子的上限。24 AWG 实芯导体约 0.51 mm。遇到粗线，应选适配的端子或向厂家确认。多股线要保留全部股线。[5]
# gradient|热面板附近的读数为什么会漂移？
若用铜线代替一段两端存在温差的{type-k-thermocouple-wire|K 型热电偶线}，仪表收到的电压就会变化。仪表的{cold-junction-compensation|冷端补偿传感器}只测自身端子温度，无法测出远处接头的温度。[4]
核对触点合金，并检查接头前后是否存在温差。将接头布置在远离高温表面的位置，按当地实际温度核对外壳耐温等级。
# faq|常见问题
? 黄色插头能证明探头是 K 型吗？
不能。还要查看分度号和内部接线。更换过的插头外壳可能与探头不符。
? K 型探头能配 J 型插头吗？
K 型回路应选 K 型触点。即使插得进去，J 型接头跨越温差时也可能引入误差。
? 换转接头后仪表会自动切换分度号吗？
不会。按探头类型设置仪表，核实转接前后极性一致。`]
},
{
 slug:'type-k-thermocouple-wire',subject:0,visual:'gauge',kind:0,refs:['WIRE','CC','IEC3'],tool:'reference-tables',
 tags:'k type thermocouple wire KX extension cable AWG diameter solid stranded insulation FEP fiberglass K型热电偶线 补偿导线 线径 玻纤',
 title:['Type K thermocouple wire: gauge, insulation and KX cable','K 型热电偶线选型与 KX 延长线的区别'],
 intro:['Use thermocouple-grade wire to form a Type K measuring junction. Use KX extension cable within its specified range to carry the signal to the instrument. Check the hottest point along the cable route as well as the temperature at the tip.','制作 K 型测量端应选热电偶级线材。把信号送到仪表可用 KX 延长线，并遵守其适用温度范围。除了测量端温度，还要核对线缆沿途最高温度。'],
 body:[`# grade|Which section needs thermocouple-grade wire?
The positive Type K leg is nickel-chromium and the negative leg is nickel-aluminum. Match the pair and polarity through every termination. The X in KX identifies extension grade. Check the supplier’s extension tolerance and temperature interval before routing it through a warm enclosure. [1][2][3]
A sheath can protect the measuring end while an exposed cable exits the head. Locate that transition on the assembly drawing. Start the {thermocouple-extension-wire|extension cable} only where its rating allows.
# gauge|Compare 20 and 24 AWG
@ gauge|Approximate bare solid conductor diameters. The higher gauge number gives the smaller diameter. [1]
A 20 AWG solid leg has roughly 2.5 times the cross-sectional area of a 24 AWG solid leg. At the same length and alloy, that lowers resistance. For the loop, add the resistance of each alloy leg. Check the instrument’s source resistance limit.
For stranded wire, look up the bundle diameter. For a gland, use the finished cable dimensions. Neither can be read directly from the solid-wire sketch. [1]
# rating|A cable route reaches 230 °C
These three Type K catalog entries have different construction and insulation ratings. The temperature column refers to the insulation in this catalog. [1]
|Tempco part|AWG|Insulation|°C
|TCWR-1061|20 solid|FEP|204
|TCWR-1025|20 solid|Glass fiber|482
|TCWR-1040|24 stranded|Glass fiber|482
At 230 °C, the FEP entry is 26 °C over its rating. Both glass fiber entries pass this temperature check. Next check moisture, flexing, abrasion, {thermocouple-connectors|terminal size} and the temperature limits of every joint. A cooler route may solve the problem without changing the probe.
# faq|Common questions
? Is the red wire positive on a US Type K pair?
ANSI Type K uses red for negative and yellow for positive. IEC uses white for negative and green for positive. Confirm the standard. [2]
? Does a thicker wire change the Type K voltage table?
No. The nominal curve depends on the alloy pair. Wire size affects loop resistance and the thermal behavior of a bare junction.
? Can I make a hot junction from KX?
Specify thermocouple-grade material for the measuring junction. Extension specifications cover a more limited temperature interval. [3]`,`# grade|哪一段需要热电偶级线材？
K 型正极为镍铬合金，负极为镍铝系合金。每处接头都要保持合金配对和极性一致。KX 中的 X 表示延长型。穿过高温箱体前，核对厂家给出的延长线允差和适用温度区间。[1][2][3]
探头测量端可能有护套保护，接线头外却是裸露在环境中的绝缘电缆。在装配图上找到过渡位置，确认该处温度符合要求后再接{thermocouple-extension-wire|延长线}。
# gauge|20 与 24 AWG 怎么比较？
@ gauge|实芯裸导体的近似直径。AWG 数字越大，导体越细。[1]
20 AWG 实芯导体的截面积约为 24 AWG 的 2.5 倍。在长度和合金相同的条件下，粗线的电阻更低。计算回路电阻时，分别查两种合金的电阻再相加，并与仪表允许的信号源电阻比较。
多股线应查线束直径。选择电缆密封接头时应看成品外形尺寸。这两个尺寸都不能直接套用实芯线示意图。[1]
# rating|线缆沿途最高温度为 230 °C 时怎么选？
以下是 Tempco 目录中三款 K 型线材。温度列只表示该目录列出的绝缘耐温值。[1]
|Tempco 型号|AWG|绝缘|°C
|TCWR-1061|20 实芯|FEP|204
|TCWR-1025|20 实芯|玻纤|482
|TCWR-1040|24 多股|玻纤|482
在 230 °C 处，这款 FEP 线超出额定值 26 °C。两款玻纤线都通过了这一项温度筛选。接下来还要核对潮湿、弯折、磨损、{thermocouple-connectors|端子尺寸}和各接头的耐温限制。有时改走较冷的路径就能保留原探头。
# faq|常见问题
? 美标 K 型线的红线是正极吗？
ANSI 配色中红色为负极，黄色为正极。IEC 配色中白色为负极，绿色为正极。先确认使用的标准。[2]
? 换粗线会改变 K 型分度表吗？
不会。标称曲线由合金配对决定。线径会影响回路电阻及裸露测量端的热响应。
? 可以用 KX 做测量端吗？
测量端应指定热电偶级线材。延长线的允差只在较窄的温度区间内有保证。[3]`]
},
{
 slug:'type-j-thermocouple',subject:0,visual:'typeJ',kind:2,refs:['M','TI','CC'],tool:'reference-tables',
 tags:'j type thermocouple iron constantan type j vs k temperature chart mv table fahrenheit color code J型热电偶 分度表 铁 康铜 毫伏 温度',
 title:['Type J thermocouple chart and polarity','J 型热电偶分度表与正负极识别'],
 intro:['Type J uses iron on the positive leg and constantan on the negative leg. At 100 °C it produces 5.269 mV relative to 0 °C. With the terminals at 25 °C a raw voltmeter should read about 3.992 mV for the same tip.','J 型热电偶正极为铁，负极为康铜。测量端 100 °C、参考端 0 °C 时，标称热电势为 5.269 mV。若参考端为 25 °C，普通毫伏表的读数约为 3.992 mV。'],
 body:[`# chart|Type J millivolts with a 0 °C reference
These selected ITS-90 values are rounded to 0.001 mV. The {type-k-j-t-thermocouples|K, J and T comparison} explains how to choose a type. Check the probe manufacturer’s service limits before using a temperature from a reference table. [1]
|°C|°F|Type J (mV)
|-100|-148|-4.633
|0|32|0.000
|25|77|1.277
|50|122|2.585
|100|212|5.269
|200|392|10.779
|300|572|16.327
|400|752|21.848
|500|932|27.393
|600|1112|33.102
@ typeJ|At 100 °C the J curve is 1.173 mV above the K curve. Both use a 0 °C reference. [1]
# raw|Why does the meter show less than 5.269 mV?
A raw millivolt reading depends on both junction temperatures. Look up both temperatures in the J column. Subtract the terminal value from the tip value. [1][2]
= 5.269 mV − 1.277 mV = 3.992 mV
A J channel with {cold-junction-compensation|cold junction compensation} accounts for the terminal temperature internally. With a calibrated simulator, check which device supplies the reference correction so it is applied once.
# identify|Which wire goes to the positive terminal?
|Code|Positive iron|Negative constantan
|ANSI J|White|Red
|IEC J|Black|White
White changes polarity between these codes. Confirm the standard and the J marking on both {thermocouple-connectors|connector halves} before relying on color. Inspect exposed iron for corrosion if the cable has been wet. [3]
# faq|Common questions
? Can I leave the input on K after installing a J probe?
No. Even at a 0 °C reference, the 5.269 mV signal from a 100 °C J probe corresponds to about 128.54 °C on a K input.
? Does zero millivolts mean 0 °C?
Equal junction temperatures give zero net voltage at any temperature for a uniform pair. A short can also give a near-zero reading.
? Can I use the chart to certify accuracy?
The chart gives nominal values. A calibration needs a reference, controlled conditions and an uncertainty assessment.`,`# chart|参考端为 0 °C 的 J 型毫伏表
下表摘选 ITS-90 分度值，保留到 0.001 mV。选型可参考{type-k-j-t-thermocouples|K、J、T 型对比}。使用前还应核对探头厂家给出的工作温度范围。[1]
|°C|°F|J 型 (mV)
|-100|-148|-4.633
|0|32|0.000
|25|77|1.277
|50|122|2.585
|100|212|5.269
|200|392|10.779
|300|572|16.327
|400|752|21.848
|500|932|27.393
|600|1112|33.102
@ typeJ|测量端为 100 °C 时，J 型比 K 型高 1.173 mV。两条曲线均以 0 °C 为参考端温度。[1]
# raw|为什么毫伏表读数小于 5.269 mV？
直接测出的毫伏值取决于两端的温度。在 J 型分度表中分别查到测量端与接线端的数值，再用前者减去后者。[1][2]
= 5.269 mV − 1.277 mV = 3.992 mV
开启{cold-junction-compensation|冷端补偿}的 J 型输入会在内部计入接线端温度。若接入校准用模拟器，先查清由哪台设备负责参考端修正，避免重复补偿。
# identify|哪根线接正极？
|色标|正极铁|负极康铜
|ANSI J|白|红
|IEC J|黑|白
白线在两套标准中的极性相反。按颜色判断前，核实色标标准和{thermocouple-connectors|插头、插座}上的 J 型标记。若线缆曾受潮，还要检查外露铁线有无锈蚀。[3]
# faq|常见问题
? 换成 J 型探头后能保留 K 型设置吗？
不能。参考端为 0 °C 时，100 °C 的 J 型探头输出 5.269 mV，K 型输入会将其换算成约 128.54 °C。
? 读数为零毫伏就代表 0 °C 吗？
对于均匀的一对导体，两端同温时净电压为零，此时两端可以处于其他温度。短路也可能出现接近零的读数。
? 对照分度表就能确认精度吗？
分度表提供标称值。校准还需要参考标准、受控条件和不确定度评估。`]
}
]
