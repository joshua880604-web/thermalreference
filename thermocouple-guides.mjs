// Keep section IDs aligned across languages. EMF tables use a 0 °C reference.
export const thermocoupleGuides=[
{
 slug:'type-t-thermocouple',subject:0,kind:0,visual:'coldPair',refs:['CC','M','IEC3','TI'],tool:'calculators#thermocouple-output',
 tags:'t type thermocouple range type t thermocouple wire accuracy chart copper constantan tx polarity connector low temperature freezer K vs T T型热电偶 铜 康铜 延长线 低温 负毫伏',
 title:['Type T thermocouple wire, temperature range and subzero readings','T 型热电偶的导线、温度范围和零下读数'],
 intro:['A Type T thermocouple pairs a positive copper lead with a negative copper–nickel lead. Its ITS-90 reference curve runs from −270 to 400 °C. A cold probe connected to warmer terminals produces a negative raw voltage even with correct polarity.','T 型热电偶的正极为铜，负极为铜镍合金。ITS-90 参考曲线覆盖 −270 至 400 °C。当探头比端子冷时，即使极性正确，端子原始电压也为负。'],
 body:[`# wire|Follow the copper leg
@ coldPair|A Type T tip in a cold chamber and an isothermal terminal block outside it. The meter reads the difference between the two reference voltages. [1][2]
The negative leg is often called constantan. On an ANSI pair the lead colors are blue (+) and red (−). On an IEC pair they are brown (+) and white (−). Confirm the markings on the {thermocouple-connectors|connector} as well. [1]
One copper leg does not make ordinary two-core copper cable a suitable extension. Replacing the negative alloy with copper moves its transition to the splice. Specify TX cable for the applicable temperature interval and verify the {thermocouple-extension-wire|extension grade}. [3][4]
# cold|Why does a freezer probe give −1.749 mV?
With the tip at −20 °C and both terminals at 25 °C, subtract the terminal value of 0.992 mV from the tip value of −0.757 mV. The expected reading is about −1.749 mV. Select T below, enter −20 for the tip and leave the reference at 25. [2][4]
! thermocouple-output
|Tip, °C|Table at 0 °C, mV|Raw at 25 °C, mV
|−20|−0.757|−1.749
|0|0.000|−0.992
|25|0.992|0.000
|100|4.279|3.287
An instrument displaying compensated temperature should already account for its terminals. Applying {cold-junction-compensation|compensation} a second time shifts the result.
# range|Check the low end on the purchase order
For service at −80 °C, request the complete assembly rating, insulation flexibility at that temperature, moisture sealing and the tolerance that applies there. A room-temperature accuracy statement alone leaves the low point unverified. Ask for a comparison near the operating point. [1][2]
# faq|Common questions
? Can I use a Type K input at −20 °C?
With 25 °C terminals the wrong K curve would indicate about −19.24 °C. The apparent agreement at one point can hide a {thermocouple-failure-symptoms|configuration error}.
? Does zero mV mean the tip is at zero degrees?
It means equal junction temperatures in the ideal circuit. The tip may be at room temperature.
? Is 400 °C the rating of my lead insulation?
It is the upper end of the reference function. Check the insulation, seal and transition ratings separately. [2]`,
`# wire|沿铜导线核对极性
@ coldPair|测量端在低温箱内，等温端子排在箱外。毫伏表测得两处参考热电势之差。[1][2]
负极合金常称为康铜。ANSI 线对为蓝正红负，IEC 线对为棕正白负。还要核对{thermocouple-connectors|连接器}上的极性标记。[1]
正极虽然是铜，普通双芯铜线仍不能直接用来延长这对导线。若将负极合金也换成铜，负极向铜的过渡点就移到了接头。要按实际温区选用 TX 电缆，并核实{thermocouple-extension-wire|延长线等级}。[3][4]
# cold|冷冻箱探头为什么测到 −1.749 mV？
测量端为 −20 °C，两个端子均为 25 °C。用测量端的 −0.757 mV 减去端子的 0.992 mV，得到约 −1.749 mV。下方选 T 型，测量端填 −20，参考端保持 25。[2][4]
! thermocouple-output
|测量端 °C|参考端为 0 °C 时的表值 mV|端子为 25 °C 时的原始值 mV
|−20|−0.757|−1.749
|0|0.000|−0.992
|25|0.992|0.000
|100|4.279|3.287
显示补偿后温度的仪表通常已计入端子温度。若再做一次{cold-junction-compensation|冷端补偿}，结果就会偏移。
# range|采购时怎样核对低温端？
若要在 −80 °C 使用，应索取整支探头的工作温限、线缆低温柔性、密封防潮资料，以及该温区适用的允差。只有室温精度数据还无法确认低温表现，可要求在工作点附近进行比对。[1][2]
# faq|常见问题
? 在 −20 °C 附近能借用 K 型输入吗？
端子为 25 °C 时，误用 K 型曲线会显示约 −19.24 °C。单点读数接近，可能掩盖{thermocouple-failure-symptoms|设置错误}。
? 零毫伏就是探头处于零摄氏度吗？
理想回路中表示两端等温，探头也可能处于室温。
? 400 °C 是引线绝缘层的额定温度吗？
这是分度函数的温度上限。应分别查绝缘层、密封和过渡接头的额定温度。[2]`]
},
{
 slug:'type-e-thermocouple',subject:0,kind:1,visual:'emfSlope',refs:['CC','N','TI'],tool:'calculators#tc-sensitivity',
 tags:'type e thermocouple wire color e type thermocouple sensitivity microvolts per degree output voltage range chromel constantan E型热电偶 镍铬 铜镍 灵敏度 色标 塞贝克系数',
 title:['Type E thermocouple sensitivity, wire colors and voltage range','E 型热电偶的灵敏度、线色与电压范围'],
 intro:['Type E uses nickel–chromium on the positive side and copper–nickel on the negative side. From 0 to 100 °C it produces about 63.19 µV per degree on average. The same interval gives about 40.96 µV per degree for Type K.','E 型正极为镍铬，负极为铜镍。在 0 至 100 °C 之间，平均每度约变化 63.19 µV。相同区间内，K 型平均每度约变化 40.96 µV。'],
 body:[`# slope|How much signal does one degree buy?
@ emfSlope|Average change from 0 to 100 °C with a fixed reference. The bars compare voltage response, with no allowance for sensor tolerance or noise. [2][3]
Subtract the two reference EMFs, convert millivolts to microvolts and divide by the temperature change. Use the full precision of the function before rounding. Compare K and E below. [2]
! tc-sensitivity
|Type E interval|Mean sensitivity
|−100 to 0 °C|52.37 µV/°C
|0 to 100 °C|63.19 µV/°C
|300 to 400 °C|79.10 µV/°C
For a 10 µV input increment, the middle interval gives an equivalent step of about 0.16 °C. This estimate omits drift, noise, calibration uncertainty and reference-junction error. For a local slope near 350 °C, use 349 and 351 °C. [3]
# input|Will the meter accept the full signal?
The Type E curve covers −270 to 1000 °C. At 800 °C it gives 61.017 mV relative to 0 °C. With 25 °C terminals, the raw signal is about 59.522 mV. A hypothetical ±50 mV front end would clip before compensation. Verify input headroom at both extremes of the terminal temperature. [2][3]
# leads|Check both colors and both alloys
ANSI uses purple (+) and red (−). IEC uses violet (+) and white (−). Compare the {thermocouple-wire-color-code|wire chart} with the actual marking. A Type K positive leg also uses nickel–chromium, but its negative leg differs. Use connectors and extension cable specified for E. [1]
# faq|Common questions
? Does higher sensitivity guarantee better accuracy?
It can reduce the temperature effect of a given voltage error. Probe tolerance and installation still contribute.
? Is the average slope the Seebeck coefficient at the midpoint?
It is a finite-interval estimate. The local coefficient is the derivative at one temperature. [3]
? Can I substitute the T curve because both negative wires are called constantan?
No. The complete pairs follow different curves. At 100 °C, {type-t-thermocouple|Type T} gives 4.279 mV and E gives 6.319 mV relative to zero. [2]`,
`# slope|温度变化一度，信号变化多少？
@ emfSlope|固定参考端，比较 0 至 100 °C 的平均电压变化。这里只比较电压响应，未计入探头允差和噪声。[2][3]
将两端点的参考热电势相减，毫伏换成微伏，再除以温差。计算时保留分度函数的完整精度，最后取舍。可在下方分别选择 K 型和 E 型比较。[2]
! tc-sensitivity
|E 型温区|平均灵敏度
|−100 至 0 °C|52.37 µV/°C
|0 至 100 °C|63.19 µV/°C
|300 至 400 °C|79.10 µV/°C
若输入端电压步长为 10 µV，按中间一行估算，相当于约 0.16 °C。这个估算未计入漂移、噪声、校准不确定度与参考端误差。想估算 350 °C 附近的局部斜率，可输入 349 和 351 °C。[3]
# input|仪表能接收完整信号吗？
E 型分度曲线覆盖 −270 至 1000 °C。测量端 800 °C、参考端 0 °C 时为 61.017 mV。端子改为 25 °C 后，原始信号约为 59.522 mV。假如前端量程为 ±50 mV，信号在补偿前就会超量程。应分别按端子温度的两个极限核对输入余量。[2][3]
# leads|两根导线的颜色和合金都要查
ANSI 为紫正红负，IEC 为紫正白负。将{thermocouple-wire-color-code|色标表}与实物标识比对。K 型正极也用镍铬，但负极不同。应选明示适用于 E 型的连接器和延长线。[1]
# faq|常见问题
? 灵敏度更高就一定更准吗？
同样的电压误差对应的温度误差可能更小。探头允差及安装条件仍会影响结果。
? 区间平均斜率就是中点的塞贝克系数吗？
区间平均值只能用于估算。局部系数是某一点的电压对温度的导数。[3]
? T 型和 E 型负极都叫康铜，可以共用曲线吗？
不能。两对合金的分度曲线不同。测量端 100 °C、参考端 0 °C 时，{type-t-thermocouple|T 型}为 4.279 mV，E 型为 6.319 mV。[2]`]
},
{
 slug:'type-n-thermocouple',subject:0,kind:0,visual:'nickelPair',refs:['CC','N','IEC3','TI'],tool:'calculators#tc-mismatch',
 tags:'n type thermocouple type n thermocouple wire type k vs n nicrosil nisil NX wire colour high temperature drift N型热电偶 高温 稳定性 镍铬硅 镍硅镁',
 title:['Type N vs. Type K thermocouples at high temperature','高温测量怎样比较 N 型和 K 型热电偶？'],
 intro:['Type N uses a Nicrosil positive leg and a Nisil negative leg. Its reference curve spans −270 to 1300 °C. When replacing a Type K probe, review the complete measurement path. A Type K input will interpret the Type N voltage incorrectly.','N 型正极为镍铬硅合金 Nicrosil，负极为镍硅镁合金 Nisil，分度曲线覆盖 −270 至 1300 °C。用它替换 K 型探头时，要复核整条测量链。K 型输入会按错误曲线解释 N 型信号。'],
 body:[`# compare|Compare the same temperature and reference
@ nickelPair|At 800 °C and a 0 °C reference, the Type N signal is about 4.821 mV lower than Type K. Values are rounded after subtraction. [2]
OMEGA lists Type N as a high-temperature alternative to K with improved stability. To judge the benefit on a particular furnace, compare drift over a defined exposure time with the same atmosphere, protection, diameter and immersion. Request initial tolerance and long-term drift separately. [1]
|Tip at 0 °C reference|N, mV|K, mV
|100 °C|2.774|4.096
|400 °C|12.974|16.397
|800 °C|28.455|33.275
|1000 °C|36.256|41.276
# mismatch|What would a K channel display?
With an N probe at 800 °C and terminals at 25 °C, the raw signal is about 27.796 mV. An instrument set to K adds its own K reference of about 1.000 mV. Inverting the K curve gives 692.06 °C, about 108 °C low. Choose N for the probe, K for the instrument and 800 °C for the tip to reproduce this example. [2][4]
! tc-mismatch
At equal tip and terminal temperatures, both curves produce zero raw signal. A room-temperature check can therefore miss this particular error. Confirm at a second known point using the {thermocouple-calibration|comparison method}.
# path|What changes with the probe?
Verify N or NX markings on the appropriate cable, matching connector contacts, polarity and the receiving channel. ANSI N uses orange (+) and red (−), while IEC uses pink (+) and white (−). Verify the cable’s own temperature limits. [1][3]
For a head transmitter, locate where the thermocouple conductors end. Downstream of a 4–20 mA transmitter, verify current scaling at the receiver. The thermocouple setting belongs at the transmitter.
# faq|Common questions
? Is N rated higher than K?
The NIST curve ends at 1300 °C for N and 1372 °C for K. The assembly rating depends on construction and service. [2] At 1,200 °C, see {type-k-vs-type-n-thermocouple-drift#diameter|how probe diameter affected drift in a furnace test}.
? Can I reuse KX extension wire?
Specify cable qualified for Type N. An incompatible section across a temperature gradient adds an error. [3]
? Does the 108 °C error apply at all temperatures?
No. It varies with both temperatures. A fixed offset cannot correct a {thermocouple-failure-symptoms|wrong input curve}.`,
`# compare|在相同温度与参考条件下比较
@ nickelPair|测量端 800 °C、参考端 0 °C 时，N 型比 K 型低约 4.821 mV。差值按未取舍的数据计算。[2]
OMEGA 将 N 型列为高温下稳定性更好的 K 型替代选择。要判断具体炉子的收益，需在相同气氛、保护结构、直径和插深下，比较规定暴露时间后的漂移。初始允差和长期漂移应分别索取。[1]
|测量端温度，参考端 0 °C|N 型 mV|K 型 mV
|100 °C|2.774|4.096
|400 °C|12.974|16.397
|800 °C|28.455|33.275
|1000 °C|36.256|41.276
# mismatch|误用 K 型输入会显示多少？
N 型测量端 800 °C、端子 25 °C 时，原始信号约为 27.796 mV。误设为 K 型的仪表加上约 1.000 mV 的 K 型参考值，再按 K 型曲线反查，得到 692.06 °C，偏低约 108 °C。下方探头选 N，仪表选 K，测量端填 800 即可复算。[2][4]
! tc-mismatch
当探头和端子等温时，两种分度号的原始输出都为零。仅在室温下检查可能漏掉这种错误。可按{thermocouple-calibration|比较校准方法}增加第二个已知温度点。
# path|更换探头还要查什么？
按线段用途核对 N 或 NX 标识、连接器触点材料、极性及接收通道。ANSI 的 N 型为橙正红负，IEC 为粉正白负。电缆本身的温限也要单独核对。[1][3]
使用头部变送器时，先找出热电偶导线终止的位置。若变送器输出 4–20 mA，下游接收端需核对电流量程，热电偶分度号应在变送器端设置。
# faq|常见问题
? N 型上限高于 K 型吗？
NIST 参考曲线上限分别为 N 型 1300 °C、K 型 1372 °C。成品额定温度还取决于结构和工况。[2]长期在 1,200 °C 下测温时，可参考{type-k-vs-type-n-thermocouple-drift#diameter|炉内试验中探头外径对漂移的影响}。
? 可以沿用 KX 延长线吗？
应选经确认适合 N 型的线缆。不同材料跨越温度梯度时会引入误差。[3]
? 所有温度下都会偏低 108 °C 吗？
偏差随测量端和端子温度变化。固定偏移量无法修正{thermocouple-failure-symptoms|分度曲线错选}。`]
},
{
 slug:'type-r-vs-type-s-thermocouple',subject:0,kind:0,visual:'platinumPair',refs:['CC','M','IEC3','N'],tool:'calculators#tc-mismatch',
 tags:'type s thermocouple r type thermocouple range platinum rhodium wire extension compensating wire RX SX voltage chart type s vs r 铂铑 热电偶 S型 R型 补偿导线 高温',
 title:['Type S vs. Type R thermocouples, platinum wire and voltage tables','S 型与 R 型热电偶的铂铑丝、补偿导线及分度表'],
 intro:['The positive leg contains nominally 10% rhodium in Type S and 13% in Type R. Both use platinum on the negative side. Their outputs are close near 100 °C but differ by about 1.28 mV at 1200 °C with a 0 °C reference.','S 型正极为铂铑 10，R 型正极为铂铑 13，两者负极均为铂。两种热电偶在 100 °C 附近的输出很接近。参考端为 0 °C 时，到 1200 °C 两者已相差约 1.28 mV。'],
 body:[`# table|Where the curves separate
@ platinumPair|Voltage difference R minus S, calculated before rounding. The increasing gap makes a single low-temperature identification test unreliable. [2][4]
Both ITS-90 functions cover −50 to 1768.1 °C. The table uses millivolts with the reference at 0 °C. Specify the protection assembly, atmosphere, exposure time and supplier’s working limit separately. OMEGA flags contamination risks for both platinum pairs. [1][2]
|Tip, °C|S, mV|R, mV
|100|0.646|0.647
|800|7.345|7.950
|1000|9.587|10.506
|1200|11.951|13.228
|1600|16.777|18.849
|1700|17.947|20.222
# verify|Identify a spare by records first
At 100 °C, the two signals differ by about 1.5 µV. A meter with 0.01 mV resolution has a 10 µV step. That check cannot reliably separate the two. Start from the assembly tag, serial number, certificate and input configuration. [4]
An S probe at 1200 °C with terminals at 25 °C produces about 11.808 mV raw. Select S for the probe and R for the instrument in the {thermocouple-failure-symptoms|mismatch example}. The ideal display becomes 1107.25 °C. The reverse mistake gives 1305.85 °C. Investigate the input selection before applying an offset.
# cable|Interpret an extension cable label
A compensating cable can use different metals to approximate the required EMF over a specified cable temperature interval. Check the cable designation, polarity, grade and junction temperatures on its certificate. A shared R/S cable marking does not identify which sensing pair is inside a furnace. [1][3]
When ordering a replacement, distinguish the precious-metal measuring pair from the {thermocouple-extension-wire|cable between head and instrument}. Record the maximum temperature at the head as well as at the tip.
# faq|Common questions
? Can the controller determine S or R from one millivolt value?
The same voltage corresponds to different temperatures on the two curves. Identify the sensor before converting.
? Does the table end specify continuous service?
No. Check insulators, {thermocouple-protection-tubes#selector|protection tube material} and compatibility with the process atmosphere. [1]
? Which part is pure platinum?
The nominal negative thermoelement is platinum for both. Identify the positive alloy from the probe documentation. [1]`,
`# table|两条曲线从哪里拉开差距？
@ platinumPair|图中为 R 型减 S 型的电压差，先相减再取舍。低温端差距很小，单点测试难以可靠辨型。[2][4]
两条 ITS-90 曲线均覆盖 −50 至 1768.1 °C。表中单位为毫伏，参考端为 0 °C。另需说明保护结构、气氛、使用时长及厂家允许的工作温度。OMEGA 提醒两种铂系热电偶都要注意污染风险。[1][2]
|测量端 °C|S 型 mV|R 型 mV
|100|0.646|0.647
|800|7.345|7.950
|1000|9.587|10.506
|1200|11.951|13.228
|1600|16.777|18.849
|1700|17.947|20.222
# verify|辨别备件先看记录
100 °C 时两者只相差约 1.5 µV。若仪表分辨率为 0.01 mV，一个显示步长就是 10 µV，无法可靠区分两者。先查组件标签、序列号、校准证书和输入通道配置。[4]
S 型测量端 1200 °C、端子 25 °C 时，原始信号约为 11.808 mV。在{thermocouple-failure-symptoms|分度号错选算例}中，探头选 S、仪表选 R，测量端填 1200，理想示值为 1107.25 °C。反过来错选会显示 1305.85 °C。调整偏移量前应先查输入设置。
# cable|怎样读补偿导线标识？
补偿导线可用不同的金属，在限定线缆温区内近似匹配所需热电势。核对证书上的型号、极性、等级和接点温度要求。若一卷线同时标有 R/S，单凭它不能确定炉内感温丝的分度号。[1][3]
订购时分清贵金属测量线对和{thermocouple-extension-wire|接线盒至仪表的电缆}。除探头端部最高温度，还应注明接线盒最高温度。
# faq|常见问题
? 仪表能凭一个毫伏值判断 S 型或 R 型吗？
同一电压在两条曲线上对应不同温度，换算前应先识别探头。
? 表格上限就是连续工作温度吗？
分度表上限不能用作连续工作温度。还应核对绝缘件、{thermocouple-protection-tubes#selector|保护管材质}与现场介质的相容性。[1]
? 哪一极是纯铂？
两者负极标称材料均为铂。正极合金成分以探头文件为准。[1]`]
},
{
 slug:'type-k-thermocouple-wiring',subject:0,kind:2,visual:'kPath',refs:['CC','IEC3','TI','N'],tool:'calculators#thermocouple-output',
 tags:'k type thermocouple wiring diagram polarity positive negative yellow red green white KX thermocouple wiring reverse reversed polarity terminal block CJC K型接线图 正负极 极性 补偿线 反接',
 title:['Type K thermocouple wiring diagram and polarity checks','K 型热电偶接线图与极性核对'],
 intro:['Follow the positive K conductor through the matching positive contacts to the input marked TC+. Trace the negative leg separately to TC−. The wire colors depend on the standard, and the input terminal numbers depend on the instrument model.','沿 K 型正极导线，经配套正极触点追踪至 TC+ 输入。再单独核对负极到 TC− 的路径。线色取决于所用标准，端子编号取决于具体仪表。'],
 body:[`# diagram|Trace the signal before using color
@ kPath|Signal path for a passive Type K probe, matching connector, KX extension and an instrument with internal cold junction compensation. Line colors distinguish paths only. [1][2][3]
Use the drawing to review an isolated industrial measurement circuit. The equipment diagram determines the actual terminal assignments. Qualified personnel should isolate equipment and verify safe conditions before inspecting installed wiring.
|Leg|ANSI conductor|IEC conductor|Destination
|Positive|Yellow|Green|TC+
|Negative|Red|White|TC−
Read signs at each mating face. A rear terminal view may mirror a drawing of the front face. Check the {thermocouple-connectors|contact markings}, then the conductor colors. A cable shield is separate from both signal legs. Follow the instrument’s shield and isolation instructions. [1]
# transition|Where does the thermocouple become copper?
If the receiving module measures its own terminal temperature, the intended alloy-to-copper transitions belong at that isothermal block. Running ordinary copper from a hotter remote junction box moves the electrical reference away from the compensation sensor. Use suitable {type-k-thermocouple-wire|KX extension cable} within its rated interval. [2][3]
A head transmitter changes the signal at the head. A downstream current receiver needs the transmitter’s output range. Do not configure that receiver as a direct thermocouple channel.
# sign|Why can a reversed reading look plausible?
For a 100 °C tip and 25 °C terminals the expected raw signal is +3.096 mV. Reversing the pair once at the input produces −3.096 mV. The instrument still adds about +1.000 mV for its terminals. The resulting −2.096 mV corresponds to roughly −55.8 °C on the K curve. [3][4]
For a correctly wired −20 °C tip and 25 °C terminals, the expected raw signal is also negative, about −1.778 mV. Compare the direction of change as well as the sign using a {how-to-test-a-thermocouple|controlled bench comparison}.
# faq|Common questions
? Is red ever positive on an ANSI K pair?
Red denotes the negative conductor on this pair. Use the {thermocouple-wire-color-code|color legend} for the actual standard. [1]
? Can I tell polarity from zero millivolts?
At equal tip and terminal temperatures the ideal signal is zero in either direction.
? Can two reversals cancel?
The final polarity may look correct while a reversed extension section spanning a gradient introduces error. Check both ends of every section. [3]`,
`# diagram|先追踪信号，再看线色
@ kPath|无源 K 型探头经配套连接器、KX 延长线连接到带内置冷端补偿的仪表。图中线条颜色仅用于区分路径。[1][2][3]
本图用于核对已经隔离的工业测量回路。实际端子定义以设备图纸为准。检查已安装的线路前，应由合格人员隔离设备并确认安全条件。
|极性|ANSI 导线|IEC 导线|目的端
|正极|黄|绿|TC+
|负极|红|白|TC−
逐个核对插接面的正负标记。端子背面视图与正面图可能互为镜像。先看{thermocouple-connectors|触点标记}，再比对导线颜色。屏蔽层独立于两根信号线，屏蔽和隔离方式按仪表说明确认。[1]
# transition|热电偶导线在哪里转接到铜？
若接收模块测量自身端子温度，合金到铜的过渡点应位于这组等温端子。若从较热的远端接线盒开始改用普通铜线，实际参考端就偏离补偿传感器。应在适用温区内选用匹配的{type-k-thermocouple-wire|KX 延长线}。[2][3]
头部变送器会在接线盒处转换信号。若下游接收的是电流，应按变送器输出量程设定，不能把该通道设成热电偶直接输入。
# sign|反接后为什么还能显示一个温度？
测量端 100 °C、端子 25 °C 时，原始信号约为 +3.096 mV。若只在输入端反接一次，信号变成 −3.096 mV。仪表仍加上约 +1.000 mV 的端子补偿量，得到 −2.096 mV。按 K 型曲线反查，示值约为 −55.8 °C。[3][4]
若测量端为 −20 °C、端子为 25 °C，接线正确时原始信号也是负值，约 −1.778 mV。可在{how-to-test-a-thermocouple|受控台架比对}中同时核对符号和变化方向。
# faq|常见问题
? ANSI 的 K 型红线是正极吗？
这组线对中的红线为负极。请按实际标准查看{thermocouple-wire-color-code|线色对照表}。[1]
? 零毫伏能用来判断极性吗？
测量端和端子等温时，无论正接还是反接，理想输出都为零。
? 两次反接会抵消吗？
最终极性可能看似正确，但反接的延长线段若跨越温度梯度仍会引入误差。要逐段核对两端。[3]`]
},
{
 slug:'thermocouple-failure-symptoms',subject:0,kind:2,visual:'wrongInput',refs:['DIAG','TI','N'],tool:'calculators#tc-mismatch',
 tags:'bad thermocouple symptoms thermocouple failure faulty thermocouple troubleshooting sensor open circuit short intermittent reading too low high drift burnout wrong type thermocouple polarity 热电偶故障 断路 短路 失效 漂移 示值异常',
 title:['Thermocouple failure symptoms and wrong input settings','热电偶故障表现与仪表分度号错选'],
 intro:['Record how the reading fails. A sudden full-scale indication, a slow drift and a repeatable error that grows with temperature call for different checks. Compare the input configuration, raw signal and a known temperature before replacing the sensor.','先记录读数出错的方式。突然满量程、缓慢漂移以及随温度升高而重复增大的偏差，各有不同的排查方向。更换探头前，先比对输入设置、原始信号和已知温度。'],
 body:[`# symptom|What does the trend suggest?
This guide covers industrial temperature measurement. For a control or protection channel, follow the site’s safe shutdown procedure and involve qualified personnel. Leave fuel appliances and flame safety systems to their service providers. Keep protective functions in service.
|Observation|Possible explanation|Evidence to review
|Sudden overrange|Open lead or loose contact|Input diagnostics and configured fault direction
|Reading follows a cooler location|Unintended contact between conductors|Cable condition and temperature near the contact
|Spikes when a motor starts|Interference or a poor connection|Event times and neighboring channel records
|Slow drift over many cycles|Sensor aging or changing immersion|Earlier comparisons and installation records
An open circuit can produce different indications depending on the device’s detection logic. A short can create a new effective junction and still pass a continuity check. These patterns guide investigation but do not establish a cause. [1][2]
# compare|Why a room-temperature check can pass
@ wrongInput|A Type K probe on a J input with terminals at 25 °C. The initial agreement disappears as the tip warms. [2][3]
|Actual tip|Correct K channel|J channel
|25 °C|25.00 °C|25.00 °C
|100 °C|100.00 °C|83.46 °C
|300 °C|300.00 °C|230.74 °C
At 100 °C the probe produces 3.096 mV relative to the terminals. The J channel adds its own 25 °C reference of 1.277 mV. It interprets the result using the J curve. Switch the instrument setting below to K while keeping the probe at K to see the effect. [2][3]
! tc-mismatch
A fixed correction of +16.54 °C would repair the 100 °C example but leave the 300 °C indication at just 247.28 °C. Confirm the configuration before adjusting calibration.
# record|Separate the probe from the channel
For a disconnected passive probe, compare {how-to-test-a-thermocouple|raw millivolts} at two known points, recording terminal temperature at each. If the raw signal agrees, review the instrument’s selected type and {cold-junction-compensation|compensation mode}. If it changes in the wrong direction, check the {type-k-thermocouple-wiring|polarity path}.
Retain the probe ID, input model, reference readings, time series, wiring changes and fault messages. A repeat comparison under the original conditions is more informative than one isolated reading.
# faq|Common questions
? Does a continuous circuit prove the tip is intact?
A conductive bridge elsewhere can complete the path. Check that the reading responds at the intended tip.
? Why is the calculator rejecting a type combination?
The compensated voltage may lie outside the chosen input curve. The tool stops there. Actual instruments vary in how they report overrange.
? Can I identify a faulty probe from one mismatch?
Check immersion, stabilization, reference uncertainty and the entire signal path first. Use a documented {thermocouple-calibration|multi-point comparison} to quantify residual error.`,
`# symptom|从趋势能看出什么？
本指南适用于工业温度测量。涉及控制或保护通道时，应按现场安全停机规程处理并交由合格人员检查。燃气设备与火焰安全系统应由专业服务人员处理。应保持保护功能有效。
|现象|可能原因|可查证据
|突然超量程|断线或接触松动|通道诊断信息与断线指示方向设置
|读数跟着较冷的位置变化|导线间出现意外接触|线缆状态和接触处附近温度
|电机启动时出现尖峰|干扰或连接不良|事件时间与相邻通道记录
|多次循环后逐渐漂移|探头老化或插深变化|历史比对结果与安装记录
断路后的显示方式取决于仪表检测逻辑。短路可能形成新的有效测量端，同时仍能通过导通检查。这些现象可用于缩小范围，不能单独确定原因。[1][2]
# compare|为什么室温检查可能通过？
@ wrongInput|K 型探头接入 J 型通道，端子为 25 °C。起初两个读数吻合，测量端升温后偏差逐渐增大。[2][3]
|实际测量端|正确的 K 型通道|误设的 J 型通道
|25 °C|25.00 °C|25.00 °C
|100 °C|100.00 °C|83.46 °C
|300 °C|300.00 °C|230.74 °C
测量端为 100 °C 时，相对端子产生约 3.096 mV。J 型通道加上自身在 25 °C 的参考值 1.277 mV，再按 J 型曲线反查。下方保持探头为 K 型，将仪表分度号改回 K 型即可对照。[2][3]
! tc-mismatch
固定加上 16.54 °C 可以让 100 °C 这一点吻合，到了 300 °C 则只会显示 247.28 °C。调整校准参数前应先确认输入设置。
# record|分开核对探头与通道
对于已经断开连接的无源探头，在两个已知温度点比对{how-to-test-a-thermocouple|原始毫伏值}，每次都记录端子温度。若原始信号吻合，复核仪表分度号和{cold-junction-compensation|补偿模式}。若信号变化方向相反，可沿{type-k-thermocouple-wiring|极性路径}逐段核对。
保留探头编号、仪表型号、参考值、趋势记录、接线变化和报警信息。按原工况重复比对，比单次孤立读数更有参考价值。
# faq|常见问题
? 导通能证明探头尖端完好吗？
其他位置的导电桥也会使回路导通。还应确认读数会随预期测量端的温度变化。
? 为什么有些分度号组合算不出温度？
补偿后的信号可能超出仪表所选分度曲线。工具在此停止换算，实际仪表的超量程提示方式因型号而异。
? 单次比对不符就能判断探头损坏吗？
先核对插深、稳定时间、参考仪表不确定度和整条信号路径。再用有记录的{thermocouple-calibration|多点比对}量化剩余偏差。`]
}
]
