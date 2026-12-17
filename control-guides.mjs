// Process control selection, cycle timing and fluid-side estimates.
export const controlGuides=[
{
 slug:'electric-kiln-temperature-controller',modified:'2026-12-17',subject:5,kind:0,visual:'kilnPlan',refs:['SK','SKM','omtech'],tool:'calculators#ramp-soak',
 tags:'best electric kiln temperature controller pottery ceramic programmable cone fire kilnmaster ramp hold profile heatwork firing schedule 陶瓷 电窑 烧成 测温锥 温控器 程序',
 title:['Choosing an electric kiln temperature controller for your firing schedule','按烧成曲线选择电窑温控器'],
 intro:['Start with a firing you need to repeat. A cone-based program suits a studio working to a ceramic cone. A custom ramp and hold program lets you specify individual rates, targets and holds, including a controlled cooling stage. Check both functions against the exact kiln and controller revision.','先拿出一条需要重复执行的烧成曲线。按锥号烧制陶瓷，可优先看锥烧程序。若要逐段指定速率、目标温度和保温时间，或要控制降温过程，就要核对自定义程序功能。具体功能取决于窑型和控制器版本。'],
 body:[`# modes|What should the controller remember?
@ kilnPlan|The two rows describe user inputs. The same peak temperature can be reached along different paths. [1]
Skutt’s KilnMaster ConeFire mode takes preheat time, cone value, firing speed and a peak hold. Cone correlation can adjust the final temperature to account for how the kiln actually heats. A cone responds to heatwork, so recording only the highest thermocouple reading loses information. [1]
In Ramp/Hold mode the operator specifies a rate, an end temperature and a hold for each segment. Skutt lists up to 32 segments and 12 stored profiles on its feature page. Check the manual for the date of manufacture before applying those figures to an older controller. [1][2]
# compare|Test a candidate against your own work
|Studio requirement|What to ask the supplier to demonstrate
|Repeat two clay bodies|Recall each program by name or number and review its entries
|Reduce the rate near the peak|Enter a second ramp with a different rate
|Manage cooling|Enter a lower target and confirm how the kiln tracks it
|Replace an older control|Confirm model, revision, sensor types, zones and approved power interface
A studio with 14 recipes of four segments each needs room for 14 profiles if all must stay on the controller. A 12-profile memory falls short by two even though every recipe fits comfortably within the segment limit. Ask how programs are backed up and restored.
# timing|Read a time estimate correctly
For a timing exercise, take a falling setpoint from 800 to 650 °C at 75 °C/h with a 20-minute hold. Enter 800, 650, 75 and 20 below. The ramp takes 120 minutes and the programmed total is 140 minutes. This is an arithmetic example only. Select firing conditions with the kiln and material suppliers.
! ramp-soak
A controller can add heat to slow natural cooling. Faster cooling may require equipment the kiln lacks. Compare the {pid-oven-temperature-controller|program clock} with the recorded temperature before promising a completion time. [3]
# faq|Common questions
? Can a basic PID replace ConeFire?
A {pid-temperature-controller|PID loop} regulates a setpoint. Cone selection and heatwork compensation are separate functions that need explicit support. [1]
? Does a second thermocouple add a control zone?
A second reading can be for monitoring. Verify independent output channels and the approved kiln configuration.
? What should I bring to a retrofit inquiry?
For a slow firing, first compare the {kiln-heating-element|element ratings by position}. Bring the kiln nameplate, controller version, existing documentation and one complete program. Ask the manufacturer to confirm compatibility and independent overtemperature protection before ordering. [2]`,
`# modes|控制器要记住什么？
@ kilnPlan|两行分别列出两种模式的输入项。即使最高温度相同，升温过程也可能不同。[1]
以 Skutt KilnMaster 为例，ConeFire 模式输入预热时间、锥号、烧成速度和峰值保温时间。锥号补偿功能会结合窑炉实际升温表现调整终点温度。测温锥反映时间和温度的共同作用，只记录热电偶最高读数会漏掉过程信息。[1]
Ramp/Hold 模式逐段指定速率、终点温度和保温时间。Skutt 功能页列出最多 32 段，可存 12 条曲线。旧控制器要按生产日期查对应手册，确认是否具备这些功能。[1][2]
# compare|带着自己的工艺做演示
|工作室需求|请供应商演示或确认
|轮换两种坯料|按名称或编号调出各自程序，逐项复核
|接近峰值时减速|增加第二段，以另一速率升温
|控制冷却|输入较低目标，说明如何跟踪降温曲线
|替换旧控制器|核对型号、版本、传感器、分区和获准使用的功率接口
假如有 14 套配方，每套 4 段，并且都要常驻控制器，存储 12 套程序的机型就少了两个位置。即使每套段数绰绰有余，仍要问清怎样备份和恢复程序。
# timing|怎样看懂时间估算？
用一段降温做算术练习。设定值从 800 降至 650 °C，速率为每小时 75 °C，随后保温 20 分钟。下方输入起点 800、终点 650、速率 75、保温 20，降温段为 120 分钟，程序共 140 分钟。实际烧成条件请与窑炉和材料供应商确认。
! ramp-soak
控制器可以补热来减缓自然冷却。如果要求更快降温，窑炉可能缺少相应的冷却能力。安排出窑时间前，先比较{pid-oven-temperature-controller|程序时间}和实测温度记录。[3]
# faq|常见问题
? 普通 PID 可以替代锥烧程序吗？
{pid-temperature-controller|PID 回路}负责跟踪设定值。锥号选择与热工量补偿需要控制器另行支持。[1]
? 多一支热电偶就多一个温区吗？
第二路读数可能只供监视。要核对是否有独立输出通道，以及窑炉允许的分区配置。
? 咨询旧窑改造要带什么？
若烧成时间延长，先按位置核对{kiln-heating-element|电窑元件额定参数}。准备窑炉铭牌、控制器版本、原始资料和一条完整程序。订购前请制造商核对兼容性及独立超温保护。[2]`]
},
{
 slug:'pid-oven-temperature-controller',subject:5,kind:1,visual:'ovenClock',refs:['C321','C350','omtech'],tool:'calculators#ramp-soak',
 tags:'pid oven temperature controller programmable ramp and soak dwell hold timer time calculator heat treatment setpoint 烘箱 温控器 升温 保温 工件 时间',
 title:['PID oven temperature controllers and the start of soak time','PID 烘箱温控器从何时开始计保温时间？'],
 intro:['Check which event starts the timer. The programmed setpoint can reach its target before the chamber sensor enters tolerance, and the center of a heavy part can arrive later still. The acceptance procedure determines which clock matters.','先查计时器由什么事件触发。设定值到达目标时，箱内探头可能还没进入允许范围，厚工件中心则可能更晚。要按验收规程确定保温计时依据。'],
 body:[`# clocks|Three clocks in one oven
@ ovenClock|Illustrative log. Each row ends 30 minutes after its own start. A controller needs the relevant input and logic to implement a particular rule.
Suppose the setpoint rises from 20 to 180 °C at 120 °C/h. The chamber enters a specified band at minute 85. The last required load probe enters at minute 97. Assume all stay within their bands afterward.
|Start rule|Start, min|End after 30 min
|Setpoint arrives|80|110
|Chamber in band|85|115
|Last load probe in band|97|127
Stopping at minute 110 gives the last probe just 13 minutes in band. If the specification requires 30 continuous minutes on that probe, the shortfall is 17 minutes. Check what happens if a reading leaves the band. Resetting a timer and pausing it yield different totals.
# arithmetic|Calculate one ramp and one hold
The ramp spans 160 °C. Divide by 120 °C/h and multiply by 60 to obtain 80 minutes. The calculator follows the programmed setpoint. It excludes delays for load temperature, stabilization or controller holdback. [3]
! ramp-soak
For several segments, use each target as the next start and sum the elapsed times. A rate of 120 °C/h is 216 °F/h. Convert the temperature differences without adding 32, and convert the endpoints separately.
# memory|How many program segments do you need?
Carbolite describes the 3216P1 as having eight paired segments. Each combines a ramp with a dwell, which may be zero. Its 3508P1 instead allows 20 individual ramps, steps or dwells. [1][2]
Six ramps each followed by a nonzero hold use six paired entries or twelve individual entries. Compare the full sequence when selecting an {electric-kiln-temperature-controller|electric kiln controller} or oven programmer.
# faq|Common questions
? Does PID include a program timer?
Check the model suffix. Feedback control, ramp generation and timed dwell are separately specified capabilities. [1][3]
? Why is the oven late at full output?
Review load mass, available heat and losses before changing {pid-autotune|PID settings}. A requested rate can exceed the loaded oven’s capacity.
? Which trace should I retain?
Record setpoint, chamber and required load channels with a common clock and the timer state. Include sensor locations and the applicable acceptance limits.`,
`# clocks|同一台烘箱里的三种计时起点
@ ovenClock|示例记录中，每行从各自起点计时 30 分钟。要实现某条规则，仪表必须具备对应的输入和计时逻辑。
假设设定值从 20 升至 180 °C，速率为 120 °C/h。箱温在第 85 分钟进入规定范围，最后一支要求监测的工件探头在第 97 分钟进入范围。此后各测点都保持在允许范围内。
|计时依据|起点（分钟）|保温 30 分钟的终点
|设定值到达|80|110
|箱温进入范围|85|115
|最后一个工件测点进入范围|97|127
如果第 110 分钟停止，最后一个工件测点只在范围内停留了 13 分钟。若要求连续 30 分钟，尚差 17 分钟。还应核对读数越界时的处理方式，清零重计和暂停后续计会得到不同结果。
# arithmetic|计算一段变温和保温
温差 160 °C，除以 120 °C/h，再乘以 60，得到 80 分钟。下方工具按程序设定值计算，未计入等待工件升温、系统稳定或程序暂停所用的时间。[3]
! ramp-soak
多段时把上一段的目标作为下一段起点，再累加各段时长。120 °C/h 相当于 216 °F/h。换算温差时无需加 32，起点与终点温度需分别换算。
# memory|一条程序要占几段？
Carbolite 3216P1 支持 8 个组合段，每段包含一次变温和一次保温，保温可设为零。3508P1 则能设置 20 个独立段，每段可以是变温、阶跃或保温。[1][2]
如果曲线有 6 次变温，且每次后面都有非零保温，就要占用 6 个组合段或 12 个独立段。选{electric-kiln-temperature-controller|电窑控制器}或烘箱程序仪时，最好拿完整曲线逐项核对。
# faq|常见问题
? 有 PID 就带程序计时吗？
要看具体型号后缀。反馈控制、斜坡设定和定时保温的规格需要分别核对。[1][3]
? 为什么满输出时烘箱仍追不上程序？
调整{pid-autotune|PID 参数}前先查装载质量、可用热功率和散热。目标速率可能超过烘箱带载能力。
? 应保留哪些记录？
用同一时钟记录设定值、箱温、规定的工件测点和计时状态，同时注明测点位置与验收范围。`]
},
{
 slug:'mold-temperature-controller',subject:5,kind:1,visual:'moldCircuit',refs:['REG','CONAIR','Q'],tool:'calculators#mold-heat',
 tags:'mould temperature controller what is mold temperature controller injection molding TCU water oil heating cooling flow rate heat transfer delta T 模温机 运水 供回水 模具 注塑 油温机',
 title:['How a mold temperature controller works and how to check heat transfer','模温机的工作原理与模具回路换热计算'],
 intro:['A mold temperature controller circulates water or thermal oil through passages in the tool. It can warm the mold before production and remove heat during molding. The fluid temperature on the display may differ from the cavity wall temperature.','模温机让水或导热油在模具流道中循环，开机时可以预热模具，生产中可以带走热量。仪表显示的介质温度与模腔壁温可能有差异。'],
 body:[`# circuit|Find the two measurement points
@ moldCircuit|One water circuit at steady flow. The arrows follow the fluid from the temperature control unit (TCU) through the mold and back. [1][2]
In a mould temperature controller, the pump moves the fluid, the heater adds energy and a cooling path rejects excess heat. Cooling hardware varies with the unit. Identify the process supply and return separately from the plant cooling connections. [1][2]
Place the measurement boundary around the mold. Use inlet and outlet temperatures for the same branch and the flow through that branch. Readings at the TCU also include heat exchange in the hoses. A mixed return can hide a low-flow branch.
# balance|What do 12 L/min and a 3 °C rise mean?
Using rounded water properties, 12 L/min × 1 kg/L ÷ 60 gives 0.2 kg/s. Each kilogram gains about 4.18 × 3 = 12.54 kJ. The water carries away 2.508 kJ per second, or 2.508 kW. The calculation applies the sensible heat balance to a continuous flow. [3]
! mold-heat
|Return at a 40 °C supply|Fluid power at 12 L/min|Interpretation
|43 °C|+2.508 kW|Heat leaves the mold
|40 °C|0 kW|No measured net rise
|37 °C|−2.508 kW|Fluid warms the mold
A differential error of 0.2 °C changes this estimate by 0.167 kW. At only 0.5 °C measured rise that error is 40% of the reading. Compare the probes together at one temperature before interpreting a small difference. For cycling loads, average synchronized flow and temperature products over full cycles.
# specify|Select the unit against three duties
Ask for pump flow at the circuit pressure drop, cooling capacity at the available plant water temperature and heating capacity for the desired warm-up time. The fluid-side reading above covers only one operating condition. Confirm fluid, temperature, pressure and compatibility limits with the supplier. [1][2]
For warm-up, account for the mold steel, fluid and losses separately as in the {immersion-heater-sizing|heat-up energy example}. Keep barrel heating on its own {band-heater-temperature-controller|control zone}.
# faq|Common questions
? Are mold and mould temperature controllers different?
These are US and British spellings for the same equipment. TCU stands for temperature control unit.
? Can I use the water defaults for oil?
Enter the oil supplier’s density in kg/L and specific heat in kJ/(kg·K) at the mean temperature. Divide kg/m³ by 1000 to obtain kg/L.
? Does normal total flow prove every passage is clear?
Parallel branches can share flow unevenly. Compare branch flows and return temperatures with records from a known good cycle.`,
`# circuit|先确定两个测温位置
@ moldCircuit|稳定流量下的一路水循环。箭头沿介质从模温机（TCU）到模具再返回的方向绘制。[1][2]
模温机靠泵推动介质，加热器补热，冷却回路排出多余热量。冷却结构因机型而异，先分清通往模具的供回液接口和连接厂务冷却水的接口。[1][2]
若只想看模具的换热量，就把测量范围限定在模具两端。温度和流量都取同一支路。在模温机端测量还会包含软管的换热，多支路混合后的回液温度则可能掩盖某一路流量不足。
# balance|流量 12 L/min、温升 3 °C 代表什么？
按水的近似物性，12 L/min × 1 kg/L ÷ 60 得到 0.2 kg/s。每千克水吸收约 4.18 × 3 = 12.54 kJ，每秒带走 2.508 kJ，换热功率为 2.508 kW。这里将显热平衡用于连续流动的液体。[3]
! mold-heat
|进模 40 °C 时的出模温度|流量 12 L/min 时的流体吸热功率|含义
|43 °C|+2.508 kW|热量离开模具
|40 °C|0 kW|未测出净温升
|37 °C|−2.508 kW|流体加热模具
温差若有 0.2 °C 误差，换热功率估算值会相差约 0.167 kW。当测得温升只有 0.5 °C 时，这项误差占读数的 40%。解读小温差前，先将两支探头置于同一温度比对。对周期性负荷，按同步采样值逐次计算流量与温差的乘积，再取完整周期的平均值。
# specify|选型要核对三种能力
分别核对回路压降下的泵流量、现场冷却水温下的制冷能力，以及按预热时间要求计算的加热能力。上例的流体换热功率只代表一个工况。还要向供应商核对介质、温度、压力及相容性限制。[1][2]
预热时可参考{immersion-heater-sizing|升温能量算例}，分别计入模具钢、介质与散热。料筒加热则需单独考虑{band-heater-temperature-controller|加热圈温区}。
# faq|常见问题
? mold 和 mould temperature controller 有区别吗？
两者分别是美式与英式拼写，都指模温机。TCU 是温度控制单元的英文缩写。
? 油温机可以沿用水的默认物性吗？
请查导热油在平均液温下的密度和比热容，分别以 kg/L 和 kJ/(kg·K) 输入。若密度单位为 kg/m³，先除以 1000。
? 总流量正常就说明各路都畅通吗？
并联支路可能分流不均。应逐路比较流量与回液温度，参照正常生产周期的历史记录判断。`]
},
{
 slug:'digital-temperature-controller',subject:5,kind:0,visual:'panelSpec',refs:['OMEC','omron','omtech'],tool:'calculators#temperature-error',
 tags:'digital temperature controller how do temperature controllers work digital PID controller panel meter PV SV SP relay SSR 4-20mA thermocouple pt100 数显温控器 温控仪 继电器 输出 精度 分辨率',
 title:['Choosing a digital temperature controller by input, output and accuracy','数显温控器怎样核对输入、输出与精度？'],
 intro:['Match the sensor signal, control output and indication accuracy before comparing panel sizes. Two digital temperature controllers can display the same temperature while requiring completely different output interfaces.','选数显温控器时，先核对传感器信号、控制输出和示值精度，再比较面板尺寸。两台仪表即使显示相同温度，也可能需要不同的输出接口。'],
 body:[`# path|Follow a reading from input to output
@ panelSpec|Example display in °C. PV is the measured value and SP is the requested value. The output box represents one ordered option. [1][2]
A sensor input reads the probe signal. A controller compares the measured temperature with a setpoint, then sends a command to a separate switching or power stage where required. Check the complete ordering code, including supply and output suffixes. [2]
|Signal on the specification|What to confirm
|Pt100|Resistance curve and {rtd-wiring|lead configuration}
|Type K|Thermocouple selection, polarity and reference junction
|4–20 mA input|Engineering limits on the {pt100-output-signal|transmitter} and display
|Control output|Relay contacts, SSR drive voltage or linear current
# output|Why two similar panels may be incompatible
OMRON lists relay, voltage for driving a solid-state relay (SSR), and linear current outputs within the E5EC family. A voltage drive supplies a low-power command to a compatible SSR. A linear current output requires a receiving input with the correct span and load. Confirm the specific model and have a qualified designer verify ratings and protection. [1]
An alarm relay may be reserved for a high-temperature warning while the main loop sends a current command. Record the function of each channel before selecting a replacement for a {band-heater-temperature-controller|barrel heating zone}.
# digits|Read the accuracy footnote
At 23 °C ambient, the E5EC specification for platinum resistance input gives the larger of 0.2% of indication and 0.8 °C, plus one digit. At 200.0 °C, 0.2% gives 0.4 °C. The 0.8 °C term wins. With a 0.1 °C last digit the indication limit in this example is ±0.9 °C. Check the input range and display increment for the actual version. [1]
A display increment of 0.1 °C tells you how the value is shown. Budget separately for probe tolerance, wiring, thermal gradients and reference uncertainty. Use the {thermocouple-calibration|indication comparison} to record the difference at a stable point.
# faq|Common questions
? Does digital mean PID?
Digital describes the instrument. Check whether it supports {pid-vs-on-off|on/off, PID or both modes}. [3]
? Can I substitute a matching face size?
Compare cutout, panel depth, connector clearance, supply, inputs and every output option against the drawings.
? What should I record before replacement?
Keep the full model code, sensor type, range, units, output mode, alarm functions and approved parameter backup with the equipment record.`,
`# path|顺着信号看输入和输出
@ panelSpec|图中单位为 °C，PV 是测量值，SP 是设定值。右边只示意一种订货输出选项。[1][2]
输入端读取探头信号，温控器把测温结果与设定值比较，按需向独立开关或功率级发出指令。查完整订货号时应包括供电与输出后缀。[2]
|规格栏里的信号|需要核对的项目
|Pt100|分度曲线与{rtd-wiring|引线配置}
|K 型|热电偶分度号、极性与参考端
|4–20 mA 输入|{pt100-output-signal|变送器}与显示端量程上下限
|控制输出|继电器触点、固态继电器驱动电压或线性电流
# output|面板相似为什么不能直接互换？
欧姆龙 E5EC 系列列出了继电器、固态继电器（SSR）驱动电压及线性电流等输出。驱动电压为配套 SSR 提供小功率控制信号。线性电流输出则要核对接收端的量程及负载。应按具体型号检查，由具备资质的设计人员核定额定值和保护措施。[1]
有些仪表由报警继电器发出高温警报，主回路则发送电流指令。替换{band-heater-temperature-controller|料筒加热温区}的仪表前，先逐路记录通道用途。
# digits|怎样看精度注释？
环境为 23 °C 时，E5EC 对铂电阻输入规定示值的 0.2% 和 0.8 °C 取较大者，再加一个末位数。示值 200.0 °C 时，0.2% 为 0.4 °C，应取 0.8 °C。若末位步长为 0.1 °C，本例的示值误差限为 ±0.9 °C。实际要核对对应版本的输入范围和显示步长。[1]
显示步长 0.1 °C 仅说明数字变化的最小单位。探头允差、接线、温度梯度和参考仪表不确定度要分别评估。可在稳定点用{thermocouple-calibration|示值比较方法}记录差值。
# faq|常见问题
? 数显就代表 PID 吗？
数显描述仪表的显示方式。要另查是否支持{pid-vs-on-off|开关控制、PID 或两者切换}。[3]
? 面板尺寸相同能替换吗？
对照图纸核对开孔、安装深度、端子空间、电源、输入和每一路输出选项。
? 更换前要记录什么？
将完整型号、传感器类型、量程、单位、输出模式、报警功能和经确认的参数备份一并存入设备档案。`]
},
{
 slug:'band-heater-temperature-controller',subject:5,kind:0,visual:'barrelZone',refs:['DBAND','DINS','omtech'],tool:'calculators#output-cycle',
 tags:'band heater temperature controller injection molding extruder barrel thermocouple heater zone mica clamp SSR 加热圈 发热圈 温控器 挤出机 料筒 温区',
 title:['Band heater temperature control on an extruder barrel','挤出机料筒加热圈的温控器与测点选择'],
 intro:['Identify the temperature you need to control before specifying the instrument. A thermocouple built into a band senses the heater locally. A probe in a barrel pocket senses metal at its tip. Neither reading alone establishes melt temperature.','选温控器前先明确控制目标。加热圈内置热电偶测的是加热器局部温度，料筒测温孔中的探头测的是端部附近的金属温度。仅靠其中一个读数都无法确定熔体温度。'],
 body:[`# location|Which part does the sensor follow?
@ barrelZone|One barrel zone in section. A marks a heater sensor and B a barrel pocket. The locations are schematic. [1]
Tempco offers a built-in J or K thermocouple on Duraband heaters and also lists clearance holes for external probes. A clearance hole alone tells you nothing about the final probe depth. Use the barrel drawing to locate the sensing junction. [1]
|Measurement|Useful for|What can differ
|A · Band|Local heater temperature|Barrel surface beneath the band
|B · Barrel pocket|Metal at a defined depth|Inside wall and melt
|Dedicated melt probe|Material at the sensing point|Other positions across the stream
# demand|Interpret the output percentage
Imagine two 500 W resistive bands in a single zone, each delivering its rated power when energized. With a 10 s window and 35% demand, ideal on-time is 3.5 s. The pair averages 350 W over that window. Compare the controller’s configured {pid-vs-on-off|output mode} with the hardware before applying this calculation. [3]
! output-cycle
That average describes electrical input. Contact, heat losses, material throughput and energy from shear all affect the temperature response. Record temperature and demand together at a stated screw speed and throughput.
# replacement|What belongs on a zone sheet?
Record the barrel position, band construction, diameter, width, rating of each band, sensor type and depth, controller input, output and independent temperature limit. For Duraband, Tempco specifies a clean, smooth barrel surface and secure clamping. Use the actual heater’s installation instructions. [2]
If readings shift after replacement, compare the sensor location and band fit with the original record before changing {pid-autotune|tuning parameters}. Have qualified personnel isolate the equipment and confirm safe temperature and absence of energy before physical inspection.
# faq|Common questions
? Can one controller run two bands?
A single loop can request the same output for a common zone with a properly engineered power stage. Independently regulated zones need separate feedback loops.
? Does 35% demand mean the power stage can be sized for 350 W?
The example energizes 1000 W during each on interval. Verify the full load, protection and switching duty with a qualified designer.
? Can I reuse a Type J input for a Type K band?
Check the {digital-temperature-controller|instrument options} and the complete sensor path. The {type-k-j-t-thermocouples|two thermocouple types} use different voltage curves.`,
`# location|探头跟踪的是哪个部位？
@ barrelZone|单个料筒温区的剖面示意。A 为加热圈测点，B 为料筒测温孔中的测点。具体位置按图纸确认。[1]
Tempco 的 Duraband 加热圈可内置 J 型或 K 型热电偶，也能给外置探头预留通孔。仅凭通孔无法判断探头最终伸入深度。要从料筒图纸上找出测量端的位置。[1]
|测点|适合观察|可能存在差异的部位
|A · 加热圈|加热器局部温度|圈下料筒表面
|B · 料筒孔|指定深度的金属温度|内壁与熔体
|专用熔体探头|测量端附近的物料|流道截面其他位置
# demand|怎样理解输出百分比？
假设一个温区有两只 500 W 电阻式加热圈，每只接通时均达到额定功率。在 10 秒的输出周期内，35% 需求对应接通 3.5 秒，两只加热圈在该周期的平均功率为 350 W。套用计算前应核实仪表的{pid-vs-on-off|输出模式}和硬件类型。[3]
! output-cycle
这里算出的是平均电输入功率。接触情况、散热、物料通过量和剪切生热都会影响温度响应。记录温度与输出需求时，一并注明螺杆转速和产量。
# replacement|每个温区应记录什么？
记录料筒位置、加热圈结构、直径、宽度、每只额定参数、探头类型与深度、控制器输入输出及独立限温措施。Tempco 对 Duraband 要求筒面清洁平滑、夹紧可靠。具体执行所用加热圈的安装说明。[2]
如果更换后示值改变，先对照原记录核实测点和贴合情况，再考虑{pid-autotune|整定参数}。实物检查前应由合格人员隔离设备，确认温度安全且危险能量已消除。
# faq|常见问题
? 一台温控器能带两只加热圈吗？
共用一个温区并配有正确设计的功率级时，一个回路可发出共同的输出指令。要分别调节的温区需各自具备反馈回路。
? 输出 35% 就能按 350 W 选功率级吗？
本例接通期间总功率为 1000 W。应由合格设计人员核对全负载、保护及开关工作条件。
? 原来的 J 型输入能接 K 型加热圈探头吗？
应核对{digital-temperature-controller|仪表选项}和完整信号路径。{type-k-j-t-thermocouples|两种热电偶}采用不同的热电势曲线。`]
}
]
