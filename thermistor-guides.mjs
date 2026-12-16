// Subject 3. Keep section IDs in sync across both languages.
export const thermistorArticles=[
{
 slug:'thermistor-assembly',subject:3,kind:0,visual:'probeStack',
 refs:['CBL','TDK','CLP','NTM'],tool:'calculators#ntc-beta',
 tags:'NTC thermistor assembly probe cable sensor harness replacement specification HVAC temperature probe 热敏电阻组件 探头总成 线束 选型',
 title:['Thermistor assembly selection and replacement checklist','热敏电阻组件选型与探头替换清单'],
 intro:['A thermistor assembly combines a sensing element with the parts that position, protect and connect it. For a replacement, match the resistance curve to the controller, the housing to the mounting point and the response time to the process. A room-temperature resistance check covers just one of those requirements.','热敏电阻组件由感温元件及定位、防护、连接部件组成。替换时要让阻温曲线匹配控制器、外壳匹配安装位置、响应速度满足工况。室温下量一次阻值，只能核对曲线上的一个点。'],
 body:[`# build|What is inside the probe?
@ probeStack|Example of a potted cable probe. Heat passes through the shell and fill before reaching the chip. The cable also conducts heat. [1][2]
In one Thermometrics cable probe, resin holds an NTC inside a metal housing. The same family offers several cable lengths and connectors. A strap against a surface and a pocket in a dry well give that housing different paths for heat transfer. Record which one was used when qualifying the probe. [1]
# curve|Read the entire ordering code
The JS8741 clip family illustrates why a photograph is a poor ordering key. The manufacturer lists the following nominal values at 25 °C, each with a ±5% resistance tolerance. [3]
|Suffix|Nominal R25|Range at 25 °C
|A|2.7 kΩ|2.565–2.835 kΩ
|B|10 kΩ|9.50–10.50 kΩ
|C|30 kΩ|28.5–31.5 kΩ
A reading of 9.93 kΩ at a verified 25 °C fits B. It leaves the curve away from room temperature unresolved. In the {10k-thermistor-chart|10 kΩ table}, B constants of 3950 and 3977 K give about 3.59 and 3.56 kΩ at 50 °C. The difference is small enough for part tolerances to overlap. Use the curve identifier and tolerance band for the full operating range. [4]
# specify|A purchase specification that can be tested
|Field|What to send with the drawing
|Electrical|Curve ID, R25, resistance limits at key temperatures, maximum sensing power
|Mechanical|Tip diameter and length, contact surface, cable exit, connector and pinout
|Environment|Continuous temperatures of tip and cable, exposure, sealing boundary
|Dynamic|Medium, flow, mounting, temperature step and time to a stated percentage
For a {pipe-sensor-thermistor|clip-on pipe probe}, include the outside diameter. For a {glass-encapsulated-thermistor|glass element}, specify how the fine leads are supported inside the finished housing. An element rating alone cannot certify the seals or connector.
# acceptance|Separate two acceptance tests
First check stabilized readings at controlled temperatures with a low measurement current. Then repeat a temperature step with the finished assembly in its service mounting. Compare the {fast-response-thermistor|time to 90%} with the application deadline. A probe can pass the first test and lag badly in the second. [2]
# faq|Common questions
? Can I reuse a controller marked 10k?
Check which 10 kΩ curve its input expects. Some controllers have a menu of curve codes. Confirm the selected code against the replacement data sheet.
? Is the connector enough to identify a probe?
A connector identifies a mechanical interface. Confirm the pinout and element specification independently.
? Does a metal shell guarantee immersion suitability?
Check the declared medium, depth, pressure, temperature and cable entry. A dry-well probe may lack approval for direct contact with the fluid.`,
`# build|探头内部有什么？
@ probeStack|灌封式线缆探头示例。热量经外壳和填料传到芯片，线缆也会导热。[1][2]
以 Thermometrics 的一款线缆探头为例，树脂将 NTC 固定在金属壳内，同系列可选多种线长和接头。把外壳绑在表面与装入干式套管时，热量进入外壳的路径不同，验收记录中应写明安装方式。[1]
# curve|核对完整订货号
JS8741 管夹系列外形相似，光看照片容易选错。厂家列出的三个后缀在 25 °C 下阻值允差均为 ±5%。[3]
|后缀|标称 R25|25 °C 下的范围
|A|2.7 kΩ|2.565–2.835 kΩ
|B|10 kΩ|9.50–10.50 kΩ
|C|30 kΩ|28.5–31.5 kΩ
在已核实的 25 °C 下量得 9.93 kΩ，落在 B 型范围内。其他温度的阻值仍需确认。查看{10k-thermistor-chart|10 kΩ 对照表}，当 B 值分别为 3950 和 3977 K 时，50 °C 下约为 3.59 和 3.56 kΩ。这个差距可能小于元件允差，实际选型应核对整段工作温区的曲线编号和允许偏差。[4]
# specify|如何写出能验收的采购要求？
|项目|图纸附带信息
|电气|曲线编号、R25、关键温度的阻值上下限、最大测量功率
|结构|探头直径与长度、接触面、出线方向、连接器及引脚定义
|环境|探头与电缆的连续工作温度、接触介质、密封边界
|动态|介质、流速、安装方式、温度阶跃和达到指定百分比的时间
{pipe-sensor-thermistor|管夹探头}要写明管外径。使用{glass-encapsulated-thermistor|玻璃封装元件}时，要标明细引线在成品壳内如何支撑。密封件与接头的额定条件需要分别核实。
# acceptance|把验收拆成两个试验
先用较小测量电流，在几个受控温度点核对稳定读数。再用成品按实际方式安装，做一次温度阶跃试验。比较{fast-response-thermistor|达到 90% 所需的时间}与工艺时限。稳态读数合格的探头，也可能在第二项试验中明显滞后。[2]
# faq|常见问题
? 标注 10k 的控制器能继续用吗？
先查输入端要求的 10 kΩ 曲线。有的控制器可以选择曲线编号，需和新探头的数据表逐项匹配。
? 接头相同就能确定探头型号吗？
接头只能帮助判断机械接口，还需独立确认引脚定义和元件规格。
? 金属外壳一定可以浸液吗？
核对允许介质、深度、压力、温度和出线口密封。用于干式套管的探头可能不适合直接接触液体。`]
},
{
 slug:'glass-encapsulated-thermistor',subject:3,kind:0,visual:'beadPair',
 refs:['GC','C100','TDK','NTC'],tool:'calculators#thermistor-response',
 tags:'glass encapsulated thermistor vs epoxy coated bead glass sealed chip NTC probe 玻封 环氧树脂 封装 玻璃热敏电阻',
 title:['Glass-encapsulated vs epoxy-coated NTC thermistors','玻璃封装与环氧树脂封装 NTC 热敏电阻怎么选？'],
 intro:['A glass-encapsulated thermistor surrounds the sensing material with glass. To choose between glass and epoxy, compare actual parts at the required continuous temperature, in the same medium and with the intended lead support. Two packages with the same R25 can need very different measuring currents.','玻璃封装热敏电阻用玻璃包覆感温材料。比较玻封与环氧封装时，要在所需连续工作温度、相同介质及实际引线支撑条件下核对具体型号。即使 R25 相同，适用的测量电流也可能相差很大。'],
 body:[`# parts|Two packages under the same lens
@ beadPair|Schematic cross sections of a glass chip and a coated chip. Lead diameter and body size vary by part. [1][2]
The GC series uses fine platinum-alloy wires. The C100 uses 0.3 mm tinned copper leads. This difference affects how the element can be handled and supported. A glass chip buried in a heavy sleeve may respond more slowly than an exposed coated chip. [1][2][3]
|Parameter|GC11 glass chip|C100 epoxy chip
|Lead diameter|0.0012 in ≈ 0.0305 mm|0.3 mm
|Time constant in still air|0.65 s at 25 °C|10 s
|Dissipation in still air|0.07 mW/°C|1 mW/°C
The values describe these products only. Check the time constant again after fitting the {thermistor-assembly|complete probe}. The GC page gives an intermittent limit up to 450 °C. Do not use that number as a continuous operating limit. [1]
# power|What does 0.05 mW do to the reading?
At steady state, a first estimate of self-heating is measuring power divided by the dissipation constant in that medium. [3]
= ΔT ≈ P / δ
At 0.05 mW the GC11 estimate is 0.05 / 0.07 ≈ 0.71 °C. The C100 estimate is 0.05 / 1 = 0.05 °C. For a 0.1 °C allocation, the corresponding GC11 power budget is only 0.007 mW, or 7 µW. Recheck the {thermistor-voltage-divider|divider power} across the temperature range.
# limits|Which ratings belong to the finished device?
A coating can protect the chip yet have no specified electrical insulation rating. Vishay states this explicitly for its NTCLE100E3 coating. Obtain the insulation, fluid compatibility and sealing specifications for the exact installed part. [4]
# faq|Common questions
? Is glass always faster?
Size, lead conduction, housing and medium all matter. Compare {fast-response-thermistor|step tests under the same conditions}.
? Does a smaller dissipation constant help temperature accuracy?
For the same continuous sensing power, a smaller constant gives a larger self-heating error. Lower the power and verify the result in the installation.
? Can I substitute a bead of the same diameter?
Check the resistance curve, lead material, support and environmental ratings as well. Body diameter only answers the fit question.`,
`# parts|把两种具体元件放在一起看
@ beadPair|玻封芯片与涂覆芯片剖面示意。引线和外形尺寸随型号变化。[1][2]
GC 系列使用细铂合金线，C100 使用直径 0.3 mm 的镀锡铜线，装配与固定方式会有差别。把玻封芯片装进厚重护套后，其响应可能慢于裸露的涂覆芯片。[1][2][3]
|参数|GC11 玻封芯片|C100 环氧封装芯片
|引线直径|0.0012 英寸，约 0.0305 mm|0.3 mm
|静止空气时间常数|25 °C 下为 0.65 s|10 s
|静止空气耗散系数|0.07 mW/°C|1 mW/°C
这些数据仅对应表中型号。装成{thermistor-assembly|完整探头}后需复测时间常数。GC 页面列出的 450 °C 上限适用于间歇运行，连续工作上限需另查。[1]
# power|0.05 mW 对测温有多大影响？
稳态自热温升可用测量功率除以相应介质中的耗散系数来估算。[3]
= ΔT ≈ P / δ
功率为 0.05 mW 时，GC11 温升约 0.05 / 0.07 ≈ 0.71 °C，C100 约 0.05 / 1 = 0.05 °C。若自热误差预算仅 0.1 °C，GC11 允许的测量功率估算值只有 0.007 mW，即 7 µW。应核算整个温区内的{thermistor-voltage-divider|分压测量功率}。
# limits|成品需要哪些额定参数？
包覆层可以保护芯片，但未必规定了电气绝缘性能。Vishay 在 NTCLE100E3 资料中对此有明确说明。请核实所用成品的绝缘等级、介质相容性与密封条件。[4]
# faq|常见问题
? 玻封一定更快吗？
尺寸、引线导热、外壳和介质都会影响结果。请比较{fast-response-thermistor|相同工况的阶跃试验}。
? 耗散系数越小，测温越准吗？
持续测量功率相同时，耗散系数越小，自热温升越大。可降低功率并在实际安装条件下复测。
? 外径相同的珠状元件可以替换吗？
还需核对阻温曲线、引线材料、支撑方式和环境额定值。外径只关系到能否装入。`]
},
{
 slug:'fast-response-thermistor',subject:3,kind:1,visual:'stepTau',
 refs:['NTM','TDK','PIPE'],tool:'calculators#thermistor-response',
 tags:'fast response thermistor time constant calculator thermal lag t63 t90 t95 seconds step test 快速响应热敏电阻 时间常数 热响应时间 阶跃',
 title:['Fast-response thermistors and the time to 90%','快速响应热敏电阻与 90% 响应时间'],
 intro:['A thermistor with a 2 s time constant takes about 4.61 s to register 90% of a temperature step in a first-order model. For a 5 s deadline at 90%, look for an installed time constant of 2.17 s or less, then verify the complete measurement chain.','按一阶模型，时间常数为 2 s 的热敏电阻需要约 4.61 s 才能反映温度阶跃的 90%。若要求在 5 s 内达到 90%，安装后的时间常数需约为 2.17 s 或更短，随后还应验证整个测量链。'],
 body:[`# curve|What 63.2% means
@ stepTau|A 20 to 60 °C step with τ = 2 s. At one time constant the sensor reads about 45.3 °C. At 90% it reads 56 °C. [1][2]
Measure the fraction of the change between the starting and final readings. For this example 90% means 20 + 0.90 × (60 − 20) = 56 °C. Multiplying the final reading by 0.9 would give the wrong threshold.
= t = −τ × ln(1 − f)
Here f is the fraction reached, expressed from zero to just below one. The same equation works for cooling. A step from 60 to 20 °C reaches 90% at 24 °C. [1]
! thermistor-response
# compare|Turn a response requirement into a limit
|Fraction reached|Time in multiples of τ|Time for τ = 2 s
|50%|0.693|1.39 s
|90%|2.303|4.61 s
|95%|2.996|5.99 s
|99%|4.605|9.21 s
Divide a 5 s target by 2.303 to obtain 2.17 s. If the requirement changes to 95% in 5 s, the limit falls to 1.67 s. Filtering and delays consume part of that time budget. Test the recorded output if that is what triggers a decision.
# test|How to measure an installed probe
Record the medium, flow, fixture, sensing power and logger interval. Establish both steady readings. Apply a change that is quick relative to the sensor and note the start time. Convert resistance to temperature using the {10k-thermistor-chart|correct curve} before finding crossings. NTC resistance is nonlinear. [2]
If 56 °C falls between 55.8 °C at 4.5 s and 56.2 °C at 4.7 s, linear interpolation puts the crossing near 4.6 s. Repeat the test in both directions. A long initial delay or a slow tail is a reason to report measured t90 alongside t63.
# mounting|Why the mounting belongs in the result
Thermometrics reports about 6 s at 63% for the JS9218 in an oil-to-oil test and about 16 s on a pipe. The {pipe-sensor-thermistor|pipe installation} changes the thermal path. A fast {glass-encapsulated-thermistor|bare element} can lose much of its advantage inside a large housing. [3]
# faq|Common questions
? Does t90 mean 90% accuracy?
It describes progress toward the final reading. The final reading can still have a calibration or mounting error.
? Can a faster logger speed up the sensor?
Faster sampling can narrow the interval around a crossing. It cannot change heat transfer through the probe.
? Why does the calculator stop below 100%?
The exponential approaches the endpoint asymptotically. Specify a finite tolerance such as 0.5 °C from the final reading.`,
`# curve|63.2% 指什么？
@ stepTau|环境由 20 升到 60 °C，τ = 2 s。一个时间常数后读数约为 45.3 °C，达到 90% 时为 56 °C。[1][2]
比例以起点和终点之间的变化量为基准。本例的 90% 对应 20 + 0.90 × (60 − 20) = 56 °C。直接把终值乘 0.9 会算错阈值。
= t = −τ × ln(1 − f)
f 是已完成的比例，范围为 0 到小于 1。降温也适用。由 60 降到 20 °C 时，90% 对应 24 °C。[1]
! thermistor-response
# compare|把响应要求换算成时间常数上限
|完成比例|所需时间为 τ 的倍数|τ = 2 s 时
|50%|0.693|1.39 s
|90%|2.303|4.61 s
|95%|2.996|5.99 s
|99%|4.605|9.21 s
把目标 5 s 除以 2.303，得到 2.17 s。如果改为 5 s 内达到 95%，上限收紧到 1.67 s。滤波和延迟也会占用时间。如果系统根据记录值动作，应测量实际记录输出。
# test|安装后怎样实测？
记录介质、流速、夹具、测量功率和采样间隔。确定初末两个稳定读数，施加相对探头响应足够快的温度变化，记下起始时刻。由于 NTC 阻温关系非线性，先用{10k-thermistor-chart|适用的阻温曲线}换算温度，再找越过阈值的时刻。[2]
假设 4.5 s 时为 55.8 °C，4.7 s 时为 56.2 °C，对 56 °C 做线性插值，得到约 4.6 s。升温和降温均应重复试验。若初始延迟较长或末段变化很慢，宜同时报告实测 t90 和 t63。
# mounting|为什么要写明安装条件？
Thermometrics 的 JS9218 在油到油试验中约 6 s 达到 63%，装在管道上则约为 16 s。{pipe-sensor-thermistor|管夹安装}改变了传热路径。响应很快的{glass-encapsulated-thermistor|裸元件}装进厚重外壳，优势也可能缩小。[3]
# faq|常见问题
? t90 代表 90% 的准确度吗？
它表示读数向终值变化的进度。终值仍可能带有校准或安装误差。
? 提高记录频率能加快探头响应吗？
提高采样频率能缩小阈值所在的时间区间，但无法改变探头的传热过程。
? 为什么计算器不接受 100%？
指数曲线逐渐趋近终值。实际测试可规定有限的允许偏差，例如距终值 0.5 °C 以内。`]
},
{
 slug:'pipe-sensor-thermistor',subject:3,kind:0,visual:'clipPaths',
 refs:['PIPE','CLP','TDK'],tool:'calculators#thermistor-response',
 tags:'pipe sensor thermistor clip on strap on clamp temperature probe pipe surface HVAC 管道测温 管夹 贴壁 温度传感器',
 title:['Pipe sensor thermistors and surface temperature error','管夹式热敏电阻与管壁测温误差'],
 intro:['A pipe clip holds the thermistor against the outside wall. Its reading depends on contact with that wall and heat exchange with the surroundings. To infer fluid temperature, check the wall-to-fluid difference separately under the expected flow conditions.','管夹将热敏电阻固定在管道外壁。读数同时受管壁接触和周围环境换热影响。要据此推断流体温度，还需在预期流量下单独核对管壁与流体的温差。'],
 body:[`# path|Trace two paths for heat
@ clipPaths|The sensing tip exchanges heat with the pipe wall and the surroundings. Arrows show possible heat flow for a warm pipe in cooler air. [1][2]
Choose a clip rated for the actual outside diameter and the service temperature. Check the sensing face sits against the intended surface without rocking. A gap under the tip weakens the contact path. Document the location, orientation and any approved insulation so a replacement can be mounted the same way.
# estimate|An example with a 4 °C offset
Suppose the outside wall is 60 °C and the surrounding air is 20 °C. Model the tip as one node, with thermal conductance Gwall to the wall and Gair to ambient. Neglect sensing power and treat the leads as part of the ambient path.
= Ttip = (Gwall × Twall + Gair × Tair) / (Gwall + Gair)
|Assumed Gwall / Gair|Tip temperature|Tip minus wall
|4|52 °C|−8 °C
|9|56 °C|−4 °C
|19|58 °C|−2 °C
These ratios illustrate sensitivity. A product code does not supply them. If the fluid is at 63 °C in the middle case, the total difference is −7 °C. Of that, −3 °C comes from the fluid-to-wall difference and −4 °C from the tip mounting. A fixed 7 °C correction could fail when ambient temperature changes.
# verify|Check lag separately from offset
The JS9218 lists roughly 16 s to 63% on pipe and 6 s in an oil-to-oil step. Treating 16 s as τ gives a screening estimate of 37 s to 90%. Use an {fast-response-thermistor|installed response test} for acceptance. [1][3]
Compare with an independent reference in a controlled rig. Record stable readings at two flow rates, then repeat a step. If the stable offset changes with airflow, inspect the ambient path. If only the delay changes, check contact and the controller filter.
# faq|Common questions
? Can a clip sensor replace an immersed probe?
Validate the permitted offset and lag across the range. An immersed probe in a {thermowell|thermowell} has a different thermal path.
? Are all clips with the same plug interchangeable?
The JS8741 family alone lists 2.7, 10 and 30 kΩ versions. Confirm the {thermistor-assembly|full ordering code} and input curve. [2]
? Does insulation always improve the reading?
It can reduce air influence but can also change the response and local temperature. Follow the equipment limits and retest the assembly.`,
`# path|追踪两条传热路径
@ clipPaths|感温端同时和管壁、周围环境换热。箭头示意热管道处在较冷空气中的可能传热方向。[1][2]
按管道实际外径和使用温度选择管夹。检查感温面能否贴合指定表面，是否会翘动。感温端下方的空隙会削弱接触传热。记录位置、朝向和允许使用的保温层，方便日后按相同方式更换。
# estimate|读数偏低 4 °C 的算例
假设管外壁为 60 °C，周围空气为 20 °C。把感温端简化为一个节点，它与管壁间的热导为 Gwall，与空气间的热导为 Gair。暂忽略测量自热，并把引线散热计入环境路径。
= Ttip = (Gwall × Twall + Gair × Tair) / (Gwall + Gair)
|假设的 Gwall / Gair|感温端温度|感温端减管壁
|4|52 °C|−8 °C
|9|56 °C|−4 °C
|19|58 °C|−2 °C
这些比值仅用于说明灵敏度，无法从产品编号直接得出。中间一行若流体为 63 °C，总偏差就是 −7 °C。其中管壁比流体低 3 °C，感温端又比管壁低 4 °C。环境温度变化后，固定加 7 °C 的补偿方法可能失效。
# verify|把滞后与稳态偏差分开检查
JS9218 在管道上达到 63% 约需 16 s，在油到油阶跃试验中约需 6 s。暂以 16 s 为 τ，估算达到 90% 约需 37 s。验收时应{fast-response-thermistor|实测安装后的响应}。[1][3]
在可控试验台上与独立参考温度计比较。记录两种流量下的稳定值，再重复阶跃试验。若稳态偏差随外部气流而变化，检查环境散热路径。若只改变了延迟，核对接触状况和控制器滤波。
# faq|常见问题
? 管夹能替代浸入式探头吗？
需在整个工况范围内验证偏差和滞后能否接受。带{thermowell|保护套管}的浸入式探头有不同的传热路径。
? 插头一致的管夹能互换吗？
仅 JS8741 系列就有 2.7、10 和 30 kΩ 版本。要核对{thermistor-assembly|完整订货号}和仪表输入曲线。[2]
? 增加保温层一定会改善读数吗？
保温层可减小空气影响，也可能改变响应速度和局部温度。需遵循设备使用限制并复测组件。`]
},
{
 slug:'surface-mount-thermistor',subject:3,kind:0,visual:'pcbPlacement',
 refs:['SMD','MNT','NTM'],tool:'calculators#ntc-divider',
 tags:'surface mount thermistor SMD NTC PCB placement 0402 0603 chip temperature sensor 贴片热敏电阻 表面贴装 布局 电路板',
 title:['Surface-mount thermistors and PCB placement','贴片热敏电阻选型与 PCB 布局'],
 intro:['Place a surface-mount NTC where the board temperature tracks the quantity you need. For a power component, compare candidate pads along its heat path. For ambient sensing, reduce coupling to hot copper and local power losses. Verify both at realistic loads and airflow.','贴片 NTC 所在位置的板温要能反映测量对象。监测功率器件时，沿传热路径比较候选焊位。测环境温度时，尽量减少热铜箔与局部功耗的影响。两种情况都要在实际负载和气流下验证。'],
 body:[`# package|Choose the part and the sensing point together
SMD thermistors are available in chip sizes including 0402, 0603, 0805 and 1206. Confirm actual dimensions, land pattern, R25 tolerance, curve and permitted temperature. The package code alone tells you little about response after soldering. [1][3]
@ pcbPlacement|Two candidate NTC locations on one board. A follows the terminal copper. B sits beyond a gap in the copper. This sketch illustrates a test layout. [2]
In Murata’s MOSFET experiment, heat traveled through the terminals into the board. The gradient near that side was gentler. A nearby thermal via could cool the source side while warming the opposite face. Check the actual stack-up before moving a sensor across layers. [2]
# experiment|Record the error at more than one load
Use a reference on the defined case location. Allow readings to settle, then change the load and repeat. The following illustrative readings compare two positions on a prototype.
|Condition|Case|Pad A|Pad B
|Light load|42 °C|40 °C|38 °C
|High load|85 °C|81 °C|72 °C
At high load A reads 4 °C low and B reads 13 °C low. Adding 4 °C to B to correct the light-load reading still leaves a 9 °C error at high load. Neither pad directly measures semiconductor junction temperature.
# power|Check the sensing current
With a 3.3 V supply and two 10 kΩ legs, current is 0.165 mA. The NTC dissipates roughly 0.272 mW. If the mounted dissipation constant were 2 mW/°C, that would add about 0.14 °C. Use a measured or specified constant for the board. [3]
! ntc-divider
Record duty cycle for a pulsed input and check ADC settling. Use the {thermistor-voltage-divider|divider guide} to verify polarity and the {fast-response-thermistor|step test} to check lag.
# faq|Common questions
? Is the smallest chip the fastest on a PCB?
Pads, copper and nearby components can dominate the response. Compare assembled boards using the same step.
? Should the NTC face the power device?
Murata found a smaller offset in one parallel orientation. Use it as a candidate for a board test. [2]
? How do I check an ambient sensor?
Compare against a separate air reference at several board loads and fan speeds. Watch for drift with board power at constant air temperature.`,
`# package|同时选择器件与感温位置
贴片热敏电阻常见封装有 0402、0603、0805 和 1206。应确认实际尺寸、焊盘图、R25 允差、曲线及允许温度。单靠封装代码难以判断焊接后的响应速度。[1][3]
@ pcbPlacement|同一块板上的两个候选位置。A 沿着端子铜箔布置，B 与热源之间有铜箔间隙。示意图用于说明试验布局。[2]
在村田的 MOSFET 试验中，热量通过端子进入电路板，端子一侧的温度梯度较平缓。附近的导热过孔可能使热源侧降温、背面升温。把传感器移到另一层前应核对实际叠层。[2]
# experiment|至少比较两档负载
在规定的外壳位置设置参考测点。等读数稳定后改变负载，再次测量。下面用一组示例数据比较样板上的两个焊位。
|工况|外壳|焊位 A|焊位 B
|轻载|42 °C|40 °C|38 °C
|高负载|85 °C|81 °C|72 °C
高负载下 A 偏低 4 °C，B 偏低 13 °C。若按轻载数据给 B 固定加 4 °C，到高负载时仍会偏低 9 °C。两个焊位都无法直接测得半导体结温。
# power|核算测量电流
电源为 3.3 V，上下两臂均为 10 kΩ，电流为 0.165 mA。NTC 耗散约 0.272 mW。假设装板后耗散系数为 2 mW/°C，自热温升约为 0.14 °C。实际应使用该板的实测值或适用的规格值。[3]
! ntc-divider
脉冲供电还要记录占空比，核对 ADC 采样前是否稳定。可用{thermistor-voltage-divider|分压指南}核对电压方向，再用{fast-response-thermistor|阶跃试验}检查滞后。
# faq|常见问题
? 最小的贴片装板后响应最快吗？
焊盘、铜箔和周围器件都可能主导响应。应在相同步骤下对成品板做阶跃对比。
? NTC 应当怎样朝向功率器件？
村田在一组平行放置的试验中测得较小偏差，可把这种朝向列为试板方案。[2]
? 怎么检查环境温度测点？
在不同板载功耗和风扇转速下与独立空气温度计比较。保持气温不变，观察读数是否随板功耗漂移。`]
},
{
 slug:'thermistor-symbol',subject:3,kind:2,visual:'thermSigns',
 refs:['KIC','NTM','PT','TT'],tool:'calculators#ntc-divider',
 tags:'thermistor symbol schematic circuit diagram NTC PTC resistor TH1 electrical symbols 热敏电阻符号 电路图 正温度系数 负温度系数',
 title:['Thermistor symbols in a circuit diagram','电路图中的热敏电阻符号怎么读？'],
 intro:['Look for a resistor body crossed by a temperature mark, then check the NTC or PTC label. A minus sign next to the temperature mark means resistance falls as temperature rises. A plus sign indicates a positive coefficient. These marks describe the slope and do not assign terminal polarity.','先找带温度标记和斜线的电阻图形，再核对 NTC 或 PTC 标注。温度标记旁的负号表示升温时阻值下降，正号表示正温度系数。这两个符号描述阻温变化方向，与引脚极性无关。'],
 body:[`# read|Read the mark, label and parts list
@ thermSigns|Simplified thermistor symbols. A drawing may use a rectangular or zigzag resistor body. Check the project legend. [1]
KiCad’s Device library provides Thermistor_NTC and Thermistor_PTC symbols as well as US variants. A reference such as TH1 identifies a part on the drawing. Look up TH1 in the parts list to find the actual curve. [1]
|Drawing clue|What it tells you|What remains unknown
|−t or NTC|Resistance falls on warming|Curve and tolerance
|+t or PTC|Positive slope in the specified region|Transition and limits
|10k at 25 °C|Nominal resistance at one point|Slope and package
A switching PTC can change sharply near its transition. Avoid using a {10k-thermistor-chart|10 kΩ NTC table} for a PTC with a similar room-temperature reading. [2][3]
# voltage|Will the ADC reading rise or fall?
Trace the two paths from the ADC input to the supply and ground. For an unloaded resistive divider the lower leg sets the numerator. [4]
= Vout = Vs × Rlower / (Rupper + Rlower)
Take a 3.3 V supply and a fixed 10 kΩ resistor. At 10 kΩ the NTC gives 1.65 V in either position. Warm it until its resistance falls to 5 kΩ.
|NTC position|New voltage|Change
|Lower leg to ground|1.10 V|−0.55 V
|Upper leg to supply|2.20 V|+0.55 V
Both circuits use the same NTC. Moving it to the other leg reverses the voltage trend. The {thermistor-voltage-divider|divider calculator} assumes the lower position.
# faq|Common questions
? Is TH1 always an NTC?
A reference designator is project-specific. Check the symbol name, part number and {thermistor|resistance characteristic}.
? What if the resistor has an arrow?
An arrow touching a resistor often represents an adjustable contact. Check the legend and number of terminals before interpreting it as a temperature sensor.
? Can I identify the type with a meter?
On an isolated, unpowered sensor, check the {how-to-test-a-thermistor|resistance trend} at two permitted temperatures. That identifies the local slope but cannot establish a full curve or rating.`,
`# read|依次核对标记、位号和物料清单
@ thermSigns|热敏电阻符号示意。电阻主体可以画成长方形或锯齿形，具体看项目图例。[1]
KiCad 的 Device 元件库提供 Thermistor_NTC、Thermistor_PTC 和相应美式符号。TH1 这类位号用于定位元件，实际曲线需从物料清单中找到 TH1 的型号后再查。[1]
|图上标记|能判断的内容|还需核实的内容
|−t 或 NTC|升温时阻值下降|曲线和允差
|+t 或 PTC|指定温区内斜率为正|转变温度和工作限制
|25 °C 下为 10k|一个温度点的标称阻值|变化方向与封装
开关型 PTC 在转变区附近阻值可能急剧变化。即使室温读数相近，也不能套用{10k-thermistor-chart|10 kΩ NTC 阻温表}。[2][3]
# voltage|ADC 读数会升高还是降低？
从 ADC 输入节点分别追踪通向电源和地的两条路径。对没有额外负载的电阻分压器，分子取下臂阻值。[4]
= Vout = Vs × R下 / (R上 + R下)
电源取 3.3 V，固定电阻为 10 kΩ。当 NTC 也是 10 kΩ 时，放在上臂或下臂都得到 1.65 V。现在升温，使其降至 5 kΩ。
|NTC 位置|新电压|变化量
|靠地的下臂|1.10 V|−0.55 V
|靠电源的上臂|2.20 V|+0.55 V
两个电路使用相同的 NTC，换到另一臂后电压的变化方向就反过来了。{thermistor-voltage-divider|分压计算器}假设 NTC 位于下臂。
# faq|常见问题
? TH1 一定代表 NTC 吗？
位号由项目定义。需核对符号名称、型号和{thermistor|阻温特性}。
? 电阻上画了箭头怎么办？
指向电阻本体的箭头往往代表可调触点。先查图例和引脚数，再判断是否为感温器件。
? 能用万用表判断类型吗？
传感器断电并与电路隔离后，在两个允许的温度点观察{how-to-test-a-thermistor|阻值变化方向}。这样可以判断局部斜率，完整曲线与额定参数仍要查资料。`]
}
]
