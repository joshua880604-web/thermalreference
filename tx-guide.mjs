export const txSources={
 "TXni": [
  "NI",
  "Fundamentals, System Design, and Setup for the 4 to 20 mA Current Loop",
  "https://www.ni.com/en/shop/data-acquisition/fundamentals--system-design--and-setup-for-the-4-to-20-ma-curren.html"
 ],
 "TXem": [
  "Emerson",
  "Rosemount 248 Temperature Transmitter · 00809-0100-4825 Rev DE · Wiring, alarm levels and safety mode",
  "https://www.emerson.com/is/content/emerson/en/measurement-instrumentation/technical/products/temperature/documents/doc-rosemount-00809-0100-4825.pdf"
 ],
 "TXti": [
  "Texas Instruments",
  "Isolated Loop Powered Thermocouple Transmitter · TIDU449B · pp. 61–64, Table 10",
  "https://www.ti.com/lit/ug/tidu449b/tidu449b.pdf"
 ],
 "TXcn": [
  "刘银锋、全凤慧",
  "温度变送器的测量不确定度评定过程 · 第 2.2 节 · 昌晖仪表网",
  "http://yunrun.com.cn/tech/5693.html"
 ],
 "TXfl": [
  "Fluke",
  "Best practices for process temperature calibration · Type K simulation",
  "https://www.fluke.com/en/learn/blog/temperature-calibration/best-practices-process-temperature-calibration"
 ],
 "TXcap": [
  "Anandanatarajan et al.",
  "Implementation of cold junction compensation in a thermocouple using a temperature sensing capacitor · Metrology and Measurement Systems 33 (2026)",
  "https://doi.org/10.24425/mms.2026.3048"
 ],
 "TXcal": [
  "吕国义、刘展",
  "关于提高廉金属热电偶温度测量准确性方法探讨 · 计测技术 30 (2010) 增刊，86–88",
  "http://fs.gongkong.com/files/technicalData/201106/2011060211023500001.pdf"
 ]
}
export const txGuide={
 slug:'thermocouple-transmitter',subject:0,kind:1,img:2,published:'2026-12-24',tool:'reference-tables',
 refs:['M',...Object.keys(txSources)],
 title:['Type K Thermocouple Transmitter Wiring, 4–20 mA Conversion and Troubleshooting','K 型热电偶变送器接线、4–20 mA 信号转换与故障排查'],
 tags:'type k thermocouple transmitter k type wiring diagram temperature to 4-20ma converter loop powered 2 wire PLC scaling signal conditioner mA calculator failure troubleshooting burnout K型热电偶温度变送器 两线制 接线图 冷端补偿 电流转温度 故障排查',
 intro:['A transmitter reports 500 °C, the loop carries 12 mA and the PLC displays 400 °C. All three readings can be explained by a single setting. Compare the two spans before adjusting the sensor or replacing the transmitter.','变送器显示 500 °C，回路测得 12 mA，PLC 却显示 400 °C。先别调零，也别急着换探头。对照两端的量程设置，就能判断这 100 °C 的偏差是从哪一步出现的。'],
 body:[`# calculator|What temperature does 12 mA represent?
Select “PLC mismatch” and drag the current from 4 to 20 mA. The transmitter maps 0–1000 °C to the loop, while the PLC maps that same current to 0–800 °C. They agree at 4 mA. At 12 mA the PLC reads 100 °C low and at 20 mA it reads 200 °C low. A zero adjustment would spoil the one point that already agrees.
!tx-loop
For a rising, temperature-linear output, let L and H be the transmitter temperatures at 4 and 20 mA. Use °C for temperature and mA for current. The 4 mA live zero represents the lower endpoint, even when L is below freezing. [2]
= I = 4 + 16 × (T − L) / (H − L)
= T = L + (I − 4) × (H − L) / 16
To predict the PLC display, use the PLC endpoints in the second equation. A 0.010 mA change represents 0.625 °C on a 1000 °C span. If the output is linear in millivolts, or a fault has clamped the current, this conversion cannot recover the process temperature.
# wiring|Wire the sensor pair and the loop separately
A two-wire transmitter draws power from the same two wires that carry its output. The Type K pair goes to a separate, low-level input. Before disturbing a control loop, arrange an approved safe state for the process and its trips. Isolate power, lock out and verify the circuit is de-energized before rewiring. Live tests and hazardous-area work require qualified personnel and the approved equipment and procedure. [2][3]
!tx-wires
On the sensor side, land K positive and negative on the corresponding thermocouple terminals. Select Type K and the intended reference junction mode. Use compatible {thermocouple-extension-wire|extension cable} up to the compensated transition to copper. Check polarity against the applicable {type-k-thermocouple-wiring|Type K wiring convention}. Never apply loop power to the sensor input.
On the output side, find the input module’s two-wire diagram. If the channel only measures current, use one external supply in series. If the channel supplies loop power, use its designated excitation and return. Check the channel mode, common terminals and isolation before connecting a grounded probe. The module labels alone may not identify the power source.
A 250 Ω resistor drops 1 V at 4 mA and 5 V at 20 mA. Use a precision shunt only with a compatible voltage input and include its drop in the budget. A current input may already have a shunt. For a current check, follow the test jack instructions or use a suitable series meter with the circuit safely isolated for insertion. Never connect an ammeter directly across the supply.
# cold|Why the millivolts change while the current stays steady
The Type K tables give E(T) relative to 0 °C. The transmitter sees a difference between the measuring and terminal junctions. With correct cold junction compensation it adds back the terminal equivalent and inverts the Type K curve before scaling the temperature. [1]
= V at input (mV) = E(T tip) − E(T terminals)
With a 500 °C tip and 25 °C terminals the input is about 20.644 − 1.000 = 19.644 mV. Select “Warm terminals” to raise the terminals to 50 °C. The input falls to 18.621 mV, but a correctly compensated 0–1000 °C transmitter still produces 12 mA.
If the reading follows cabinet temperature, check for an early transition to copper, terminal gradients and incorrect {cold-junction-compensation|reference junction settings}. The calculator uses the NIST Type K reference function from −270 to 1372 °C. The probe, extension cable and transmitter each have their own operating limits.
# load|Check loop voltage at the highest required current
A loop may work at 4 mA and run out of voltage near the upper end. Use the lowest supply under load, the round-trip wire resistance and all series input resistances. Enter any additional guaranteed barrier drop at the design current once. Do not count a device twice.
= V at TX = V supply − I (mA) × (R input + R wires) / 1000 − V other
!tx-load
The Rosemount 248 safety-mode example requires at least 12 V at the transmitter at 24.5 mA. That current is a design check for that application. Use your own manual for the applicable maximum demand. [3]
At 24 V with 250 Ω at the input, 20 Ω of wire and no other drop, the loop loses 6.615 V. The transmitter has 17.385 V, a margin of 5.385 V. Change the input to 500 Ω. At 20 mA the transmitter still has 13.6 V, but at 24.5 mA only 11.26 V remains. Check maximum terminal voltage, barrier limits and intrinsic safety separately.
# measured|Two bench tests at the same 600 °C input
Both records below use simulated Type K signals and measured current. Each instrument has a different configured span. Select the current view to see the transfer curve or the error view to inspect microamp differences. The second chart runs by reading number at a fixed input. [4][5]
!tx-test
Texas Instruments powered its reference design at 24 V, applied equivalent Type K voltages at J3 and substituted a Pt100 simulator set to 0 °C for the cold junction sensor. Table 10 contains 158 points from −200 through 1370 °C in 10 °C steps. The configured upper endpoint was 1372 °C. At 600 °C the table gives 12.1425 mA ideal and 12.1423 mA measured. [4]
The largest absolute difference between the printed current columns occurs at −190 °C. The measured 4.1051 mA exceeds 4.1018 mA by 3.3 µA, equivalent to about 0.324 °C across that span. At −200 °C the voltage column prints −5.891E−06 V while the setup text gives −5.891 mV. The chart uses only the temperatures and current columns. The calculator obtains millivolts independently from NIST. [1][4]
Liu and Quan used a Fluke 725 to simulate 600 °C with automatic reference compensation on a 0–1200 °C configuration. Their six output currents were 12.004, 12.008, 12.010, 12.006, 12.008 and 12.010 mA. The mean is 12.00767 mA against a 12.000 mA target, equivalent to +0.575 °C. The sample standard deviation recalculated from the printed readings is 2.34 µA. The authors report 2.4 µA. This statistic describes single-point repeatability, only one contribution to measurement uncertainty. [5]
The two ideal currents differ by about 142.5 µA before any instrument error enters the comparison. Compare each reading with its own target. These records cannot establish installed probe accuracy or rank the instruments against each other.
# calibration|Separate the PLC, transmitter and probe checks
First save the as-found configuration, alarms and readings. With the process secured for testing, use the transmitter’s approved fixed-output mode or a compatible loop calibrator to verify the receiver at 4, 12 and 20 mA. A correct measured current with a wrong display directs attention to the channel configuration, raw counts or engineering scale.
Next simulate Type K at the transmitter. Match the leads and compensation method to both manuals. With a copper-connected millivolt source and internal compensation active, apply the difference for the actual terminal temperature. With Type K simulation, follow the calibrator’s reference junction instructions and avoid a second manual correction. Allow the junctions and display to settle. [1][6]
Fluke uses a 0–150 °C example. Our five-point extension uses 0, 37.5, 75, 112.5 and 150 °C for 4, 8, 12, 16 and 20 mA. Select “Fluke span” above to load these calculated targets. Record the rising and falling runs separately. Save the readings before changing the span.
!tx-checks
Finally compare the installed sensor chain with a suitable reference in a stable bath or furnace, with comparable immersion and a uniform zone. Anandanatarajan and colleagues reported maximum errors of 0.34 °C in simulation from −100 to 1372 °C and 0.52 °C in an oven test from 50 to 300 °C for their compensation system. The oven test also varied the ambient temperature from 0 to 40 °C in 10 °C steps. The tests covered different conditions. Subtraction cannot isolate the probe error. [7]
Lü and Liu examined corrections against calibration data for individual base-metal thermocouples. Keep probe corrections separate from output trim. Judge the complete result against the agreed tolerance and uncertainty, document the as-left condition, exit forced output and verify restoration of control and trips. [8] See {thermocouple-calibration|thermocouple calibration} and {thermocouple-accuracy|tolerance classes}.
# faults|Trace a fault from the observed current
|Observation|First check|What the result tells you
|Near 0 mA|Verify loop power, polarity, fuse and continuity under safe conditions.|An unpowered or open loop cannot report a normal lower endpoint.
|Fixed near 4 mA|Read the transmitter process value, lower range and forced-output flag.|If the value changes but current stays fixed, inspect output mode and limits.
|Below 4 or above 20 mA|Read device diagnostics and configured alarm and saturation levels.|Separate an overrange indication from a sensor or electronics fault before converting.
|12 mA is correct but the PLC reads low|Check the PLC scale at both endpoints and verify its input mode.|An error that grows with span often points to a scaling mismatch.
|Reading falls when the tip warms|Check polarity at each terminal block and the selected sensor type.|A reversed thermocouple signal changes in the opposite direction.
|Output stops rising at high load|Compare terminal voltage under load with the required minimum.|Check series loads, barriers and supply sag as well as output limits.
|Reading jumps when a drive starts|Compare transmitter process value, loop current and PLC trend at the same time.|If the process value is steady, examine the loop and receiver first.
The Rosemount 248 manual lists configurable low alarms of 3.50–3.75 mA, high alarms of 21.0–23.0 mA and high saturation of 20.5–20.9 mA. Use the installed configuration and status flags. A reading of 21 mA alone cannot identify an open sensor. For intermittent faults see {thermocouple-noise|signal interference and jumping readings}. [3]
# faq|Practical questions
? Can I connect a bare Type K pair to a 4–20 mA input?
Use a dedicated Type K input with compensation or a compatible transmitter. The probe generates millivolts and cannot drive a standard current input on its own.
? Should a short across the thermocouple input give 4 mA?
With internal compensation, a zero millivolt input ideally indicates terminal temperature. At 25 °C on a 0–1000 °C span that is about 4.4 mA. This is a calculated diagnostic example. Never short a powered output.
? Can a successful current test prove the whole system is accurate?
A fixed-current test bypasses the probe and the thermocouple conversion. A Type K simulation adds the conversion stage. Only a temperature comparison with a reference includes the physical measuring junction and its installation.`,
`# calculator|12 mA 到底对应多少度？
点选“PLC 量程设错”，把滑块从 4 mA 拖到 20 mA。变送器把 0–1000 °C 转成 4–20 mA，PLC 却按 0–800 °C 解释同一个电流值。两端在 4 mA 时都显示 0 °C，到 12 mA 时相差 100 °C，到 20 mA 时相差 200 °C。此时如果调零，连原本正确的起点也会偏移。
!tx-loop
对于温度升高、电流线性增大的变送器，把 4 mA 和 20 mA 对应的温度分别记作 L 和 H。下式中温度 T 用 °C，电流 I 用 mA。4 mA 是回路的“活零点”，代表量程下限。即使 L 设为 −200 °C，这条关系也成立。[2]
= I = 4 + 16 × (T − L) / (H − L)
= T = L + (I − 4) × (H − L) / 16
要预测 PLC 示值，就把第二个公式里的 L 和 H 换成 PLC 自己的上下限。若量程跨度为 1000 °C，电流每变化 0.010 mA，示值就变化 0.625 °C。若仪表设成了按毫伏线性输出，或输出已进入报警、限幅状态，就不能用这组公式反推实际温度。
# wiring|先分清热电偶输入和两线制输出
“两线制”指变送器输出侧用同一对线取电并传送电流信号。K 型热电偶另有一对线，接在毫伏输入端。拆接前须按现场规程让控制回路和联锁处于批准的安全状态，隔离电源、上锁并验电。带电测量及危险区域作业须由具备资质的人员按批准的程序使用适用设备执行。[2][3]
!tx-wires
输入侧，把 K 型正、负极分别接到对应的热电偶输入端，确认传感器类型选 K，冷端补偿方式与接法一致。需要延长时，使用匹配的{thermocouple-extension-wire|延长线或补偿导线}，一直引到受冷端补偿的转接点。按{type-k-thermocouple-wiring|对应的接线标准}核对极性。切勿把回路电源接到热电偶输入端。
输出侧，先查 PLC 模拟量输入模块的两线制接线图。通道只测电流时，回路串入一个外部电源。通道本身提供配电时，使用该通道指定的配电端和回流端。接地型探头还需核对输入隔离、共用端和接地要求，不能只凭端子旁的加减号判断供电方式。
250 Ω 电阻通过 4 mA 时压降为 1 V，通过 20 mA 时为 5 V。只有在电压输入通道兼容时，才考虑配精密采样电阻，并将它计入负载。电流输入通道可能已经内置采样电阻。核对电流时按说明书使用测试端，或在安全断电后把合适的电流表串入回路。严禁把电流挡直接跨接在电源两端。
# cold|冷端升温，为什么毫伏变小而电流不变？
K 型分度表给出的 E(T) 以 0 °C 为参考端。变送器实际收到的是测量端和接线端两处热电势之差。冷端补偿正常时，仪表先加回接线端对应的热电势，再按 K 型分度关系反查温度，最后把温度换成电流。[1]
= 端子热电势（mV）= E（测量端温度）− E（冷端温度）
测量端为 500 °C，接线端为 25 °C 时，输入约为 20.644 − 1.000 = 19.644 mV。点选“冷端升温”，接线端升到 50 °C，输入降至 18.621 mV。只要补偿正确，0–1000 °C 的变送器仍应输出 12 mA。
如果炉温稳定，示值却跟着机柜温度走，先查是否提前转接了铜线、端子排两侧是否存在温差，再核对{cold-junction-compensation|冷端补偿设置}。换算器采用 NIST 的 K 型参考函数，计算区间为 −270 至 1372 °C。实际工作温度还要分别核对探头、延长线和变送器的额定范围。
# load|低温正常，高温上不去，怎样查供电余量？
电流越大，串联电阻分走的电压越多。校核时取带载后的最低供电电压，线阻按去、回两根导线合计，输入电阻计入所有串联采样负载。若安全栅等器件还有额外压降，按校核电流下的规格填写，避免同一项既算电阻又算压降。
= 变送器端电压 = 供电电压 − 电流（mA）×（输入电阻 + 往返线阻）/ 1000 − 其他压降
!tx-load
以 Rosemount 248 手册的安全模式为例，按 24.5 mA 校核时，变送器端至少要保留 12 V。这里的 24.5 mA 用来校核该应用的供电能力，现场应根据具体型号和工作模式选择校核电流。[3]
假定最低供电 24 V、输入电阻 250 Ω、往返线阻 20 Ω，其他压降为零。电阻压降为 6.615 V，变送器端还剩 17.385 V，比最低要求多 5.385 V。试着把输入电阻改为 500 Ω。按 20 mA 算还有 13.6 V，按 24.5 mA 算却只剩 11.26 V。最高允许端电压、安全栅限制及本安参数还需另行校核。
# measured|同样模拟 600 °C，为什么两组实测电流不同？
下面两组记录都用仪器模拟 K 型输入，实际测量回路电流。两台设备的量程不同。切换到“输出”可看温度与电流的关系，切换到“偏差”可观察微安级差异。第二组的横轴是重复测量序号，六次输入温度相同。[4][5]
!tx-test
德州仪器（TI）给参考设计施加 24 V 电源，在 J3 输入 K 型等效电压，用设为 0 °C 的 Pt100 模拟器代替板上的冷端传感器。表 10 的量程为 −200 至 1372 °C，实际列出的 158 个点从 −200 °C 到 1370 °C，间隔 10 °C。选中 600 °C，理论电流为 12.1425 mA，实测为 12.1423 mA，偏差 −0.2 µA。[4]
按原表印出的两列电流相减，最大绝对偏差出现在 −190 °C。实测 4.1051 mA，理论 4.1018 mA，相差 +3.3 µA，折算约 +0.324 °C。原表 −200 °C 的电压栏写作 −5.891E−06 V，试验说明写作 −5.891 mV，两者相差 1000 倍。因此图表只取温度与电流列，换算器的毫伏值独立按 NIST 分度函数计算。[1][4]
南通市计量检定测试所的刘银锋、全凤慧使用 Fluke 725 模拟 600 °C，采用自动冷端补偿，变送器量程为 0–1200 °C。六次输出为 12.004、12.008、12.010、12.006、12.008 和 12.010 mA。平均值为 12.00767 mA，比理论值 12.000 mA 高约 7.67 µA，折算为 +0.575 °C。按公布读数重算，样本标准差约 2.34 µA，原文报告为 2.4 µA。这个量反映单点重复性，不能替代完整的测量不确定度。[5]
仅量程设置就使两个理论值相差约 142.5 µA。判断偏差时应分别减去各自的理论值。两组试验均未把真实探头置于 600 °C 炉内，不能据此评定整套测温系统的精度，也不宜用两组数给设备排名。
# calibration|分三段核对，找出偏差从哪里开始
第一段查接收端。先保存调整前的参数、报警状态和示值。确认工艺允许测试后，使用变送器规定的固定输出模式，或与回路供电方式匹配的校验仪，分别核对 4、12、20 mA。若独立测得的电流正确而画面显示错误，优先核对输入模式、原始计数范围和工程量换算。
第二段查变送器。用校验仪在变送器端模拟 K 型信号，按两台仪表的手册匹配引线和参考端设置。用铜线接普通毫伏源且变送器内补偿开启时，要扣除实际接线端温度对应的热电势。用热电偶模拟功能时，应核对校验仪所用补偿方式，避免重复扣减。端子温度和显示值稳定后再读数。[1][6]
Fluke 的示例采用 0–150 °C 量程。下表把这一量程等分成四段，得到 0、37.5、75、112.5 和 150 °C 五个核对点，分别对应 4、8、12、16 和 20 mA。点击上方“Fluke 示例”即可载入这些计算目标。上行和下行分开记录，切换量程前先导出。
!tx-checks
第三段查真实探头。把探头与参考温度计置于稳定的恒温槽或校准炉中，比较插入深度和均温区，待稳定后再比对。Anandanatarajan 等人在冷端补偿研究中报告，其系统 −100 至 1372 °C 模拟输入试验的最大误差为 0.34 °C，50–300 °C 的实炉试验为 0.52 °C。实炉试验还把环境温度从 0 °C 到 40 °C 每隔 10 °C 改变一次。两次试验条件不同，不能把两数相减就当成探头误差。[7]
吕国义、刘展用具体热电偶的校准数据研究了测温修正。探头的修正值应单独记录，避免用输出微调掩盖探头偏差。最终按约定的允差和测量不确定度评定结果，保存调整后读数，退出强制输出并确认控制和联锁恢复正常。[8] 另见{thermocouple-calibration|热电偶校准方法}与{thermocouple-accuracy|精度等级及允许误差}。
# faults|按电流和显示症状排查故障
|现场现象|先核对什么|如何缩小范围
|接近 0 mA|回路供电、极性、保险丝和线路通断|回路失电或开路时无法维持正常的 4 mA 下限。
|固定在 4 mA 附近|变送器过程值、量程下限、固定输出状态|若过程值在变而电流不动，检查输出模式与限幅。
|低于 4 或高于 20 mA|设备诊断、报警方向、饱和电流|先区分超量程和设备故障，再决定能否换算温度。
|12 mA 正确，PLC 示值低|输入通道模式、上下限和工程量换算|偏差随量程百分比增大，优先检查跨度设置。
|探头升温，示值反降|各转接点正负极、分度号|热电偶极性接反时，信号变化方向也会反过来。
|高温段电流不再增加|带载端电压和最低工作电压|检查串联负载、安全栅、供电跌落及输出上限。
|变频器启动时读数跳动|同步对照变送器过程值、实际电流和 PLC 趋势|若过程值稳定，先查输出回路和接收端。
例如 Rosemount 248 手册给出的低报警可设范围为 3.50–3.75 mA，高报警为 21.0–23.0 mA，高端饱和为 20.5–20.9 mA。具体判断须看现场配置和诊断状态。仅凭 21 mA 无法断定热电偶断线。间歇跳动可继续按{thermocouple-noise|热电偶信号干扰与读数跳动}逐段排查。[3]
# faq|常见接线和校验问题
? K 型热电偶能直接接 PLC 的 4–20 mA 输入吗？
普通 K 型探头只产生毫伏信号。可接带冷端补偿的 K 型专用模块，或先通过匹配的变送器转换，再接电流输入通道。
? 热电偶输入端短接，理论上就应输出 4 mA 吗？
内置冷端补偿开启时，零毫伏通常对应接线端温度。若端子为 25 °C，量程为 0–1000 °C，按公式应为 4.4 mA。这里仅解释输入信号的含义，严禁短接带电的回路输出端。
? 电流校验通过，能证明整套系统准确吗？
固定输出只覆盖输出和接收环节。模拟 K 型输入又覆盖了变送器的温度转换。要把探头测量端和安装影响一起纳入判断，还需在已知温度条件下与参考温度计比对。`]
}
