export const furnaceGuides=[
{
 slug:'kiln-heating-element',subject:1,kind:0,published:'2026-12-17',visual:'kilnWatts',
 refs:['SKP','SKB','SCC','CR','LOCK'],tool:'calculators#kiln-power',
 tags:'kiln heating element replacement pottery electric kiln coils element resistance slow firing power change 电窑 发热丝 更换 烧成慢 窑丝 电阻',
 title:['Kiln heating element replacement by position and resistance','电窑发热丝更换前，怎样核对位置和电阻？'],
 intro:['Identify the kiln and the exact position of the coil before comparing ohms. A top element can have a different rating from a middle one by design. Compare each position with its own factory specification or service history.','更换电窑发热丝前，先确认窑型和线圈位置。顶部和中部元件可能原本就有不同的额定功率。每个位置都应对照自己的出厂规格或历史维修记录。'],
 body:[`# part|Which coil goes in this groove?
Skutt’s parts finder separates kilns by voltage, phase, brick thickness and product family. Record the model and serial number as well. Mark the affected section and groove on a sketch so the supplier can check the part number against the correct revision. [1]
In a balanced Skutt design the top and bottom lose more heat, so those areas receive more power. Equalizing all coil resistances could change the original heat distribution. The arrangement varies by kiln. [2]
|Record|Reason to keep it
|Voltage, phase and wiring diagram|The voltage across a coil can differ from the line voltage
|Section and groove, counted from the top|Similar-looking coils may have different ratings
|Resistance, temperature and test points|A branch reading may include several coils
# drift|What does a 10% increase in resistance cost?
Consider a single resistive branch with 240 V RMS across it when fully on. Compare two resistance records taken at the same temperature. With voltage fixed, power changes in inverse proportion to resistance. [4]
= P₂ / P₁ = R₁ / R₂ = 24 / 26.4 = 0.9091
@ kilnWatts|The 26.4 Ω branch would draw 9.09 A instead of 10 A at the comparison temperature. Its power falls by about 218 W.
! kiln-power
If the records are cold, this gives an initial power estimate. A {nichrome-heating-element|hot coil} can have a different resistance. The example does not establish a replacement threshold or predict firing time.
# evidence|What if only the last ramp is slow?
Compare similar loads and the same {electric-kiln-temperature-controller|firing program}. Record the actual time between two temperatures on the last ramp. On supported models, save the controller’s current diagnostics alongside previous readings for the same section. A weak reading can also reflect supply or switching problems. [3]
Leave electrical testing to qualified personnel. They must isolate the sources, follow lockout procedures and verify absence of voltage before resistance checks. Never use a resistance meter on an energized kiln. [5]
# faq|Common questions
? Can I compare an entire section with one spare coil?
Only if the test points represent that one coil. Two equal 24 Ω coils in series read 48 Ω, while the same pair in parallel reads 12 Ω. Confirm the diagram first. [4]
? Is 10% higher resistance a universal discard limit?
No. Use the kiln maker’s service criteria for the exact model, position and measurement conditions.
? Will a different controller restore lost watts?
Once a branch is fully on, a longer command cannot increase its instantaneous power. Check the {pid-controller-for-heating-element|output and load records} before adjusting the program.`,
`# part|这道砖槽该配哪支发热丝？
Skutt 的配件查询按电压、相数、窑砖厚度和产品系列区分窑炉。另记下型号和序列号，在草图上标出窑节和槽位，方便供应商按对应版本核对料号。[1]
Skutt 的均衡加热设计考虑到窑顶和窑底散热较快，在这两个区域分配了更高功率。若把所有线圈都换成相同阻值，可能改变原来的功率分布。其他窑型应查各自的设计。[2]
|需要记录|原因
|电压、相数和接线图|线圈两端电压可能与线电压不同
|从上往下数的窑节和槽位|外观相似的线圈额定参数可能不同
|阻值、测量温度和测点|支路读数可能包含多支线圈
# drift|电阻升高 10%，功率损失多少？
假设某纯电阻支路全接通时两端电压有效值为 240 V。比较同一温度下的两次阻值记录。电压固定时，功率与电阻成反比。[4]
= P₂ / P₁ = R₁ / R₂ = 24 / 26.4 = 0.9091
@ kilnWatts|在对比温度下，电阻增至 26.4 Ω 时，电流由 10 A 降到约 9.09 A，功率减少约 218 W。
! kiln-power
若记录来自冷态，结果只能估算刚接通时的功率。{nichrome-heating-element|线圈升温后}电阻可能变化。这个例子无法给出更换门槛，也不能直接推算烧成时间。
# evidence|只有最后一段升温变慢，先查什么？
选装窑量相近且采用同一{electric-kiln-temperature-controller|烧成程序}的两次记录，比较末段相同温度区间的实际耗时。如果型号支持电流诊断，保存同一窑节本次与以往的读数。电流偏低也可能来自供电或开关器件问题。[3]
电气检测应交给具备资质的人员。测电阻前须隔离电源、执行上锁挂牌程序并验电。严禁在带电窑炉上使用电阻档。[5]
# faq|常见问题
? 整节窑的读数能和一支备件相比吗？
仅当测点只对应那支线圈时才可以。两支 24 Ω 线圈串联为 48 Ω，并联为 12 Ω，先核对接线图。[4]
? 电阻增加 10% 就必须换吗？
没有通用的 10% 报废线。按窑炉厂家针对具体型号、位置和测量条件的检修标准判断。
? 换控制器能恢复损失的功率吗？
支路已全接通时，继续延长接通时间无法提高瞬时功率。调整程序前先看{pid-controller-for-heating-element|控制输出和负载记录}。`]
},
{
 slug:'high-temperature-heating-element',subject:1,kind:0,published:'2026-12-17',visual:'wireStretch',
 refs:['N80','A1','KSD','K17'],tool:'calculators#wire-growth',
 tags:'high temperature heating element furnace heating wire thermal expansion FeCrAl silicon carbide SiC MoSi2 molybdenum disilicide 热膨胀 高温加热元件 硅碳棒 硅钼棒',
 title:['High temperature heating elements for furnaces: wire, SiC and MoSi₂','高温炉如何比较电热丝、硅碳棒和硅钼棒？'],
 intro:['Start with the predicted temperature of the hottest part of the element. A furnace controller reading of 1,200 °C leaves the actual wire temperature unknown. Check the atmosphere, duty and supports against the data for the exact grade.','选型先看元件最热点的预计温度。炉温仪表显示 1,200 °C 时，实际丝温仍然未知。要按具体牌号核对炉内气氛、工作周期和支撑方式。'],
 body:[`# limits|Which temperature does each supplier quote?
An element transferring heat to a cooler load needs a temperature difference. The gap depends on surface loading, radiation, gas movement and shielding. Ask for a hot-spot estimate under the most demanding part of the cycle before accepting a material.
|Example grade|Construction|Published temperature basis
|Nikrothal 80 [1]|NiCr wire|1,200 °C continuous in air
|Kanthal A-1 [2]|FeCrAl wire|1,400 °C continuous in air
|Globar SD [3]|Silicon carbide rod or tube|Product range up to 1,600 °C
|Kanthal Super 1700 [4]|Molybdenum disilicide|1,700 °C maximum operation in air
The figures describe named grades under different conditions. For example, a predicted 1,250 °C wire hot spot in continuous air service exceeds the first row by 50 °C. The second row passes that single temperature check. Approval still requires a review of the atmosphere, cycling and mechanical design.
# movement|How far does a straight wire grow?
Use the mean expansion coefficient for the full interval from 20 °C. For a free 500 mm Kanthal A-1 sample at a uniform 1,000 °C, the temperature rise is 980 K. Its mean coefficient is 15 µm/(m·K). [2]
= ΔL = 500 × 15 × 980 / 1,000,000 = 7.350 mm
@ wireStretch|Free elongation of two 500 mm straight wires heated from 20 to 1,000 °C. Bars show the increase alone. [1][2]
! wire-growth
|Interval (°C)|A-1 · µm/(m·K)|Nikrothal 80 · µm/(m·K)
|20–250|11|14.1
|20–500|12|14.9
|20–750|14|16.0
|20–1,000|15|17.2
Use one row for the entire interval. Adding the four expansions would count the lower temperatures repeatedly. The data apply to the two metal wires only. [1][2]
# review|What belongs on the furnace drawing?
Mark the active section, supported spans, fixed ends and the direction in which movement is possible. For a helix, wire length and axial length differ. Pitch, restraint, sag and time-dependent creep affect the installed shape. Ask the supplier to review hot clearances.
# faq|Common questions
? Can a 1,400 °C rated wire run a furnace at 1,400 °C?
The air rating alone cannot establish that. A hotter wire may exceed its limit while the chamber is still heating.
? Can I put a SiC rod into a wire element circuit?
A material change needs a new review of geometry, terminals, electrical behavior and power control. Obtain the element maker’s matched specification. [3]
? Can the expansion coefficient predict hot resistance?
It describes dimensional change. For {nichrome-heating-element|nichrome power at temperature}, use grade-specific resistivity factors and the relevant electrical model.`,
`# limits|厂家标出的温度指什么？
元件向温度较低的工件传热需要温差。温差受面负荷、辐射、气流和遮挡影响。选定材料前，请供应商估算工作周期中最苛刻阶段的元件热点温度。
|牌号示例|结构|厂家温度口径
|Nikrothal 80 [1]|镍铬丝|空气中连续使用 1,200 °C
|Kanthal A-1 [2]|铁铬铝丝|空气中连续使用 1,400 °C
|Globar SD [3]|碳化硅棒或管|产品温度范围上至 1,600 °C
|Kanthal Super 1700 [4]|二硅化钼|空气中最高工作温度 1,700 °C
各行的适用条件不同。例如在空气中连续工作，若预计丝温热点为 1,250 °C，就比第一行上限高出 50 °C。第二行通过了这项温度初筛，仍需复核气氛、冷热循环和机械设计。
# movement|直丝受热会伸长多少？
选取从 20 °C 开始、覆盖整个温区的平均膨胀系数。一段可自由伸长的 500 mm Kanthal A-1 直丝均匀升至 1,000 °C，温升为 980 K，平均系数为 15 µm/(m·K)。[2]
= ΔL = 500 × 15 × 980 / 1,000,000 = 7.350 mm
@ wireStretch|两种 500 mm 直丝从 20 °C 升至 1,000 °C 的自由伸长量。条长只表示增量。[1][2]
! wire-growth
|温区 (°C)|A-1 · µm/(m·K)|Nikrothal 80 · µm/(m·K)
|20–250|11|14.1
|20–500|12|14.9
|20–750|14|16.0
|20–1,000|15|17.2
按完整温区选一行。若把四行伸长量相加，会重复计算低温段。表中数据仅适用于这两种金属丝。[1][2]
# review|炉体图纸上需要标什么？
标出发热段、支撑跨距、固定端和允许移动的方向。螺旋元件的丝材展开长与轴向长度不同。节距、约束、下垂和长期蠕变都会影响安装后的形状。热态间隙需交由供应商复核。
# faq|常见问题
? 标称耐温 1,400 °C 的丝能用在 1,400 °C 的炉子里吗？
仅凭空气中额定值无法确定。炉膛还在升温时，温度更高的丝材就可能超限。
? 硅碳棒可以直接接入原电热丝回路吗？
换材料要重新核对几何尺寸、端子、电气特性和功率控制方式，请厂家提供配套规格。[3]
? 能用热膨胀系数预测热态电阻吗？
膨胀系数描述尺寸变化。估算{nichrome-heating-element|镍铬丝热态功率}应使用对应牌号的电阻率系数和适用的电气模型。`]
},
{
 slug:'infrared-heating-element',subject:1,kind:1,published:'2026-12-17',visual:'beltExposure',
 refs:['CRE','CPR','FTE','FQE'],tool:'calculators#ir-exposure',
 tags:'infrared heating element conveyor radiant exposure residence time line speed heater distance heat flux irradiance quartz ceramic 红外加热元件 输送带 照射时间 热流密度',
 title:['Infrared heating elements on a conveyor: belt speed and radiant exposure','输送带红外加热元件，带速如何影响工件接收的能量？'],
 intro:['A 650 W emitter rating tells you its electrical input. To compare energy reaching a moving sheet, measure irradiance along its path and multiply the path average by time in the heated zone. Check the edges and center separately.','650 W 表示元件的额定输入电功率。要比较移动板材接收的辐射能量，需沿运动轨迹测量辐照度，再用轨迹平均值乘以加热区停留时间。边缘和中心要分开算。'],
 body:[`# plane|Where should I measure?
Map the plane occupied by the product surface at the intended working distance. Ceramicx used a traversing heat flux sensor to compare reflectors at several distances. Its results depend on the test geometry and the detector’s spectral response. Use a calibrated instrument appropriate to the source and document its range. [1]
|Quantity|Unit|How to obtain it
|Electrical input|W|Emitter rating or measured real power
|Installed density|kW/m²|Electrical power divided by array footprint
|Incident irradiance|kW/m²|Radiation reaching a unit area at the workpiece
|Radiant exposure|kJ/m²|Irradiance integrated over time
Installed density and incident irradiance can share units even when their values differ. For example, {ceramic-heating-element|ceramic} and {quartz-heating-element|quartz} emitters are both available at 650 W. The data sheets describe different radiating surfaces and spectral ranges. [3][4]
# belt|What changes when belt speed doubles?
Take a 1.2 m zone at 3 m/min. A point on the sheet spends 60 × 1.2 / 3 = 24 s in the zone. Suppose three equal-length sections along its track average 6, 10 and 8 kW/m². With fixed speed the path mean is 8 kW/m².
= H = 8 kW/m² × 24 s = 192 kJ/m²
@ beltExposure|Each section is 0.4 m long. At 3 m/min each contributes eight seconds of exposure. The three incident energies add to 192 kJ/m².
! ir-exposure
At 6 m/min the time falls to 12 s and incident energy to 96 kJ/m² if the radiation field stays fixed. For unequal sections, add each local irradiance multiplied by its own dwell time. Include stops separately.
# uniformity|Can one hot spot hide a cold edge?
In a Ceramicx PEEK trial with 2,000 W shortwave halogen tubes, the reported maximum was 485 °C and differences reached 83 °C. An isolated peak could give a misleading impression of uniformity. Those numbers apply to that test setup. [2]
In a line trial, suppose the edge track averages 6 kW/m² against 8 at the center. In 24 s it receives 144 kJ/m², 25% less than the center. Slowing the belt increases both exposures while retaining that ratio. Check the reflector and edge coverage before increasing the whole line’s heating time.
# faq|Common questions
? Does doubling radiant exposure double the temperature rise?
Absorption, transmission, thickness and heat loss all matter. Confirm product temperatures at the exit and through the thickness where relevant.
? Can I scale the result with an inverse-square law?
An extended array with reflectors can behave differently from a point source. Repeat the map at the new working distance. [1]
? Which direction is the heated length?
Measure parallel to belt travel over the same interval used for the irradiance average. The width across the belt determines where to sample additional tracks.`,
`# plane|辐照度应该在哪里测？
按预定工作距离，在工件表面所在平面布点。Ceramicx 用移动式热流传感器对比不同距离下的反射罩表现。测量结果受试验几何条件和探测器光谱响应影响。应选用适合该辐射源且已校准的仪器，并记录响应范围。[1]
|物理量|单位|获取方式
|输入电功率|W|额定值或实测有功功率
|装机功率密度|kW/m²|总电功率除以阵列占地面积
|入射辐照度|kW/m²|工件平面单位面积接收的辐射功率
|辐射曝量|kJ/m²|辐照度对时间的积分
装机功率密度与辐照度可以同单位，数值却往往不同。{ceramic-heating-element|陶瓷元件}与{quartz-heating-element|石英元件}都有 650 W 规格，资料中列出的辐射表面和波长范围各有差异。[3][4]
# belt|带速翻倍会发生什么？
加热区长 1.2 m，带速 3 m/min。板材上一点在区内停留 60 × 1.2 / 3 = 24 s。假设沿该轨迹分成等长三段，各段平均辐照度为 6、10、8 kW/m²。匀速通过时，轨迹平均值为 8 kW/m²。
= H = 8 kW/m² × 24 s = 192 kJ/m²
@ beltExposure|每段长 0.4 m，带速 3 m/min 时每段照射 8 秒。三段的单位面积入射能量合计为 192 kJ/m²。
! ir-exposure
若辐射场不变，带速增至 6 m/min，停留时间缩至 12 s，辐射曝量降至 96 kJ/m²。分段不等长时，用每段辐照度乘以各自停留时间后求和。停线时间单独计入。
# uniformity|一个热点会掩盖边缘偏冷吗？
Ceramicx 对 PEEK 样品采用 2,000 W 短波卤素灯管的试验中，最高温度达到 485 °C，测点温差却高达 83 °C。单看最高温很容易误判均匀性。这组数字仅适用于原试验条件。[2]
假设某生产线边缘轨迹平均为 6 kW/m²，中心为 8 kW/m²。24 秒内边缘接收 144 kJ/m²，比中心少 25%。减慢带速会同时增加两处曝量，但比例不变。延长整线加热时间前，先检查反射罩和边缘覆盖。
# faq|常见问题
? 辐射曝量翻倍，温升也翻倍吗？
吸收、透射、厚度和热损失都会影响温升。应实测出口温度，必要时检查厚度方向的温差。
? 改变距离后能用平方反比定律换算吗？
带反射罩的面阵列与点光源的表现可能不同。改变工作距离后应重新布点测量。[1]
? 加热区长度沿哪个方向量？
沿输送带行进方向量，起止点与计算平均辐照度的区间一致。带宽方向用于选取其他测量轨迹。`]
},
{
 slug:'inline-immersion-heater',subject:1,kind:1,published:'2026-12-17',visual:'inlineHeat',
 refs:['TCH','Q','PSZ','TCSE','TCIN'],tool:'calculators#inline-duty',
 tags:'inline immersion heater sizing circulation heater flow through liquid water electric process in line kW temperature rise L/min 管道加热器 在线浸入式加热器 流通式加热器',
 title:['Inline immersion heater sizing from flow and temperature rise','管道式浸入加热器怎样按流量和温升选功率？'],
 intro:['Use the flow through the heater and the temperature rise across it in one pass. Heating 6 L/min of water from 20 to 40 °C takes about 8.36 kW in the liquid. With 0.24 kW of steady losses, the heater needs to supply 8.60 kW.','取流经加热器的实际流量和一次通过的进出口温差。让 6 L/min 的水从 20 °C 升至 40 °C，水需吸热约 8.36 kW。若稳态热损失为 0.24 kW，加热器需提供 8.60 kW。'],
 body:[`# boundary|Where does the calculation start and end?
A circulation heater can house a {screw-plug-immersion-heater|screw plug} or {flanged-immersion-heater|flanged immersion heater} inside a flow vessel. Use inlet and outlet temperatures at the boundaries of that vessel. Count only losses within those boundaries. [1][2]
For a recirculating tank, the temperature difference between the start and end of a batch may be much larger than the rise on each pass. Calculate the {immersion-heater-sizing|tank warm-up load} separately. Do not count the same heat twice.
# duty|How many kW does the stream need?
Use flow Q in L/min, density ρ in kg/L at the meter and average specific heat cₚ in kJ/(kg·K). At steady flow without boiling, multiply the mass passing per second by its sensible heat gain. [2]
= P = (Q × ρ / 60) × cₚ × (Tout − Tin) + losses
@ inlineHeat|Illustrative water balance at steady flow. The heater receives 8.60 kW and the stream carries away 8.36 kW of added heat.
! inline-duty
|Step|Calculation|Result
|Mass flow|6 × 1.00 / 60|0.100 kg/s
|Sensible heat rate|0.100 × 4.18 × 20|8.36 kW
|Total heat rate|8.36 + 0.24|8.60 kW
Process Technology’s TYTAN water sizing sheet uses a rounded factor of 0.07 × L/min × rise in °C. That gives 8.40 kW before the separate loss allowance in this example. The 0.04 kW difference comes from rounding the water factor. [3]
# limits|What if flow falls while input stays fixed?
With 8.36 kW still reaching the liquid, halving the water flow to 3 L/min would double the predicted rise to 40 K. This illustrates a hazard. Never use flow restriction to test this relationship. The model cannot predict local boiling, sheath temperature or the safe minimum flow. [4][5]
Ask the supplier for the minimum flow, pressure drop at both flow limits, design pressure and temperature, wetted materials and allowable {tubular-heater-watt-density|sheath watt density}. Specify independent overtemperature protection, loss-of-flow shutdown and appropriate pressure relief with the equipment designer. [4][5]
# faq|Common questions
? Can I enter a pump’s nameplate capacity?
Use actual flow through the heated branch. A bypass can carry part of the pump flow around the heater.
? Can I use the water factor for oil?
Use the {oil-immersion-heater|oil’s properties} across the operating range. Review viscosity, film temperature and compatibility separately.
? Is an 8.60 kW result a catalog selection?
It is a calculated duty at one operating point. Verify inlet extremes, heat losses, supply voltage and controls before selecting a rating. The calculation excludes phase changes and startup of a cold vessel.`,
`# boundary|计算边界从哪里到哪里？
循环加热器可将{screw-plug-immersion-heater|螺塞式}或{flanged-immersion-heater|法兰式浸入加热器}装入流通筒体。温度取筒体入口和出口，热损失只计这两个位置之间的部分。[1][2]
若连接循环水箱，整箱从初温升至目标温度的温差可能远大于每次通过加热器的温升。应另算{immersion-heater-sizing|整箱升温负荷}，不要把同一份热量算两遍。
# duty|这股液流需要多少千瓦？
流量 Q 用 L/min，流量计处的密度 ρ 用 kg/L，平均比热容 cₚ 用 kJ/(kg·K)。在稳定流动且无相变时，将每秒通过的质量乘以每千克液体增加的显热。[2]
= P = (Q × ρ / 60) × cₚ × (出口温度 − 入口温度) + 热损失
@ inlineHeat|稳态水流能量平衡示例。加热器输入 8.60 kW，其中 8.36 kW 用于提高水温。
! inline-duty
|步骤|计算|结果
|质量流量|6 × 1.00 / 60|0.100 kg/s
|液体吸热功率|0.100 × 4.18 × 20|8.36 kW
|总需求|8.36 + 0.24|8.60 kW
Process Technology 的 TYTAN 水加热选型表采用近似式 0.07 × 流量（L/min）× 温升（°C）。代入算例，另计热损失前得到 8.40 kW。与 8.36 kW 相差 0.04 kW，来自水的计算系数取近似值。[3]
# limits|输入功率不变，流量下降会怎样？
假设液体仍吸收 8.36 kW，水流量降至 3 L/min 时，预测温升会翻倍至 40 K。这是风险示例，严禁通过节流试验验证。该模型无法预测局部沸腾、护套温度和安全最低流量。[4][5]
向供应商确认最低流量、流量上下限对应的压降、设计压力与温度、接液材质及允许的{tubular-heater-watt-density|护套面负荷}。与设备设计人员核定独立超温保护、断流停热和泄压措施。[4][5]
# faq|常见问题
? 可以直接填泵的铭牌流量吗？
取实际流经加热支路的流量。有旁路时，部分泵流量可能绕过加热器。
? 加热油品也能用水的系数吗？
应采用工作温区内的{oil-immersion-heater|油品物性}，并另行评估黏度、油膜温度和材料相容性。
? 算出 8.60 kW 就可以按这个功率下单吗？
这只是一个工况下的需求。选型前要核对入口温度波动、散热、供电电压和控制方式。计算未计相变及冷筒体启动升温。`]
}
]
