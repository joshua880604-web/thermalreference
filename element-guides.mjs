// Application guides for electrical input, resistance alloys and radiant arrays.
export const elementGuides=[
{
 slug:'pid-controller-for-heating-element',subject:5,kind:0,published:'2026-12-17',visual:'heaterPulse',
 refs:['OMEC','omtech','E','ommore'],tool:'calculators#heater-duty',
 tags:'PID controller for heating element solid state relay SSR output load current heater average power electrical energy time proportioning duty cycle heating element with temperature control 加热元件 PID 温控器 固态继电器 占空比 平均功率',
 title:['How to choose a PID controller for a heating element','加热元件如何选配 PID 温控器？'],
 intro:['Match the sensor to the controller input, the control signal to the power device and the power device to the heater load. A 35% command can still mean full heater current during each on interval. Use the full-load data when reviewing the switching equipment.','先核对传感器与温控器输入，再核对控制信号与功率器件，最后核对功率器件与加热负载。即使控制器只显示 35%，每次接通时也可能流过全部负载电流。核对开关设备时要看满载数据。'],
 body:[`# outputs|Which output does the heater system need?
A controller family can include several output versions. For example, OMRON lists relay, SSR drive and linear current options for the E5EC family. Read the complete ordering code. A panel with the same display can have a different electrical interface. [1]
|Output on the controller|What to verify downstream
|Relay contact|Load type, contact rating, switching frequency and electrical life
|Voltage pulse for a solid-state relay (SSR)|Required input voltage and current of the SSR
|Linear current signal|Configured range and input impedance of a compatible power controller
On the cited E5EC models the SSR drive is nominally 12 V DC. The specified maximum current is 40 mA, reduced to 21 mA for models with two control outputs. These are signal ratings. The separate power stage carries the heater current. [1]
# power|What does 35% output cost in energy?
Assume one resistive branch draws 2,400 W at 240 V while on. A time-proportional output at 35% over a 10 s window gives 3.5 s on and 6.5 s off. The on-state current is 2,400 / 240 = 10 A. Each window supplies 8.4 kJ. [2][3]
@ heaterPulse|The solid line shows instantaneous switching between 0 and 2.4 kW. The dashed line is the average over a full 10 s window.
! heater-duty
Over 30 minutes at the same duty, the heater consumes 0.420 kWh. If the process warms up at full power first, calculate that interval separately and add the energies. The example window illustrates the arithmetic. Select a permissible switching period from the equipment specifications. [2]
# check|Why does the command reach 100% without reaching temperature?
Compare the requested output, recorded power and an independent temperature reading over the same interval. If delivered power meets the rating, recheck the {immersion-heater-sizing|load and losses}. If readings disagree, check the input type and sensor location before {pid-autotune|autotuning}. A qualified person should assess load faults and independent overtemperature protection. [4]
# faq|Common questions
? Can I multiply rated watts by any PID display percentage?
Only when the percentage represents actual full-on time and on-state power is known. For phase-angle or analog commands, use the power device’s transfer function or measured real power.
? Will shortening the cycle reduce energy consumption?
In the ideal model, equal average duty over complete cycles gives equal energy. Switching life and the temperature swing may change. See {pid-vs-on-off|time-proportional control}.
? What if the feed voltage is lower than rated?
With fixed resistance, a 240 V, 2,400 W element at 208 V produces about 1,803 W while on. Enter that value with 208 V. Confirm the actual {heating-element-resistance|operating resistance} first. [3]`,
`# outputs|加热系统需要哪一种输出？
同一家族的温控器往往有多种输出版本。例如 OMRON 的 E5EC 系列有继电器、固态继电器驱动和线性电流输出选项。应查完整订货代码，面板外观相同的型号也可能采用不同的电气接口。[1]
|控制器输出|下一级要核对什么
|继电器触点|负载类型、触点额定值、切换频率与电气寿命
|固态继电器（SSR）驱动脉冲|SSR 输入端所需电压与电流
|线性电流信号|配套功率控制器的输入量程与阻抗
所引 E5EC 的 SSR 驱动标称为直流 12 V，最大负载电流为 40 mA，带两路控制输出的型号降至 21 mA。这些数值描述信号端，加热电流由独立功率级承载。[1]
# power|输出 35% 时会用多少电？
假定单支纯电阻负载在 240 V 全接通时消耗 2,400 W。时间比例输出为 35%，周期为 10 秒，每周期接通 3.5 秒，断开 6.5 秒。接通电流为 2,400 / 240 = 10 A。每周期输入 8.4 kJ。[2][3]
@ heaterPulse|实线表示功率在 0 与 2.4 kW 之间切换，虚线表示完整 10 秒周期内的平均功率。
! heater-duty
保持同样占空比运行 30 分钟，耗电量为 0.420 kWh。若开始时先全功率升温，应分段计算后累加电量。示例周期只用于演算，实际允许的开关周期应按设备规格确定。[2]
# check|输出已经到 100%，温度为何还没达到设定值？
对比同一时段的输出指令、功率记录与独立测温读数。若实供功率达到额定值，应复核{immersion-heater-sizing|负荷与散热}。若温度读数有差异，在{pid-autotune|自整定}前先看输入类型与测点位置。负载故障和独立超温保护应由合格人员评估。[4]
# faq|常见问题
? PID 面板的百分比都能直接乘额定功率吗？
只有百分比代表实际全接通时间比例，且接通功率已知时才适用。移相或模拟量指令应查功率器件的转换关系，或采用实测有功功率。
? 缩短周期会省电吗？
理想情况下，相同时长内若包含完整周期且平均占空比相同，用电量就相同。开关寿命和温度波动可能变化，参阅{pid-vs-on-off|时间比例控制}。
? 实际供电电压偏低怎么办？
按电阻恒定估算，额定 240 V、2,400 W 的元件在 208 V 下接通时约为 1,803 W。计算器应同时填入该功率和 208 V，并先确认实际{heating-element-resistance|工作电阻}。[3]`]
},
{
 slug:'nichrome-heating-element',subject:1,kind:1,published:'2026-12-17',visual:'niCrPower',
 refs:['N80','N60','E','H'],tool:'calculators#nichrome-power',
 tags:'nichrome heating element heater coil NiCr 80 60 resistance at temperature power hot cold current temperature factor alloy replacement 电热丝 镍铬加热元件 热态功率 热电阻 冷态电阻',
 title:['Nichrome heating elements: hot resistance, current and power','镍铬加热元件的热态电阻、电流与功率'],
 intro:['Two nichrome elements that each measure 10 Ω at 20 °C can deliver different watts at the same voltage when hot. Compare their alloy-specific resistivity factors at the wire temperature, then check whether the heater is voltage-driven or current-regulated.','两支镍铬元件在 20 °C 下都测得 10 Ω，升温后即使电压相同，功率也可能不同。先按丝温查各牌号的电阻率系数，再确认电源采用恒压还是恒流控制。'],
 body:[`# factor|Which temperature belongs in the calculation?
Use the wire temperature. A sensor on the sheath of a {tubular-heater|tubular heater} reads a different location, separated from the coil by insulation. The process temperature alone cannot establish the wire temperature. [4]
Kanthal publishes resistivity factors Ct relative to 20 °C. The two wire grades below show why a single constant slope can mislead. For Nikrothal 80 the factor falls slightly between 500 and 600 °C. [1][2]
|Wire temperature|Nikrothal 80 Ct|Nikrothal 60 Ct
|20 °C|1.00|1.00
|400 °C|1.04|1.06
|500 °C|1.05|1.08
|600 °C|1.04|1.09
|800 °C|1.04|1.10
|1,000 °C|1.05|1.11
# watts|How many watts reach the element at 24 V?
Assume each element has a measured cold resistance of 10 Ω. Ignore thermal expansion and lead resistance. At 800 °C the estimated resistances are 10.40 Ω and 11.00 Ω. Dividing 24² by each resistance gives 55.38 W and 52.36 W. [1][2][3]
@ niCrPower|Both samples start at 57.60 W. At a specified wire temperature of 800 °C the power difference is about 3.02 W. The chart assumes constant voltage.
! nichrome-power
These values describe the electrical input at a chosen temperature. Predicting the temperature the element will actually reach requires a heat balance including supports, airflow and radiation.
# supply|What changes with constant current?
At a regulated 2 A, power follows I²R. For the same two hot resistances the inputs become 41.6 W and 44.0 W. The higher-resistance sample now receives more power. Confirm the supply mode before interpreting a replacement test.
# faq|Common questions
? Are two elements with the same cold resistance interchangeable?
Also compare dimensions, exposed area, mounting, insulation, allowable wire temperature and lead construction. See the {nichrome-wire|alloy comparison}.
? Can I use a room-temperature resistance chart directly?
Use the {nichrome-wire-resistance|wire chart} to estimate the cold value. Apply the appropriate factor once. Applying it again to an already hot resistance overstates the result.
? Why are the temperature choices discrete?
The calculator uses common published data points up to 1,100 °C. Each application has separate operating limits. Use supplier data for other alloys and temperatures. [1][2]`,
`# factor|计算时应该用哪里的温度？
应取电阻丝温度。{tubular-heater|管状加热器}护套上的探头与线圈之间隔着绝缘层，测量位置不同。仅凭工艺温度无法确定丝温。[4]
Kanthal 给出的电阻率系数 Ct 以 20 °C 为基准。下表说明直接套用固定斜率的风险。Nikrothal 80 的系数从 500 到 600 °C 反而略有下降。[1][2]
|丝温|Nikrothal 80 系数|Nikrothal 60 系数
|20 °C|1.00|1.00
|400 °C|1.04|1.06
|500 °C|1.05|1.08
|600 °C|1.04|1.09
|800 °C|1.04|1.10
|1,000 °C|1.05|1.11
# watts|在 24 V 下，元件获得多少电功率？
假设两支元件的冷态实测值均为 10 Ω，忽略热膨胀和引线电阻。丝温为 800 °C 时，两者估算阻值为 10.40 Ω 和 11.00 Ω。分别用 24² 除以阻值，得到 55.38 W 与 52.36 W。[1][2][3]
@ niCrPower|两支样品冷态输入均为 57.60 W。假设丝温均为 800 °C，功率相差约 3.02 W。图中假定恒压供电。
! nichrome-power
这里计算给定温度下的电输入。要预测元件最终能升到多少度，还需计入支撑件传热、气流和辐射，建立热平衡。
# supply|换成恒流电源会怎样？
电流稳定在 2 A 时，功率按 I²R 计算。代入同样两组热态电阻，分别得到 41.6 W 与 44.0 W。此时电阻较大的样品获得更多功率。解读替换试验前要先确认供电方式。
# faq|常见问题
? 两支冷态电阻相同的元件可以互换吗？
还需比较尺寸、散热面积、安装、绝缘、允许丝温和引线结构，参阅{nichrome-wire|合金牌号对比}。
? 可以直接使用室温阻值表吗？
先用{nichrome-wire-resistance|电阻丝阻值表}估算冷态值，再应用一次对应系数。对已知热态电阻重复修正会高估结果。
? 为什么丝温只能选固定档位？
计算器采用两个牌号共有、最高到 1,100 °C 的公开数据点。实际工况有各自的使用限值。其他牌号及温度应查供应商资料。[1][2]`]
},
{
 slug:'ceramic-heating-element',subject:1,kind:0,published:'2026-12-17',visual:'ceramicPanel',
 refs:['FTE','CXF','PT','CFH','LD'],tool:'calculators#ir-array',
 tags:'ceramic heating element heater ceramic infrared emitter trough heater element PTC ceramic resistance wire power density array 陶瓷加热元件 发热体 红外辐射 陶瓷纤维 自限温 阵列',
 title:['Ceramic heating elements: identify the heat source and compare ratings','陶瓷加热元件如何辨别发热结构与额定参数？'],
 intro:['A ceramic infrared emitter can contain a metal resistance coil. A PTC element changes resistance sharply as its temperature rises through a characteristic range. To choose a replacement, find the current-carrying material and the surface that transfers heat to the load.','陶瓷红外元件内部可能埋有金属电阻丝。PTC 元件在特定温区内升温时，电阻会显著增加。选替代件时，先找出载流发热的材料，再确认哪个表面把热量传给工件。'],
 body:[`# construction|What role does the ceramic play?
|Design|Role of the material|First specification to request
|Cast infrared emitter|A ceramic body surrounds a resistance coil and radiates toward the work [1][2]|Rated voltage, wattage and emitter geometry
|PTC resistor|Resistance rises steeply over a specified region of the R–T curve [3]|Resistance curve and power under the actual cooling conditions
|Ceramic fiber panel|High-temperature insulation supports the heating assembly [4]|Chamber duty, panel geometry and allowed operating temperature
|{ceramic-cartridge-heater|Cartridge with ceramic inserts}|Ceramic passages insulate the coil inside a metal sheath [5]|Bore fit and heated length
For a PTC device at fixed voltage, a rise in resistance reduces electrical power. The balance also depends on heat removal. Do not interpret a resistance transition as a guaranteed product temperature or an independent high limit. [3]
# table|Read the emitter temperature column carefully
The Ceramicx FTE sheet lists a glazed 245 × 60 × 35 mm trough with an embedded coil. The manufacturer identifies the wire as iron-chromium-aluminium. These are three ratings for that particular family. [1][2]
|Rated input|Mean emitter surface|Catalog power density
|400 W|480 °C|24.6 kW/m²
|500 W|515 °C|30.7 kW/m²
|650 W|596 °C|40.0 kW/m²
The 596 °C figure is a mean surface temperature of the emitter. The workpiece can be much cooler. Ask where the process sensor is located and how temperature varies across a representative part.
# array|How much power fits in a panel footprint?
Consider four 650 W emitters allocated a rectangular area of 520 × 140 mm, including margins. Total input is 2.6 kW. The footprint is 0.0728 m², so the installed density is 35.71 kW/m². This calculation uses the whole panel area. The catalog row describes the individual emitter.
@ ceramicPanel|Four equal emitters in one panel. The blue outline includes the gaps and margins used in the area calculation. This is a layout example, not a mounting drawing.
! ir-array
Check the manufacturer’s spacing and mounting instructions for the actual assembly. Compare a {quartz-heating-element|quartz cassette} at the same panel footprint and line speed, then measure the loaded temperature profile. [1]
# faq|Common questions
? Does a ceramic heater always self-regulate?
The embedded metal coil in the cited trough is a conventional resistive load. Confirm the controller and protection requirements for that assembly. [1][2]
? Can I use only the visible tile area?
State the area with the result. Dividing by tile area omits gaps and margins, which changes the density and makes panel comparisons difficult.
? What should I record for a replacement?
Record the part code, voltage, watts, mounting slot, reflector, lead exit and any sensor option. Check both the emitter and the workpiece limits.`,
`# construction|陶瓷在结构中起什么作用？
|结构|材料的作用|先索取的参数
|浇铸式红外元件|陶瓷体包覆电阻丝，向工件辐射热量 [1][2]|额定电压、功率与辐射面尺寸
|PTC 电阻体|在指定区间内，电阻随温度快速上升 [3]|阻温曲线与实际散热条件下的功率
|陶瓷纤维板|高温隔热材料承载加热组件 [4]|炉腔工况、板形与允许工作温度
|{ceramic-cartridge-heater|内置陶瓷件的单头加热管}|金属护套内的陶瓷孔道为电阻丝绝缘 [5]|孔径配合与发热长度
恒压供电的 PTC 元件在阻值上升时电功率会下降，平衡温度还受散热影响。不能把电阻转变温度当作工件保证温度或独立超温保护值。[3]
# table|目录温度指哪里？
Ceramicx 的 FTE 规格书列出一款 245 × 60 × 35 mm 的上釉槽形元件，内部埋有电阻丝。厂家注明电阻丝材料为铁铬铝。下表选取同一系列的三个功率档。[1][2]
|额定输入|元件表面平均温度|目录功率密度
|400 W|480 °C|24.6 kW/m²
|500 W|515 °C|30.7 kW/m²
|650 W|596 °C|40.0 kW/m²
表中的 596 °C 指元件表面平均温度。工件可能低得多。要确认工艺测点的位置，再检查典型工件各部位的温差。
# array|整块面板的装机功率密度是多少？
假设四支 650 W 元件占用 520 × 140 mm 的矩形区域，包含边距。总功率为 2.6 kW，占地面积为 0.0728 m²，装机功率密度为 35.71 kW/m²。这里的分母是整块面板面积，目录则给出单个元件的参数。
@ ceramicPanel|面板内布置四支元件。蓝色外框包含计算所用的间隙和边距。示例仅用于说明面积口径，生产安装应以图纸为准。
! ir-array
实际装配要查厂家的间距和安装要求。与{quartz-heating-element|石英盒式元件}比较时，可先固定面板占地和线速，再测带载温度分布。[1]
# faq|常见问题
? 陶瓷加热器都能自调节吗？
所引槽形陶瓷件内的金属丝属于常规电阻负载。应核对该组件的控制与保护要求。[1][2]
? 能只用可见陶瓷面面积计算吗？
要在结果旁注明面积口径。仅用陶瓷面会忽略间隙与边距，得到的密度不同，难以直接比较整块面板。
? 采购替代件要记录哪些信息？
记录料号、电压、功率、安装槽、反射罩、出线方向和传感器选件。分别核对元件与工件的温度限值。`]
},
{
 slug:'quartz-heating-element',subject:1,kind:0,published:'2026-12-17',visual:'quartzCompare',
 refs:['FQE','FTE','QTE','QSL','QU'],tool:'calculators#ir-array',
 tags:'quartz heating element infrared heater tube quartz lamp replacement element quartz vs ceramic emitter response wavelength cassette reflector 石英加热元件 石英管 红外灯 波长 陶瓷 替换',
 title:['Quartz heating elements: tube, lamp or cassette?','石英加热元件选管式、灯式还是盒式？'],
 intro:['A quartz tube can enclose a resistance coil, form a sealed lamp or sit in a multi-tube cassette. Identify the assembly from its drawing and nameplate. Match the heating pattern, mounting and temperature limits as well as the electrical rating.','石英管可包围电阻线圈，也可制成密封灯管，或组合在多管式加热盒内。先看图纸与铭牌辨认总成，再逐项比较加热分布、安装方式、温度限值和电气额定值。'],
 body:[`# identify|What is inside the assembly?
|Assembly|Identifying feature|Check on the drawing
|Tubular element|Coiled resistance wire inside fused quartz [3]|Heated length, end caps and supports
|Sealed infrared lamp|Single or twin tube with a filament and optional reflective layer [4]|Filament length, end fitting and direction of reflection
|Quartz cassette|Several tubes mounted in a common housing [1]|Body envelope, fasteners and allowed orientation
A {ptfe-immersion-heater|quartz tank heater with a guard} belongs to a separate liquid-service family. A glass envelope alone cannot qualify a radiant heater for immersion. [5]
# comparison|Are 650 W quartz and ceramic elements interchangeable?
These values come from the Ceramicx FQE and FTE technical sheets marked 26W30. Both specify 230 V as standard. The 650 W SKUs have the same electrical rating and different mounting arrangements. Check the current drawing for the exact ordering code. [1][2]
|Property|FQE quartz|FTE ceramic
|Overall dimensions, mm|247 × 62.5 × 22.5|245 × 60 × 35
|Mounting detail|Two M5 × 30 mm fixings|42 × 15 mm slot
|Useful wavelength range|1.5 to 8 µm|2 to 10 µm
|Mean surface at 650 W|664 °C|596 °C
@ quartzCompare|The published ranges overlap from 2 to 8 µm. Bar length describes a wavelength interval only. It carries no information about the intensity at a particular wavelength. [1][2]
The FQE sheet also limits the aluminium-clad steel body to 500 °C and requires horizontal quartz tubes. Its mean emitter surface value belongs to a different location. Confirm the temperature measurement point during the design review. [1]
# trial|How should I compare two panels?
For four 650 W emitters on the same 520 × 140 mm footprint, both layouts have 35.71 kW/m² installed. The {ceramic-heating-element|ceramic panel example} shows the area convention. For a conveyor, compare {infrared-heating-element|incident energy along each track} and measure product heating separately.
! ir-array
Use the same material, thickness, initial temperature, reflector geometry and exposure time. Record the center and edge temperatures at exit. On an intermittent line, compare the first part after a pause with parts produced during steady running. The FQE sheet highlights fast heater response for long off cycles. [1]
# faq|Common questions
? Will the hotter emitter always heat my product faster?
The product absorbs different wavelengths differently. Compare the time to the required product temperature under matched conditions.
? Can I compare only the cold resistance?
A resistance check cannot confirm mounting geometry, reflector direction or spectral output. For a sealed lamp, obtain the manufacturer’s electrical data. [4]
? Which length should I send to the supplier?
Send a drawing showing the overall length, mounting points and active span separately. Include end fittings, rated voltage and watts. [3][4]`,
`# identify|总成内部是什么结构？
|结构|识别特征|图纸核对项
|管式元件|熔融石英管内装螺旋电阻丝 [3]|发热长度、端帽和支撑位置
|密封红外灯|单管或双管内有灯丝，可带反射层 [4]|灯丝长度、端部接头和反射方向
|盒式石英元件|多根管安装在同一壳体中 [1]|外形包络、紧固件和允许朝向
{ptfe-immersion-heater|带防护罩的石英槽液加热器}属于另外的液用系列。不能仅凭玻璃外管就认定辐射加热器可浸入液体。[5]
# comparison|同为 650 W 的石英和陶瓷元件可以互换吗？
下表采用 Ceramicx 标有 26W30 的 FQE 与 FTE 规格书。两者的标准电压均为 230 V。650 W 版本电气额定值相同，安装结构却不同。仍应按具体订货代码查现行图纸。[1][2]
|参数|FQE 石英|FTE 陶瓷
|外形尺寸，mm|247 × 62.5 × 22.5|245 × 60 × 35
|安装细节|两个 M5 × 30 mm 紧固件|42 × 15 mm 安装槽
|有效波长范围|1.5 至 8 µm|2 至 10 µm
|650 W 表面平均温度|664 °C|596 °C
@ quartzCompare|厂家列出的波段在 2 至 8 µm 之间重合。条形长度仅表示波长区间，不能据此判断某个波长的辐射强度。[1][2]
FQE 规格书还要求覆铝钢壳体不超过 500 °C，石英管须保持水平。元件表面平均温度与壳体限温对应不同位置，设计复核时应确认测点。[1]
# trial|两组面板应该如何比较？
同样四支 650 W 元件，占地均为 520 × 140 mm，两组装机功率密度都是 35.71 kW/m²。面积定义见{ceramic-heating-element|陶瓷面板算例}。输送带可对比{infrared-heating-element|不同轨迹的入射能量}，再另测工件升温。
! ir-array
保持工件材料、厚度、初温、反射罩几何形状和照射时间相同，记录出口工件中心及边缘温度。间歇生产线还要比较停线恢复后的首件和连续运行时的工件。FQE 规格书特别说明了较长停热周期下的响应特点。[1]
# faq|常见问题
? 表面温度更高的元件一定加热更快吗？
工件对不同波长的吸收能力不同。可在相同试验条件下比较工件达到目标温度所需的时间。
? 只比较冷态电阻够吗？
测电阻无法确认安装结构、反射方向或辐射光谱。密封灯管要向厂家索取电气资料。[4]
? 给供应商报哪个长度？
图纸上分别标注总长、安装点位置与有效发热跨度，并注明端部接头、额定电压和功率。[3][4]`]
}
]
