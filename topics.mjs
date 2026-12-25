// The article subject index is also used by saved searches. Keep the order stable.
export function topicsFor(t){
 return [
  {
   slug:'thermocouples',name:t('Thermocouples','热电偶'),cover:'type-k-j-t-thermocouples',
   title:t('Thermocouple types, wiring and calibration','热电偶选型、接线与校准'),
   intro:t('Choose a sensor type, identify the signal at the terminals and check the temperature reported by the instrument.','从分度号和接线开始，区分端子毫伏信号与仪表显示的温度，再核对校准结果。'),
   example:t('Why does a Type K probe read 3.096 mV in a 100 °C bath?','K 型热电偶放入 100 °C 的恒温槽，为什么只有 3.096 mV？'),
   answer:t('At 25 °C the reference junction contributes about 1.000 mV. Subtract that value from the 4.096 mV table entry to predict the raw signal. Add it back only if the instrument has not compensated the reading.','参考端为 25 °C 时，对应热电势约为 1.000 mV。用分度表的 4.096 mV 减去此值，就得到端子电压。仅在仪表没有补偿时才加回参考端热电势。'),
   source:'cold-junction-compensation',tools:['thermocouple-output','cold-junction','tc-mismatch','tc-sensitivity','temperature-error'],
   groups:[
    [t('Choose the sensor','选择传感器'),'type-k-j-t-thermocouples type-k-thermocouple type-j-thermocouple type-t-thermocouple type-e-thermocouple type-n-thermocouple type-k-vs-type-n-thermocouple-drift type-r-vs-type-s-thermocouple thermocouple-vs-rtd thermopile-vs-thermocouple thermocouple-junction-types thermocouple-protection-tubes thermocouple-response-time'],
    [t('Follow the signal path','核对信号通路'),'chromel-alumel-thermocouple type-k-thermocouple-wiring thermocouple-wire-color-code type-k-thermocouple-wire thermocouple-extension-wire thermocouple-connectors thermocouple-transmitter max6675-vs-max31855-vs-max31856'],
    [t('Interpret a measurement','读数与校准'),'thermocouple-millivolts cold-junction-compensation how-to-test-a-thermocouple thermocouple-failure-symptoms thermocouple-noise thermocouple-accuracy thermocouple-measurement-errors thermocouple-calibration']]
  },{
   slug:'electric-heaters',name:t('Electric Heaters','电加热器'),cover:'immersion-heater-sizing',
   title:t('Electric heater sizing and selection','电加热器功率计算与选型'),
   intro:t('Estimate the energy required by the process, check the available voltage and compare the heat transfer area of different elements.','从工艺热量需求出发，核对供电电压，再比较不同元件的有效传热面积。'),
   example:t('Can two 3 kW heaters run at different sheath temperatures?','两支 3 kW 加热管的护套温度会不同吗？'),
   answer:t('Yes. A 50 in² active area carries 60 W/in². With 100 in² the load falls to 30 W/in². Compare circulation, deposits and fluid properties before choosing between the two.','会。有效面积为 50 in² 时面负荷为 60 W/in²，面积增至 100 in² 后降至 30 W/in²。选型时还要比较循环、沉积和流体性质。'),
   source:'low-watt-density-heating-element',tools:['heat-up','watt-density','bundle-density','u-bend','active-area','cartridge-density','cartridge-fit','drum-time','temperature-band','bath-level','dc-drop','wire-resistance','element-resistance','cold-range','air-duty','nichrome-power','ir-array','ir-exposure','kiln-power','wire-growth','inline-duty','heater-stages','coil-length','scale-drop','flex-density'],
   groups:[
    [t('Wire and electrical checks','电阻丝与电气核对'),'heating-element nichrome-wire nichrome-wire-resistance heating-element-coil kanthal-wire heating-element-resistance how-to-test-a-heating-element'],
    [t('Element materials and infrared emitters','元件材料与红外辐射器'),'nichrome-heating-element flexible-heating-elements ceramic-heating-element quartz-heating-element infrared-heating-element'],
    [t('Kilns and high temperatures','电窑与高温元件'),'kiln-heating-element high-temperature-heating-element'],
    [t('Tubes and forced air','管状元件与强制送风'),'tubular-heater custom-heating-elements tubular-heater-cold-ends tubular-heater-watt-density tubular-heater-watt-density-vs-service-life tubular-heater-sheath-failure finned-tubular-heater'],
    [t('Tanks and liquids','液槽与浸入加热'),'immersion-heater immersion-heater-sizing industrial-immersion-heater inline-immersion-heater screw-plug-immersion-heater flanged-immersion-heater over-the-side-immersion-heater ptfe-immersion-heater oil-immersion-heater heater-sheath-materials stainless-steel-heating-element low-watt-density-heating-element'],
    [t('Baths, containers and controls','浴槽、容器与温控'),'immersion-heater-with-temperature-control laboratory-immersion-heater drum-heater ibc-tote-immersion-heater'],
    [t('Cartridge heaters','单头加热管'),'cartridge-heater ceramic-cartridge-heater metric-cartridge-heater miniature-cartridge-heater immersion-cartridge-heater cartridge-heater-mounting cartridge-heater-watt-density dc-cartridge-heater cartridge-heater-with-controller']]
  },{
   slug:'platinum-rtds',name:t('Platinum RTDs','铂电阻'),cover:'rtd-wiring',
   title:t('Pt100 and Pt1000 resistance sensors','Pt100 与 Pt1000 铂电阻'),
   intro:t('Choose a probe, identify single or dual elements and convert resistance, voltage ratios or loop current into temperature.','选择探头，辨别单支与双支接线，将电阻、电压比或电流信号换算成温度。'),
   example:t('Why does a two-wire Pt100 read above zero in an ice bath?','两线制 Pt100 在冰水浴中为什么会显示正温？'),
   answer:t('A nominal 100 Ω element with 0.5 Ω in each lead presents 101 Ω to the meter. Without compensation the indicated temperature is about 2.56 °C. Check the leads before adjusting the instrument.','标称 100 Ω 的元件加上两根各 0.5 Ω 的引线，仪表看到的是 101 Ω。未补偿时显示约 2.56 °C。调整仪表前先核对引线。'),
   source:'rtd-wiring',tools:['rtd-converter','lead-error','rtd-heating','rtd-ratio','temperature-loop'],
   groups:[
    [t('Identify the element','识别元件'),'pt100-temperature-sensor pt100-vs-pt1000 pt100-resistance-chart'],
    [t('Choose the probe','选择探头'),'pt100-rtd-probe dual-pt100'],
    [t('Read the signal','读取与换算信号'),'rtd-sensor-circuit pt100-output-signal'],
    [t('Check the measurement','核对测量结果'),'rtd-wiring pt100-accuracy rtd-self-heating how-to-test-a-pt100']]
  },{
   slug:'thermistors',name:t('Thermistors','热敏电阻'),cover:'10k-thermistor-chart',
   title:t('NTC and PTC thermistors','NTC 与 PTC 热敏电阻'),
   intro:t('Identify the circuit symbol, match the resistance curve, choose a package and check how fast the mounted probe responds.','从电路符号和阻温曲线入手，选择封装与安装方式，再核对成品探头的响应速度。'),
   example:t('Do two 10 kΩ sensors agree at 0 °C?','两颗 10 kΩ 传感器在 0 °C 时阻值相同吗？'),
   answer:t('Both can be 10 kΩ at 25 °C. At 0 °C the constant B models for 3950 K and 3977 K give about 33.62 and 33.90 kΩ. Use the exact part’s resistance table for acceptance tests.','两者在 25 °C 时都可以是 10 kΩ。按 B 值 3950 K 和 3977 K 估算，0 °C 时分别约为 33.62 和 33.90 kΩ。验收时请用具体型号的厂家阻温表。'),
   source:'10k-thermistor-chart',tools:['ntc-beta','ntc-divider','thermistor-response'],
   groups:[
    [t('Read the circuit and curve','识别电路与阻温曲线'),'thermistor thermistor-symbol 10k-thermistor-chart thermistor-voltage-divider'],
    [t('Choose a package and mounting','选择封装与安装方式'),'thermistor-assembly glass-encapsulated-thermistor surface-mount-thermistor pipe-sensor-thermistor'],
    [t('Check accuracy and response','核对读数与响应速度'),'how-to-test-a-thermistor fast-response-thermistor']]
  },{
   slug:'thermowells',name:t('Thermowells','保护套管'),cover:'thermowell',
   title:t('Thermowell dimensions and probe fit','保护套管尺寸与探头配合'),
   intro:t('Check the probe against the bore drawing, then collect process data for the mechanical review.','先对照内孔图核对探头尺寸，再整理机械校核需要的工况数据。'),
   example:t('Does a ¼ in probe have 0.010 in clearance on each side of a 0.260 in bore?','¼ 英寸探头装入 0.260 英寸内孔，单侧间隙是 0.010 英寸吗？'),
   answer:t('The difference in diameters is 0.010 in. A centered probe leaves 0.005 in per side. Check tolerance extremes separately. A positive gap alone cannot establish pressure or vibration suitability.','0.010 英寸是直径差。探头居中时，单侧间隙为 0.005 英寸。需要另行核对极限公差，间隙为正也无法证明满足压力和振动要求。'),
   source:'thermowell-dimensions',tools:['well-fit'],
   groups:[
    [t('Read the drawing','核对图纸'),'thermowell threaded-vs-flanged-thermowell thermowell-dimensions'],
    [t('Review material and performance','核对材料与性能'),'stainless-steel-thermowell rtd-thermowell thermowell-wake-frequency']]
  },{
   slug:'pid-control',name:t('PID control','PID 温控'),cover:'pid-temperature-controller',
   title:t('Temperature controllers, PID tuning and process timing','温控器选型、PID 整定与工艺时间'),
   intro:t('Match the input and output to the equipment, plan a kiln or oven cycle and check heat flow through a mold.','按设备核对温控器输入输出，估算电窑和烘箱程序时长，或核算模具回路换热功率。'),
   example:t('What does 35% output mean over a ten-second period?','十秒周期内，35% 输出意味着什么？'),
   answer:t('An ideal time-proportional channel is on for 3.5 seconds and off for 6.5 seconds. For an analog output, read the configured signal range instead. Neither number alone gives the load temperature.','理想时间比例输出会接通 3.5 秒、断开 6.5 秒。模拟量输出应查设定的信号范围。仅凭输出百分比无法判断负载温度。'),
   source:'pid-vs-on-off',tools:['ramp-soak','mold-heat','output-cycle','heater-duty'],
   groups:[[t('From setpoint to response','从设定值到响应曲线'),'digital-temperature-controller pid-temperature-controller pid-controller-for-heating-element pid-vs-on-off pid-autotune'],
    [t('Ovens and kilns','烘箱与电窑'),'electric-kiln-temperature-controller pid-oven-temperature-controller'],
    [t('Molds and barrels','模具与料筒'),'mold-temperature-controller band-heater-temperature-controller']]
  }
 ]
}
