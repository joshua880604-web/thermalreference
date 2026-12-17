import {tcTypes} from './assets/math.mjs'
import {alloys,niCrFactors,niCrTemps,growthData,growthEnds} from './assets/heaters.mjs'
import {calculate} from './assets/engineering.mjs'
export function toolbox(t,url){
 const type=['type',t('Thermocouple type','分度号'),'K',tcTypes]
 const power=['w',t('Element power','单支功率'),1000,'W']
 const diameter=['d',t('Sheath diameter','护套外径'),10,'mm']
 const reference=['ref',t('Reference junction','参考端温度'),25,'°C']
 const sensor=['sensor',t('Sensor','传感器'),'Pt100',['Pt100','Pt1000']]
 const actual=['temp',t('Temperature','温度'),0,'°C']
 const tools={
  'ramp-soak':[t('Ramp and soak time calculator','升降温与保温时间计算器'),'pid-oven-temperature-controller',
   t('One linear ramp and one hold. Use the same unit for both temperatures and the rate per hour. Switching units reinterprets the numbers. Actual heating or cooling can take longer.','计算一段线性变温及其后的保温时间。起点、终点和每小时速率共用同一温标，切换单位保留原数值。实际升降温可能更久。'),
   [['unit',t('Temperature unit','温度单位'),'°C',['°C','°F']],['rate',t('Rate per hour','每小时变温幅度'),120,''],['start',t('Start temperature','起始温度'),20,''],['target',t('Target temperature','目标温度'),180,''],['dwell',t('Hold time','保温时长'),30,'min']]],
  'mold-heat':[t('Mold heat transfer calculator','模温机回路换热量计算器'),'mold-temperature-controller',
   t('Use steady flow and paired readings across one mold circuit. Positive power means the fluid absorbs heat. Defaults approximate water. Use properties at mean fluid temperature for a single liquid phase.','输入同一模具回路的稳定流量和同一时刻的供回液温度。正值表示流体吸热，默认物性为水的近似值。限单相液体，按平均液温填写物性。'),
   [['flow',t('Volume flow','体积流量'),12,'L/min'],['supply',t('Supply to mold','进模温度'),40,'°C'],['back',t('Return from mold','出模温度'),43,'°C'],['rho',t('Density','密度'),1,'kg/L'],['cp',t('Specific heat','比热容'),4.18,'kJ/(kg·K)']]],
  'temperature-loop':[t('4–20 mA temperature calculator','4–20 mA 温度换算器'),'pt100-output-signal',
   t('Enter the temperatures assigned to 4 and 20 mA. Select mA or °C for conversion. Assumes a temperature-linear Pt100 transmitter over its configured span.','填入 4 和 20 mA 各自对应的温度，选择 mA 或 °C 输入。适用于按温度线性输出的 Pt100 变送器量程内换算。'),
   [['low',t('At 4 mA','4 mA 对应温度'),-50,'°C'],['high',t('At 20 mA','20 mA 对应温度'),150,'°C'],['scale',t('Input unit','输入单位'),'mA',['mA','°C']],['x',t('Input value','输入值'),12,'']]],
  'rtd-ratio':[t('RTD voltage ratio calculator','RTD 电压比换算器'),'rtd-sensor-circuit',
   t('Enter positive differential voltages in mV before gain. Both resistors must carry the same current. Uses the nominal IEC 60751 curve.','输入增益放大前的正差分电压，单位为 mV。两只电阻须流过相同电流，换算采用 IEC 60751 标称曲线。'),
   [sensor,['rt',t('RTD voltage','RTD 压降'),69.25275,'mV'],['refV',t('Reference voltage','参考压降'),1250,'mV'],['refR',t('Reference resistor','参考电阻'),2500,'Ω']]],
  'thermistor-response':[t('Thermistor response time calculator','热敏电阻响应时间计算器'),'fast-response-thermistor',
   t('Use the time constant for the installed sensor. The first-order model assumes an instant temperature step and no separate time delay.','请输入安装后的时间常数。一阶模型假设环境温度瞬间改变，且没有额外延迟。'),
   [['tau',t('Time constant τ','时间常数 τ'),2,'s'],['fraction',t('Step reached','完成比例'),90,'%'],['initial',t('Initial temperature','初始温度'),20,'°C'],['final',t('Final temperature','最终温度'),60,'°C']]],
  'wire-resistance':[t('Resistance wire calculator','电阻丝阻值计算器'),'nichrome-wire-resistance',
   t('Round, bare wire at 20 °C. Enter the full wire length, including all turns. The diameter is that of the metal strand.','按 20 °C 裸圆丝估算。输入包含所有绕圈的展开丝长，直径取单根金属丝的直径。'),
   [['grade',t('Alloy','合金牌号'),'Nikrothal 80',Object.keys(alloys)],['diameter',t('Wire diameter','丝径'),0.5,'mm'],['length',t('Wire length','展开丝长'),2,'m']]],
  'cold-range':[t('Cold resistance tolerance','冷态电阻公差范围'),'how-to-test-a-heating-element',
   t('Enter the cold specification at the test temperature. Use positive magnitudes for both deviations. These example limits are illustrative.','填写测试温度下的冷态标称值，上下偏差均输入幅度的正值。默认公差仅为算例。'),
   [['nominal',t('Nominal cold R','标称冷态阻值'),20,'Ω'],['minus',t('Below nominal','下偏差幅度'),5,'%'],['plus',t('Above nominal','上偏差幅度'),10,'%']]],
  'dc-drop':[t('DC cartridge heater power','直流单头加热管实际功率'),'dc-cartridge-heater',
   t('Constant resistance, steady DC supply at rated voltage. Add both leads and contacts to the loop resistance. Exclude the element itself.','假设电阻恒定，稳态直流电源电压等于额定电压。附加电阻包括往返导线及接点，不含加热元件。'),
   [['voltage',t('Rated voltage','额定电压'),24,'V'],['rated',t('Rated power','额定功率'),120,'W'],['loop',t('Extra loop resistance','回路附加电阻'),0.2,'Ω']]],
  'air-duty':[t('Air heater power from SCFM','标准风量与加热功率'),'finned-tubular-heater',
   t('Tempco THF approximation for ambient air near 70 °F and 14.7 psia. Use the temperature rise in °F. No allowance for losses.','采用 Tempco THF 对约 70 °F、绝压 14.7 psi 环境空气的近似式。输入华氏温差，不含散热余量。'),
   [['flow',t('Standard airflow','标准风量'),500,'SCFM'],['rise',t('Air temperature rise','空气温升'),40,'°F']]],
  'active-area':[t('Heated area from watt density','由功率密度反算发热面积'),'low-watt-density-heating-element',
   t('Use a target from the application review. This converts surface units and sizes the active area only.','按工况评审确定的目标值输入。只换算表面负荷单位并反算发热面积。'),
   [['watts',t('Total power','总功率'),3000,'W'],['units',t('Load unit','面负荷单位'),'W/in²',['W/in²','W/cm²']],['load',t('Target watt density','目标功率密度'),30,'']]],
  'ntc-beta':[t('NTC resistance and temperature','NTC 电阻与温度换算'),'10k-thermistor-chart',
   t('Constant B estimate for a sensor specified at 25 °C. The tool spans −55 to 150 °C. Check the narrower limits of your part and its B interval.','按 25 °C 标称阻值和固定 B 值估算。工具范围 −55 至 150 °C，实际使用请核对器件温限和 B 值适用区间。'),
   [['scale',t('Input unit','输入单位'),'°C',['°C','°F','Ω']],['x',t('Input value','输入值'),50,''],['r25',t('Resistance at 25 °C','25 °C 标称电阻'),10000,'Ω'],['beta',t('B constant','B 值'),3950,'K']]],
  'ntc-divider':[t('NTC voltage divider','NTC 分压计算'),'thermistor-voltage-divider',
   t('Fixed resistor to supply, thermistor to ground. Assumes an unloaded output and known NTC resistance.','上臂为固定电阻，热敏电阻接地。按输出空载和已知热敏电阻值计算。'),
   [['supply',t('Supply','电源电压'),3.3,'V'],['fixed',t('Fixed resistor','固定电阻'),10000,'Ω'],['ntc',t('Thermistor','热敏电阻'),10000,'Ω']]],
  'well-fit':[t('Thermowell diametral clearance','保护套管直径间隙'),'thermowell-dimensions',
   t('Enter both diameters in the same unit. For a minimum gap use minimum bore and maximum probe diameter. This checks geometry only.','两个直径使用相同单位。求最小间隙时输入最小孔径与最大探头外径。仅作几何核对。'),
   [['unit',t('Length unit','长度单位'),'mm',['mm','in']],['bore',t('Bore diameter','内孔直径'),6.604,''],['probe',t('Probe diameter','探头外径'),6.35,'']]],
  'output-cycle':[t('Time-proportional output','时间比例输出计算'),'pid-vs-on-off',
   t('An ideal switching window with constant output demand. Actual timing depends on output hardware, resolution and minimum pulse settings.','按一个输出需求恒定的理想开关周期计算。实际时序受输出硬件、分辨率及最小脉宽设置影响。'),
   [['cycle',t('Control period','控制周期'),10,'s'],['percent',t('Demand','输出需求'),35,'%']]],
  'rtd-converter':[t('Pt100 & Pt1000 converter','Pt100 与 Pt1000 双向换算'),'pt100-resistance-chart',
    t('Select °C or °F for resistance, or Ω for temperature. IEC 60751 nominal curve, −200 to 850 °C. Exclude lead resistance.','选择 °C 或 °F 查电阻，选择 Ω 反查温度。采用 IEC 60751 标称曲线，范围 −200 至 850 °C。输入电阻时请扣除引线电阻。'),
    [sensor,['scale',t('Input unit','输入单位'),'°C',['°C','°F','Ω']],['x',t('Input value','输入数值'),100,'']]],
  'lead-error':[t('2-wire RTD lead error','二线制 RTD 引线误差'),'rtd-wiring',
    t('Enter each lead separately at its operating temperature. Assumes no compensation and a nominal sensor.','分别输入两根引线在工作温度下的电阻。按标称元件且无引线补偿计算。'),
    [sensor,actual,['lead1',t('First lead','第一根引线'),0.5,'Ω'],['lead2',t('Second lead','第二根引线'),0.5,'Ω']]],
  'rtd-heating':[t('RTD self-heating estimate','RTD 自热温升估算'),'rtd-self-heating',
    t('Steady current, first-order estimate. Replace the example dissipation constant with the value for your probe and medium.','按恒定电流作一阶估算。请将示例耗散系数换成对应探头和介质的数值。'),
    [sensor,actual,['current',t('Excitation','激励电流'),0.5,'mA'],['dissipation',t('Dissipation','耗散系数'),2.5,'mW/°C']]],
  'tc-mismatch':[t('Thermocouple type mismatch calculator','热电偶分度号错选计算器'),'thermocouple-failure-symptoms',
   t('Predict the indicated temperature with the wrong input type. Assumes correct polarity, isothermal terminals and cold junction compensation using the selected input curve.','估算仪表选错分度号时的示值。假定极性正确、端子等温，仪表按所选分度号进行冷端补偿。'),
   [['type',t('Probe type','实际探头'),'K',tcTypes],['input',t('Instrument setting','仪表分度号'),'J',['J',...tcTypes.filter(k=>k!=='J')]],['tip',t('Actual tip temperature','实际测量端温度'),100,'°C'],reference]],
  'tc-sensitivity':[t('Thermocouple sensitivity calculator','热电偶灵敏度计算器'),'type-e-thermocouple',
   t('Average voltage change per degree between two temperatures at a fixed reference. For a local estimate use a narrow interval around the operating point.','固定参考端温度，计算两个温度之间每度的平均电压变化。估算工作点附近的灵敏度时可缩小区间。'),
   [type,['start',t('Start temperature','起始温度'),0,'°C'],['end',t('End temperature','终点温度'),100,'°C']]],
  'lookup':[t('Temperature to millivolts','温度换算为毫伏'),null,'',[type,['temp',t('Measuring junction','测量端温度'),100,'°C']]],
  'thermocouple-output':[t('Thermocouple voltage calculator','热电偶输出电压计算器'),'how-to-test-a-thermocouple',
   t('Predict the raw millivolts between two isothermal copper terminals. Use the actual terminal temperature.','预测两个等温铜端子之间的原始毫伏读数。请输入实际端子温度。'),
   [type,['tip',t('Measuring junction','测量端温度'),100,'°C'],reference]],
  'temperature-error':[t('Temperature error calculator','温度示值误差计算器'),'thermocouple-calibration',
   t('Enter a stabilized indication and the corrected reference at the same point. The result gives no pass or fail decision.','输入同一校准点的稳定示值和修正后的参考温度。结果不作合格判定。'),
   [['reading',t('Indication','被校表示值'),100.8,'°C'],['standard',t('Reference value','参考温度'),100.1,'°C']]],
  'cold-junction':[t('Cold junction calculator','冷端补偿计算器'),'cold-junction-compensation',
   t('Use raw voltage with both terminals at the same temperature. This tool adds the reference EMF and numerically inverts the NIST curve.','请输入两端子等温时测得的原始电压。工具加上参考端热电势，再反解 NIST 曲线。'),
   [type,['mv',t('Measured voltage','实测电压'),3.096,'mV'],reference]],
  'element-resistance':[t('Heating element resistance calculator','加热管电阻计算器'),'heating-element-resistance',
   t('One resistive element. Use rated watts and the voltage across that element. The voltage comparison assumes constant resistance.','仅适用于单支电阻式元件。输入该元件的额定功率和两端额定电压。电压对比假设电阻恒定。'),
   [['volts',t('Rated voltage','额定电压'),240,'V'],[power[0],t('Rated power','额定功率'),3000,'W'],['applied',t('Comparison voltage','对比电压'),208,'V']]],
  'cartridge-density':[t('Cartridge heater watt density calculator','单头加热棒表面功率密度计算器'),'cartridge-heater-watt-density',
   t('Use the cylindrical body only. Enter both unheated lengths from the drawing. Defaults illustrate one termination design.','只计圆柱形管身。按图纸输入两端不发热长度。默认值仅演示一种结构。'),
   [['w',power[1],200,'W'],['d',diameter[1],9.93,'mm'],['l',t('Body length','管身长度'),100,'mm'],['endA',t('Lead-end cold length','引线端冷段'),9.5,'mm'],['endB',t('Tip-end cold length','封口端冷段'),6.4,'mm']]],
  'heater-stages':[t('Three-phase heater line current calculator','三相分级加热器线电流计算器'),'industrial-immersion-heater',
   t('Each equal stage is a balanced three-phase resistive load at the stated line voltage. Use total full-on power at that voltage. Excludes phase-angle control. The result is line current with the selected stages fully on.','各级等功率，每级均为平衡三相纯电阻负载。输入该线电压下全部投入时的总功率。结果为指定级数全导通时的线电流。移相控制不适用。'),
   [['kw',t('Total heater power','总加热功率'),36,'kW'],['volts',t('Line-to-line voltage','线电压'),480,'V'],['stages',t('Total stages','总级数'),3,''],['on',t('Stages on','投入级数'),2,'']]],
  'coil-length':[t('Heating coil wire length calculator','螺旋电热丝展开长度计算器'),'heating-element-coil',
   t('Uniform circular helix of round wire. Enter the outside diameter of the winding and axial advance per full turn. Fractional turns are allowed. Exclude straight tails and transitions. This geometry estimate does not check turn clearance.','适用于圆丝等径等节距螺旋。输入绕组外径和每圈轴向前进量，圈数可以有小数。排除直尾和过渡段。本计算只估算长度，未校验匝间间隙。'),
   [['od',t('Coil outside diameter','线圈外径'),8.5,'mm'],['wire',t('Wire diameter','丝径'),0.5,'mm'],['pitch',t('Pitch','节距'),2,'mm'],['turns',t('Turns','圈数'),40,'']]],
  'scale-drop':[t('Temperature drop across scale on a heater','加热管垢层温差计算器'),'stainless-steel-heating-element',
   t('Estimate the steady radial temperature difference across a uniform deposit. Enter outward heat flux at the bare sheath area and an assumed or measured deposit conductivity. Excludes convection, contact resistance and boiling.','估算均匀垢层内稳态径向温差。热流密度按未结垢的护套面积计算，垢层导热系数用实测或假设值。未计对流、接触热阻和沸腾。'),
   [['dia',t('Bare sheath diameter','护套裸管外径'),10,'mm'],['thick',t('Radial scale thickness','垢层径向厚度'),0.5,'mm'],['k',t('Scale conductivity','垢层导热系数'),1,'W/(m·K)'],['flux',t('Sheath heat flux','护套热流密度'),4,'W/cm²']]],
  'flex-density':[t('Flexible heater watt density calculator','柔性加热片功率密度计算器'),'flexible-heating-elements',
   t('Start from the outer rectangle of one pad. Subtract the combined area of openings and inactive regions once. The result averages watts over the remaining footprint. Check the supplier’s area convention and local limits.','按单片外接矩形计算，开孔和不发热区的合计面积只扣一次。主结果为剩余区域的平均功率密度。另查厂家面积口径和局部限值。'),
   [['watts',t('Pad power','单片功率'),180,'W'],['width',t('Overall width','总宽'),200,'mm'],['height',t('Overall height','总高'),100,'mm'],['excluded',t('Excluded area','扣除面积'),20,'cm²']]],
  'kiln-power':[t('Kiln element power change calculator','电窑元件功率变化计算器'),'kiln-heating-element',
   t('Compare the same resistive branch at the same RMS voltage, temperature and circuit configuration. Cold resistance gives a cold estimate. Use existing service records. The result is power with the second resistance.','比较同一纯电阻支路，保持电压有效值、温度和接线方式相同。请使用维修记录。冷态电阻只能估算冷态功率，主结果按第二次电阻计算。'),
   [['volts',t('Branch voltage','支路电压'),240,'V'],['base',t('Baseline resistance','基准电阻'),24,'Ω'],['now',t('Second resistance','第二次电阻'),26.4,'Ω']]],
  'wire-growth':[t('Heater wire thermal expansion calculator','电热丝自由热膨胀计算器'),'high-temperature-heating-element',
   t('Estimate free elongation of a straight, uniformly heated wire starting at 20 °C. Uses mean coefficients from Kanthal for the selected interval. Excludes creep, restraint and coil geometry.','估算直丝从 20 °C 均匀受热后的自由伸长量，采用 Kanthal 对应温区的平均系数。未考虑蠕变、约束和绕线结构。'),
   [['grade',t('Wire grade','丝材牌号'),'Kanthal A-1',Object.keys(growthData)],['end',t('Final wire temperature','最终丝温'),'1000 °C',growthEnds.map(x=>x+' °C')],['length',t('Length at 20 °C','20 °C 原长'),500,'mm']]],
  'ir-exposure':[t('Infrared conveyor exposure calculator','输送带红外辐射曝量计算器'),'infrared-heating-element',
   t('At constant belt speed, use the mean incident irradiance along one track at workpiece height. The result is incident energy per area. Use measured irradiance, excluding electrical ratings and panel watt density.','带速恒定，输入工件高度处沿同一行进轨迹的平均入射辐照度。结果为单位面积接收的入射能量。请用实测辐照度，不能用额定电功率或面板装机功率密度代替。'),
   [['zone',t('Heated length','加热区长度'),1.2,'m'],['speed',t('Belt speed','带速'),3,'m/min'],['flux',t('Mean irradiance','平均辐照度'),8,'kW/m²']]],
  'inline-duty':[t('Inline liquid heater sizing calculator','管道液体加热器功率计算器'),'inline-immersion-heater',
   t('Steady single-pass heating of a liquid without phase change. Use density at the flow meter and mean specific heat. The result includes the supplied steady heat loss. Confirm minimum flow and pressure limits separately.','单相液体稳态单程升温。密度取流量计处的值，比热容取温区平均值。结果已含输入的稳态热损失。需另行核对最低流量和压力限制。'),
   [['flow',t('Volume flow','体积流量'),6,'L/min'],['rise',t('Temperature rise','单程温升'),20,'K'],['rho',t('Density','密度'),1,'kg/L'],['cp',t('Specific heat','比热容'),4.18,'kJ/(kg·K)'],['loss',t('Heat loss','热损失'),0.24,'kW']]],
  'heater-duty':[t('Heater duty cycle and average power','加热器占空比与平均功率计算器'),'pid-controller-for-heating-element',
   t('The result is average electrical power for one resistive branch switched fully on or off. Use the actual on-state power and RMS voltage. Enter duty averaged over the stated time. Excludes phase-angle control.','计算单支纯电阻负载全通全断时的平均电功率。输入接通时的实际功率、电压有效值和给定时段的平均占空比。移相控制不适用。'),
   [['watts',t('On-state power','接通功率'),2400,'W'],['volts',t('On-state voltage','接通电压'),240,'V'],['duty',t('Duty cycle','占空比'),35,'%'],['minutes',t('Elapsed time','持续时间'),30,'min']]],
  'nichrome-power':[t('Nichrome hot resistance and power calculator','镍铬丝热态电阻与功率计算器'),'nichrome-heating-element',
   t('Estimate power at a specified wire temperature and constant RMS voltage. Use the resistance at 20 °C. Assumes fixed geometry and uniform wire temperature. The listed temperatures are data points, not operating recommendations.','按指定丝温和恒定电压有效值估算功率。输入 20 °C 阻值，假定几何尺寸不变且丝温均匀。所列温度仅为材料数据点，允许工况需另行确认。'),
   [['grade',t('Wire grade','电阻丝牌号'),'Nikrothal 80',Object.keys(niCrFactors)],['wireTemp',t('Wire temperature','丝温'),'800 °C',niCrTemps.map(c=>c+' °C')],['r20',t('Resistance at 20 °C','20 °C 电阻'),10,'Ω'],['volts',t('Applied voltage','施加电压'),24,'V']]],
  'ir-array':[t('Infrared heater array power density','红外加热阵列装机功率密度计算器'),'ceramic-heating-element',
   t('Divide installed electrical power by the rectangular array footprint, including gaps. Use identical emitters. The result cannot predict incident or absorbed radiation at the workpiece.','用总装机电功率除以含间隙的矩形阵列占地面积，假定各元件相同。结果不能预测工件表面接收或吸收的辐射。'),
   [['count',t('Emitter count','元件数量'),4,''],['watts',t('Power per emitter','单件功率'),650,'W'],['width',t('Array width','阵列宽度'),520,'mm'],['height',t('Array height','阵列高度'),140,'mm']]],
  'temperature-band':[t('Temperature tolerance band calculator','温度允许偏差计算器'),'immersion-heater-with-temperature-control',
   t('The main result is the largest absolute deviation from the target. Enter the lowest and highest readings from one probe over the same observation period. The comparison excludes measurement uncertainty.','主结果为相对目标温度的最大绝对偏差。输入同一探头在观察时段内的最低与最高读数。比较结果未计入测量不确定度。'),
   [['target',t('Target','目标温度'),60,'°C'],['tol',t('Allowed deviation (±)','允许偏差（±）'),1,'°C'],['low',t('Lowest reading','最低读数'),59.4,'°C'],['high',t('Highest reading','最高读数'),61.3,'°C']]],
  'bath-level':[t('Bath liquid level and freeboard calculator','浴槽液位与剩余空高计算器'),'laboratory-immersion-heater',
   t('The result is the vertical gap from the loaded liquid surface to the rim. Use a rectangular, straight-sided bath with constant free surface area. Exclude fixed obstructions from that area. Ignore waves and expansion.','主结果为放入工件后液面到槽沿的垂直距离。适用于自由液面面积恒定的直壁矩形槽，须扣除固定遮挡面积。忽略波动与热膨胀。'),
   [['length',t('Effective length','有效长度'),300,'mm'],['width',t('Effective width','有效宽度'),200,'mm'],['free',t('Initial gap to rim','初始空高'),40,'mm'],['displaced',t('Displaced liquid','排液体积'),1.2,'L'],['reserve',t('Required freeboard','要求预留高度'),15,'mm']]],
  'cartridge-fit':[t('Cartridge heater bore fit calculator','单头加热棒孔径配合计算器'),'cartridge-heater-mounting',
   t('Use actual minimum and maximum diameters at the same temperature. A negative difference means interference. Check the maximum clearance against the supplier’s chart for your load and block temperature.','输入同一温度下孔径和棒径的实际尺寸上下限。负值表示过盈。按表面负荷和金属块温度，用供应商曲线核对最大间隙。'),
   [['bMin',t('Minimum bore','最小孔径'),10,'mm'],['bMax',t('Maximum bore','最大孔径'),10.02,'mm'],['hMin',t('Minimum sheath Ø','最小棒径'),9.88,'mm'],['hMax',t('Maximum sheath Ø','最大棒径'),9.98,'mm']]],
  'drum-time':[t('Drum heater warm-up time calculator','桶内液体升温时间计算器'),'drum-heater',
   t('Enter actual fill. Switching units reinterprets the number. Use average input and heat loss over the warm-up. Assumes a well-mixed liquid, constant properties, no phase change and negligible drum heat capacity.','输入实际装液量。切换单位时数字保持不变。输入升温期间平均功率与平均散热。假定液体混合均匀、物性恒定、无相变，忽略桶体吸热。'),
   [['unit',t('Fill unit','液量单位'),'US gal',['US gal','L']],['volume',t('Liquid fill','实际装液量'),40,''],['rho',t('Density','密度'),1,'kg/L'],['cp',t('Specific heat','比热容'),4.18,'kJ/(kg·K)'],['rise',t('Temperature rise','温升'),20,'°C'],['kw',t('Average input','平均输入功率'),2,'kW'],['loss',t('Average heat loss','平均散热'),0.25,'kW']]],
  'bundle-density':[t('Immersion heater bundle watt density calculator','浸入式管束表面功率密度计算器'),'flanged-immersion-heater',
   t('Use identical, equally powered round elements. Count each U once. Include both heated legs and any heated bend in the length per element. The result is a surface average, not a fluid limit.','各支圆管尺寸和功率相同。一个 U 算一支，单支发热长度包括两条发热直段和发热弯段。结果为表面平均值，介质允许值需另查。'),
   [['kw',t('Total bundle power','整束总功率'),12,'kW'],['count',t('Element count','发热元件数量'),6,''],diameter,['l',t('Heated length per element','单支发热长度'),1000,'mm']]],
  'u-bend':[t('U-shaped tubular heater length calculator','U 形加热管展开长度计算器'),'custom-heating-elements',
   t('One semicircle and two equal straight legs. Measure each straight from sheath end to tangent. Assume equal cold ends confined to the straights and a fully heated bend. This geometry does not qualify a bend for manufacture.','一个半圆弯和两条等长直段。每条直段从护套端面量到切点。假定两端冷段等长且只在直段内，整个弯段发热。几何结果不能证明弯曲工艺可行。'),
   [['leg',t('One straight leg','单条直段'),400,'mm'],['radius',t('Centerline radius','中心线半径'),30,'mm'],diameter,['cold',t('Cold length per end','每端冷段'),50,'mm']]],
  'watt-density':[t('Watt density calculator','表面功率密度计算器'),'tubular-heater-watt-density',
   t('Use the total active centerline length of one round tube. Exclude cold sections. Check the allowable load separately.','取一支圆管的有效发热中心线总长，扣除冷段。允许负荷需要另行确认。'),
   [power,diameter,['l',t('Heated length','发热长度'),500,'mm']]],
  'heat-up':[t('Immersion heater sizing calculator','浸入式加热器功率计算器'),'immersion-heater-sizing',
   t('The result is the larger of two separate loads. Include average losses during heat-up and enter the full holding demand separately. The vessel and liquid share the same temperature rise.','结果取升温与维持两个独立工况中的较大值。升温时计入平均散热，维持工况输入总需求。假设容器与液体温升相同。'),
   [['mass',t('Liquid mass','液体质量'),20,'kg'],['cp',t('Liquid specific heat','液体比热容'),4.18,'kJ/(kg·K)'],['rise',t('Temperature rise','温升'),40,'°C'],['min',t('Heat-up time','升温时间'),30,'min'],
   ['metal',t('Vessel mass','容器质量'),0,'kg'],['metalCp',t('Vessel specific heat','容器比热容'),0.5,'kJ/(kg·K)'],['loss',t('Heat-up losses','升温平均散热'),0,'kW'],['hold',t('Total holding load','维持总功率'),0,'kW']]]
 }
 const names={'reference-tables':t('Thermocouple reference tables','热电偶分度表')}
 const ids=Object.keys(tools).filter(id=>id!=='lookup')
 for(const id of ids)names['calculators#'+id]=tools[id][0]
 const field=([key,label,value,unit])=>`<label>${label}<span class="field">${Array.isArray(unit)?`<select data-field="${key}">${unit.map((s,i)=>`<option${i>0&&s===value?' selected':''}>${s}</option>`).join('')}</select>`:`<input type="number" data-field="${key}" step="any" required value="${value}"><span>${unit}</span>`}</span></label>`
 function articlePreset(id,article){
  let preset
  if(id==='cartridge-fit')preset=article==='metric-cartridge-heater'
   ?[t('Try the 8 mm example','代入 8 mm 算例'),{bMin:8,bMax:8.02,hMin:7.87,hMax:7.97}]
   :[t('Try the ⅛ inch example','代入 ⅛ 英寸算例'),{bMin:3.175,bMax:3.2,hMin:3.048,hMax:3.1496}]
  if(id==='drum-time'&&article==='ibc-tote-immersion-heater')
   preset=[t('Try the 800 L example','代入 800 L 算例'),{unit:'L',volume:800,rho:1,cp:4.18,rise:15,kw:1.5,loss:0.25}]
  if(!preset)return ''
  return `<div class="presets"><button type="button" hidden data-example='${JSON.stringify(preset[1])}'>${preset[0]}</button></div>`
 }
 function render(id,inline=false,article=''){
  const [name,slug,help,fields]=tools[id]
  const defaults=Object.fromEntries(fields.map(([k,,x])=>[k,x]))
  const {value,detail,error}=calculate(id,defaults,t)
  if(error)throw new Error(id+' '+error)
  const link=inline==='detail'||!slug?null:url('calculators/'+id)
  return `<section class="tool" id="${id}" aria-label="${name}"><div class="toolHead"><h2>${inline==='detail'?t('Inputs and result','输入与结果'):name}</h2><button type="button" class="resetTool" hidden>${t('Reset','重置')}</button></div>
  ${help?'<p>'+help+'</p>':''}<div class="fields">${fields.map(field).join('')}</div>
  <output aria-live="polite" aria-atomic="true"><strong>${value}</strong><span>${detail}</span></output>
  ${inline===true?articlePreset(id,article):''}
  <noscript>${t('Example values shown. Enable JavaScript to recalculate.','当前为默认算例，开启 JavaScript 可重新计算。')}</noscript>
  ${link?`<a class="textlink" href="${link}">${t('Compare examples and see the formula','比较算例与查看公式')}</a>`:''}
  ${!inline&&slug?`<a class="textlink" href="${url('articles/'+slug)}">${t('Read the guide','阅读指南')}</a>`:''}</section>`
 }
 return {names,ids,render,tools}
}
