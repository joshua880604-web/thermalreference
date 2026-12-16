// Instrumentation and thermowell selection. Keep bilingual section anchors aligned.
export const rtdGuides=[
{
 slug:'dual-pt100',subject:2,kind:2,visual:'dualPair',refs:['TR10','RT','RC'],tool:'calculators#rtd-converter',
 tags:'dual pt100 duplex rtd double element six wire 2 x 3 wire 2xPt100 redundant sensor 双支 双芯 六线 双元件 铂热电阻',
 title:['Dual Pt100 wiring and the four-lead ambiguity','双支 Pt100 接线与四根引线的辨别'],
 intro:['A dual Pt100 contains two platinum sensing elements in one probe. In a 2 × 3-wire assembly each element has its own three leads. Four leads are ambiguous because a single four-wire element and two separate two-wire elements can both use four conductors.','双支 Pt100 在一支探头中装有两个铂电阻元件。2 × 三线制表示每个元件各引出三根线。看到四根线时，可能是单支四线制，也可能是两支各自独立的二线制。'],
 body:[`# identify|Start with the element count
@ dualPair|Left, a single four-wire resistance. Right, two electrically separate two-wire resistances. Letters identify element ends, not terminal numbers. [1][2]
Read the probe drawing first. WIKA lists single and dual arrangements for its TR10-B. The four-wire option for each of two elements has diameter restrictions. Check the ordered configuration before counting terminals at the head. [1]
|Marking|Elements|Individual leads
|1 × 4-wire|1|4
|2 × 2-wire|2|4
|2 × 3-wire|2|6
|2 × 4-wire|2|8
# example|Interpret an isolated four-lead probe
Suppose a qualified technician has isolated a passive probe from all electronics and verified it is de-energized. At room temperature, leads 1–2 measure 109.9 Ω and 3–4 measure 110.1 Ω. Every cross-pair reads open. This pattern is consistent with two separate Pt100s, each near 25 °C. The two-wire readings include cable resistance. [2]
For an intact single four-wire Pt100, the two leads joined at each end give a low resistance. The other four combinations cross the same platinum element. Compare the {rtd-wiring|lead diagrams} and the {how-to-test-a-pt100|meter checks}. Never use an ohmmeter on a powered loop.
# channels|Can both elements feed one transmitter?
Check how many sensor inputs it actually measures. A single-input head transmitter may leave the second element available as a spare. Some dual-input units support a configured changeover. Confirm the model, input mode and reported channel in the instrument documentation. [1]
If channel A reads 120.2 °C and B reads 120.8 °C, the difference is 0.6 °C. Compare both channels against a reference before assigning fault. A shared {rtd-thermowell|thermowell} can make both readings lag by a similar amount.
# faq|Common questions
? Does 2 × Pt100 mean 200 Ω at zero?
Each element is nominally 100 Ω at zero. Separate channels read the two elements individually.
? Are six wires always two three-wire sensors?
Check the drawing for shields, internal connections and electronics. Use the manufacturer’s map for both circuits. [3]
? Can I rely on agreement as proof of accuracy?
Two elements share the same location and much of the same heat path. Agreement can hide a common installation error.`,
`# identify|先数元件，再数引线
@ dualPair|左边是单支四线制，右边是两支电气独立的二线制。字母表示元件端点，实际端子号以图纸为准。[1][2]
先读探头图纸。WIKA 的 TR10-B 提供单支和双支配置，双支各用四线制时还受直径限制。核对订货配置后，再看接线盒里的端子。[1]
|标注|元件数|独立引线数
|1 × 四线制|1|4
|2 × 二线制|2|4
|2 × 三线制|2|6
|2 × 四线制|2|8
# example|怎样判断已隔离的四线探头？
假设合格人员已将无源探头与所有电子设备隔离并确认断电。室温下，1–2 线之间为 109.9 Ω，3–4 线之间为 110.1 Ω，跨组的四对组合全部显示开路。这符合两支独立 Pt100 的特征，温度均接近 25 °C，二线读数中还包含线阻。[2]
若为完好的单支四线制 Pt100，同一端的两根线之间阻值很低，另外四种组合都经过同一个铂电阻。可对照{rtd-wiring|接线图}和{how-to-test-a-pt100|万用表检查方法}。严禁对带电回路测电阻。
# channels|两个元件能否接入同一台变送器？
先查变送器能测几路传感器。单输入头部变送器可能只使用第一支，第二支留作备用。部分双输入型号支持按配置切换。应从仪表说明中确认型号、输入模式和当前输出的通道。[1]
如果 A 通道为 120.2 °C，B 通道为 120.8 °C，两路相差 0.6 °C。先用参考温度计分别比对，再判断故障。共用的{rtd-thermowell|保护套管}可能让两路同时出现相近的滞后。
# faq|常见问题
? 2 × Pt100 在零度下是 200 Ω 吗？
每支元件在零度下的标称值均为 100 Ω，独立通道分别读取这两个值。
? 六根线一定是双支三线制吗？
先从图纸排查屏蔽线、内部连接和电子模块。两路都应按制造商接线图核对。[3]
? 两路读数一致就说明准确吗？
两支元件位置相同，传热路径也大部分共用，即使读数一致，也可能有共同的安装偏差。`]
},
{
 slug:'pt100-rtd-probe',subject:2,kind:0,visual:'probeChoice',refs:['TR10','RT','RTA'],tool:'calculators#well-fit',
 tags:'pt100 rtd probe temperature probe sensor sheath diameter sensing length insertion thin film temperature range 铂电阻探头 测温探头 护套 选型',
 title:['Pt100 RTD probe selection by diameter, range and speed','Pt100 探头如何选择直径、温区和响应速度'],
 intro:['Select a Pt100 probe against the temperature and response required at the sensing tip. Then check the fit, lead arrangement and ratings at the head. A nominal platinum curve can cover temperatures that the finished probe cannot tolerate.','选 Pt100 探头，先明确感温端的温区和响应要求，再核对配合尺寸、引线形式和接线盒处的额定温度。铂电阻分度表涵盖的温区可能超出成品探头的使用范围。'],
 body:[`# speed|What changes between a 3 mm and a 6 mm insert?
@ probeChoice|WIKA TR10-B thin-film insert examples tested in water. The times shown are nominal t90 values with a stated ±10% variation. [1]
In the cited test, the 3 mm insert reached 90% of the step in 6.6 s and the 6 mm insert in 8.6 s. The 2 s difference matters if a test calls for t90 within 8 s. Applying the stated variation gives upper example values of 7.26 s and 9.46 s. Confirm performance in the final mounting and medium.
# fit|A smaller tip can leave a larger gap
Take a 6.6 mm bore. A 6 mm insert leaves 0.6 mm diametral clearance. A 3 mm insert leaves 3.6 mm. WIKA specifies a maximum 1 mm difference for this family. Substituting the smaller insert to improve speed would miss that requirement. [1]
To repeat the comparison below, set the bore to 6.6 mm and change the probe diameter from 6 to 3 mm.
! well-fit
Compare the {rtd-thermowell|complete assembly response} and check both minimum and maximum clearances with actual tolerances.
# range|Which temperature range belongs on the order?
The {pt100-resistance-chart|nominal curve} runs from −200 to 850 °C. WIKA lists a Class A option from −100 to 450 °C for this product. A reading of about 280.98 Ω at 500 °C is meaningful on the nominal curve, but lies outside that option’s stated Class A span. [1][2][3]
|Location|Confirm on the drawing or data sheet
|Tip|Element class at service temperature and sensitive length
|Stem|Diameter tolerance, immersion and contact arrangement
|Head|Allowed ambient temperature and transmitter rating
|Cable|Insulation rating, strain relief and routing
# faq|Common questions
? Is a 6 mm insert the same as a quarter inch?
A quarter inch is 6.35 mm. Recalculate the clearance and verify the fitting before changing size.
? Can I order a dual element in any diameter?
Check the {dual-pt100|element and lead combination}. Some small diameters exclude dual four-wire construction. [1]
? How should I specify response?
Give the medium, flow, mounting, step and percentage reached. State whether the requirement applies to the insert or the installed system.`,
`# speed|3 mm 和 6 mm 测量芯有什么差别？
@ probeChoice|WIKA TR10-B 薄膜测量芯的水中试验示例。图中为标称 t90，资料给出的时间偏差为 ±10%。[1]
该试验中，3 mm 测量芯达到温度阶跃的 90% 需要 6.6 s，6 mm 测量芯需要 8.6 s。若要求 t90 不超过 8 s，这 2 s 就很关键。按给出的时间偏差估算，两者的上限分别为 7.26 s 和 9.46 s。最终应按实际安装方式和介质验证。
# fit|探头变细，间隙也会变大
以 6.6 mm 内孔为例，6 mm 测量芯的直径间隙为 0.6 mm，换成 3 mm 则增至 3.6 mm。WIKA 给该系列规定的直径差上限为 1 mm。单为提速换细芯，会超出这项要求。[1]
在下方把内孔直径设为 6.6 mm，探头直径先填 6 mm，再改为 3 mm，即可比较两种间隙。
! well-fit
请比较{rtd-thermowell|完整组件的响应}，再计入尺寸公差核对最小和最大间隙。
# range|订货时应该写哪个温区？
{pt100-resistance-chart|标称分度表}覆盖 −200 至 850 °C。WIKA 为该产品列出的一种 A 级配置适用范围为 −100 至 450 °C。500 °C 对应的标称阻值约为 280.98 Ω，尽管能在分度表中查到，但已超出这项配置的 A 级适用范围。[1][2][3]
|位置|图纸或数据表上需确认的项目
|感温端|工作温度下的精度等级、感温段长度
|杆部|直径公差、浸入深度、接触方式
|接线盒|允许环境温度、变送器温限
|电缆|绝缘温限、应力释放和布线路径
# faq|常见问题
? 6 mm 测量芯和四分之一英寸一样吗？
四分之一英寸为 6.35 mm。换尺寸前要重算间隙并确认安装接口。
? 任意直径都能订双支吗？
核对{dual-pt100|元件数与引线组合}。一些小直径规格无法提供双支四线制。[1]
? 如何规定响应速度？
列明介质、流速、安装方式、温度阶跃和达到的百分比，并注明考核对象是测量芯还是整套装置。`]
},
{
 slug:'rtd-sensor-circuit',subject:2,kind:1,visual:'ratioCircuit',refs:['RT','RTA'],tool:'calculators#rtd-ratio',
 tags:'rtd sensor circuit pt100 measurement circuit diagram ratiometric adc reference resistor excitation voltage 四线 比率测量 采集电路 参考电阻 铂电阻',
 title:['RTD sensor circuit with a ratiometric ADC','RTD 测量电路与 ADC 比率换算'],
 intro:['A ratiometric circuit passes the same current through the RTD and a known reference resistor. Divide the two voltage drops and multiply by the reference resistance to recover the RTD resistance. Common excitation current cancels in the ideal ratio.','比率测量电路让同一电流流过 RTD 和已知参考电阻。把两端压降相除，再乘以参考电阻值，就能得到 RTD 阻值。在理想比值中，公共激励电流会约去。'],
 body:[`# path|Where the two voltages come from
@ ratioCircuit|Simplified four-wire measurement with a low-side reference. Each pair of taps measures one voltage difference. Input filters, protection and supply limits are omitted. [1]
The sense pair measures the potential difference at the RTD terminals. The ADC reference comes from the drop across Rref. Both voltages below are input-referred differential values. Remove any gain or code scaling before using the calculator. [1]
= Rrtd = Rref × Vrtd / Vref
# example|From 69.25275 mV to 100 °C
Suppose the reference is 2500 Ω and its drop is 1250 mV. The implied current is 0.500 mA. At 69.25275 mV the ratio is 0.0554022, giving 138.5055 Ω. On the nominal Pt100 curve that is 100 °C. Extra digits here make the arithmetic reproducible. [2]
! rtd-ratio
|Current|RTD voltage|Reference voltage|Calculated R
|0.50 mA|69.25275 mV|1250 mV|138.5055 Ω
|0.40 mA|55.40220 mV|1000 mV|138.5055 Ω
Both rows assume constant sensor temperature. Higher current can raise the sensor temperature through {rtd-self-heating|self-heating}. The ratio cannot remove that physical change.
# error|What if the reference resistor is off?
If the actual resistor is 2502.5 Ω while the firmware uses 2500 Ω, the inferred resistance is 138.5055 / 1.001 ≈ 138.3671 Ω. Near 100 °C the resulting Pt100 indication is about 99.635 °C. A 0.1% reference error has shifted this example by about −0.365 °C.
Check reference tolerance and drift, ADC common-mode range, gain, settling and the current source voltage budget. Review the {rtd-wiring|lead configuration} separately. A two-wire voltage reading may include both leads. [1]
# faq|Common questions
? Can I enter an ADC count directly?
Use the converter data sheet to recover the voltage ratio, including gain, reference polarity and code format. The calculator accepts voltages in mV.
? Does this equation work with two separate current sources?
The simple ratio assumes equal currents. Mismatch introduces an additional current ratio. Check the specific three-wire compensation circuit.
? Is the RTD voltage a 4–20 mA signal?
It is a voltage measured across a resistance. A {pt100-output-signal|temperature transmitter} can provide a separate current output.`,
`# path|两个电压从哪里来？
@ ratioCircuit|四线制低侧参考电阻测量简图。两组取样点分别测量两个压差。图中省略输入滤波、保护和供电限制。[1]
测压线取得 RTD 端点之间的电位差，ADC 参考电压来自 Rref 两端的压降。下文使用折算到输入端的差分电压，使用计算器前应先还原放大倍数和数字码比例。[1]
= Rrtd = Rref × Vrtd / Vref
# example|从 69.25275 mV 算到 100 °C
假设参考电阻为 2500 Ω，压降为 1250 mV，推得电流为 0.500 mA。RTD 压降为 69.25275 mV 时，比值为 0.0554022，阻值为 138.5055 Ω。按 Pt100 标称曲线，对应 100 °C。此处保留多位小数方便复算。[2]
! rtd-ratio
|电流|RTD 电压|参考电压|计算阻值
|0.50 mA|69.25275 mV|1250 mV|138.5055 Ω
|0.40 mA|55.40220 mV|1000 mV|138.5055 Ω
两行都假设元件温度不变。增大电流可能通过{rtd-self-heating|自热}抬高元件温度，这种真实的温度变化无法靠比率抵消。
# error|参考电阻不准会怎样？
实际参考电阻为 2502.5 Ω，固件却按 2500 Ω 计算，得到的阻值为 138.5055 / 1.001 ≈ 138.3671 Ω。在 100 °C 附近，Pt100 示值约为 99.635 °C。本例中参考电阻偏差为 0.1%，引起的温度偏差约为 −0.365 °C。
还应核对参考电阻允差与漂移、ADC 共模范围、增益、建立时间及电流源所需的电压余量。另查{rtd-wiring|引线配置}，二线制的测量电压中可能包含两根引线的压降。[1]
# faq|常见问题
? 能直接输入 ADC 码值吗？
需按转换器数据表考虑增益、参考极性和码制，还原电压比。计算器的电压单位为 mV。
? 两个独立电流源也能套用吗？
简单比率公式假设电流相等。电流源失配会引入额外的电流比，需核对具体三线补偿电路。
? RTD 两端电压是 4–20 mA 信号吗？
这里测的是电阻两端的电压。配套的{pt100-output-signal|温度变送器}可以另行输出电流信号。`]
},
{
 slug:'pt100-output-signal',subject:2,kind:1,visual:'loopScale',refs:['RT','XTR','TR10'],tool:'calculators#temperature-loop',
 tags:'pt100 output signal resistance temperature transmitter RTD to 4-20 mA current loop conversion scaling PLC 温度变送器 电流换算 量程 铂电阻输出',
 title:['Pt100 output signal from ohms to 4–20 mA','Pt100 输出信号与 4–20 mA 温度换算'],
 intro:['A bare Pt100 changes resistance. A transmitter measures that resistance and can send a 4–20 mA signal to a controller. On a temperature-linear range of −50 to 150 °C, 12 mA means 50 °C. The corresponding Pt100 resistance is about 119.40 Ω.','裸 Pt100 随温度改变阻值。变送器测量该阻值后，可向控制器发送 4–20 mA 信号。若温度线性量程为 −50 至 150 °C，12 mA 对应 50 °C，此时 Pt100 标称阻值约为 119.40 Ω。'],
 body:[`# identify|Which signal reaches the controller?
@ loopScale|Three equivalent readings at the midpoint of a −50 to 150 °C transmitter range. The resistance belongs to the sensor side of the transmitter. [1][2]
A head-mounted transmitter may sit under the probe cover. Identify the receiving input from the instrument drawing and configuration. An RTD input needs the curve and lead arrangement. A current input needs the range endpoints and transfer function. Wire count alone cannot distinguish a two-wire RTD from a loop-powered transmitter. [3]
# range|Scale a temperature-linear loop
Let L be the temperature assigned to 4 mA and H the temperature assigned to 20 mA. Their difference is the temperature span. The current span is 16 mA.
= T = L + (I − 4) × (H − L) / 16
= I = 4 + 16 × (T − L) / (H − L)
! temperature-loop
# mismatch|Why the endpoints matter
Two instruments can agree at 12 mA and disagree everywhere else. Suppose the transmitter uses −50 to 150 °C and the controller expects 0 to 100 °C.
|Current|Transmitter temperature|Controller display
|4 mA|−50 °C|0 °C
|8 mA|0 °C|25 °C
|12 mA|50 °C|50 °C
|16 mA|100 °C|75 °C
|20 mA|150 °C|100 °C
The midpoint passes by coincidence. Compare the configured endpoints and at least one off-center value before adjusting the probe calibration. The tool provides nominal checkpoints for the selected range.
# faq|Common questions
? Can I interpolate the two endpoint resistances?
The platinum curve is nonlinear. For a temperature-linear transmitter, convert current to temperature first and use the {pt100-resistance-chart|Pt100 table} to obtain resistance.
? Why is 0 mA missing?
It is outside a nominal 4–20 mA signal. Check loop diagnostics and the documented fault behavior. Do not translate a fault current into a temperature.
? What if the input reports millivolts?
Identify the excitation current and measurement circuit. The {rtd-sensor-circuit|ratiometric RTD example} shows how voltage becomes resistance.`,
`# identify|什么信号到达控制器？
@ loopScale|−50 至 150 °C 量程中点的三种等效读数。电阻值属于变送器的传感器侧。[1][2]
探头接线盒内可能装有头部变送器。应按仪表图纸和配置确认接收端类型。RTD 输入需要分度曲线和引线方式，电流输入需要量程端点和转换关系。仅凭两根线无法区分二线制热电阻与回路供电变送器。[3]
# range|换算温度线性回路
用 L 表示 4 mA 对应的温度，H 表示 20 mA 对应的温度。两者之差为温度跨度，电流跨度为 16 mA。
= T = L + (I − 4) × (H − L) / 16
= I = 4 + 16 × (T − L) / (H − L)
! temperature-loop
# mismatch|为什么必须核对端点？
两台仪表可能只在 12 mA 处相符。假设变送器设为 −50 至 150 °C，控制器却设为 0 至 100 °C。
|电流|变送器对应温度|控制器显示
|4 mA|−50 °C|0 °C
|8 mA|0 °C|25 °C
|12 mA|50 °C|50 °C
|16 mA|100 °C|75 °C
|20 mA|150 °C|100 °C
中点恰好一致。调整探头校准前，应比较配置的两个端点和至少一个偏离中点的值。计算器提供当前量程下的标称核对点。
# faq|常见问题
? 能直接对两端阻值线性插值吗？
铂电阻曲线具有非线性。对于温度线性变送器，应先把电流换算为温度，再用{pt100-resistance-chart|Pt100 分度表}查电阻。
? 为什么没有 0 mA？
它超出标称 4–20 mA 区间。请查回路诊断和设备故障输出说明，避免把故障电流当成温度。
? 输入显示毫伏怎么办？
先确认激励电流和测量电路。可参考{rtd-sensor-circuit|比率测量算例}了解如何从电压得到电阻。`]
},
{
 slug:'rtd-thermowell',subject:4,kind:0,visual:'wellDelay',refs:['TR10','W5'],tool:'calculators#well-fit',
 tags:'rtd thermowell probe and thermowell pt100 insert spring loaded temperature response t90 热电阻套管 弹簧压紧 响应时间 测量芯',
 title:['RTD thermowell fit and installed response time','热电阻保护套管配合与整机响应时间'],
 intro:['Check the clearance around the RTD insert and the contact at its tip separately. A spring can maintain axial contact while a wide annular gap still slows heat transfer. For a response deadline, request the test result for the complete assembly.','应分别检查热电阻测量芯的径向间隙和端部接触。弹簧可以保持轴向接触，过宽的环形间隙仍可能拖慢传热。若有响应时限，应索取完整组件的试验结果。'],
 body:[`# data|How much delay can the well add?
@ wellDelay|Examples from WIKA TE 60.02 for a 6 mm insert and assemblies with 6 mm inserts. Tests in water, approximately 125 mm immersion, stated time variation ±10%. [1]
|Test configuration|t50|t63|t90
|6 mm insert alone|3.8 s|4.8 s|8.6 s
|TW10 tapered|28 s|36 s|80 s
|TW25-B straight|26 s|33 s|68 s
|TW55-6 form 4|33 s|45 s|114 s
For the TW10 example, 80 / 8.6 ≈ 9.3. That ratio describes these particular tests. The other assemblies have different dimensions and lengths, so these numbers cannot isolate the effect of shape. For a 75 s deadline even the 68 s example has little margin at +10%, or 74.8 s.
# fit|Compare the largest and smallest possible gaps
Suppose a drawing allows a bore from 6.55 to 6.65 mm and an insert from 5.90 to 6.00 mm. Minimum diametral clearance is 6.55 − 6.00 = 0.55 mm. Maximum is 6.65 − 5.90 = 0.75 mm. Enter each pair below to check the centered radial gap.
! well-fit
For TR10-B, WIKA limits the bore to 1 mm larger than the insert. A different assembly can have a different requirement. Check the {thermowell-dimensions|axial dimensions}, including the seat, spring travel and internal bottom. A spring at its travel limit has no remaining allowance in that direction. [1]
# validation|What to request before accepting the measurement
Record the well drawing, {pt100-rtd-probe|insert details}, medium, velocity, immersion, reference location and readout filter. For a 30 to 70 °C step, t90 ends at 66 °C. Compare both the crossing time and the settled error. An ASME PTC 19.3 TW mechanical assessment excludes sensor thermal equilibrium. [2]
# faq|Common questions
? Can I predict t90 from t63 alone?
Only approximately for a first-order response. Here 2.303 × 4.8 s gives 11.1 s for the bare insert, while its reported t90 is 8.6 s.
? Does a positive clearance confirm the assembly fits?
Check straightness, usable depth, seating and the manufacturer’s allowable gap as well.
? Can two elements share this lag?
Yes. Both elements in a {dual-pt100|dual Pt100} can share the same insert and external well.`,
`# data|加上套管后会慢多少？
@ wellDelay|WIKA TE 60.02 中的 6 mm 测量芯与采用 6 mm 芯的组件示例。水中试验，浸入约 125 mm，时间偏差为 ±10%。[1]
|试验配置|t50|t63|t90
|单独的 6 mm 芯|3.8 s|4.8 s|8.6 s
|TW10 锥形|28 s|36 s|80 s
|TW25-B 直形|26 s|33 s|68 s
|TW55-6 形式 4|33 s|45 s|114 s
以 TW10 为例，80 / 8.6 ≈ 9.3。这个倍数仅描述表中的试验。其他组件的尺寸和长度也不同，无法从表中单独分离外形的影响。若时限为 75 s，标称 68 s 的一组按 +10% 计算也已达到 74.8 s，余量很小。
# fit|分别计算最大与最小间隙
假设图纸允许内孔为 6.55 至 6.65 mm，测量芯直径为 5.90 至 6.00 mm。最小直径间隙为 6.55 − 6.00 = 0.55 mm，最大为 6.65 − 5.90 = 0.75 mm。分别输入这两组数值，可核对同心时的单侧间隙。
! well-fit
WIKA 对 TR10-B 规定内孔最多比测量芯大 1 mm。其他组件应查自己的要求。还要核对{thermowell-dimensions|轴向尺寸}，包括安装座、弹簧行程和内孔底部。若弹簧已到行程极限，沿该方向就没有剩余余量。[1]
# validation|测量验收前要收集什么？
记录套管图号、{pt100-rtd-probe|测量芯参数}、介质、流速、浸入深度、参考测点和仪表滤波。30 至 70 °C 的阶跃，t90 的终点为 66 °C。应同时比较到达时间和稳态偏差。ASME PTC 19.3 TW 的机械评估范围不含传感器热平衡。[2]
# faq|常见问题
? 单靠 t63 能预测 t90 吗？
仅在近似一阶响应时可估算。单独测量芯按 2.303 × 4.8 s 得到 11.1 s，而资料给出的 t90 为 8.6 s。
? 间隙为正就能确认配合吗？
还需核对直线度、可用孔深、落座情况和制造商允许间隙。
? 两个元件会有共同滞后吗？
会。{dual-pt100|双支 Pt100} 的两支元件可能共用同一测量芯与外部套管。`]
},
{
 slug:'stainless-steel-thermowell',subject:4,kind:0,visual:'steelScope',refs:['W1','SS304','SS316','W5'],tool:'calculators#well-fit',
 tags:'stainless steel thermowell 304 vs 316 316L stainless thermowell material grade stainless steel corrosion 不锈钢保护套管 材料 牌号 选型 腐蚀',
 title:['Stainless steel thermowells and the 304 vs 316 decision','不锈钢保护套管选材，304 和 316 怎么比较？'],
 intro:['316 stainless steel generally offers better resistance to chloride pitting than 304 because it contains molybdenum. That advantage alone cannot establish suitability for a thermowell. Review the fluid, cleaning cycle, maximum metal temperature and actual product specification together.','316 不锈钢含钼，通常比 304 更耐氯化物点蚀。选保护套管还要综合核对介质、清洗周期、最高金属温度和实际产品规范，单凭这种优势无法确定适用性。'],
 body:[`# boundary|Which metal touches the process?
@ steelScope|In this example the outer shank and tip contact the process. The insert sheath sits in the bore. Review the exposed connection surfaces on the actual drawing. [1]
A purchase record saying “316L sensor” may describe only the insert sheath. Ask for the grade of the wetted well, its process connection and any joining material. In the Tempco Series 10 ordering example, codes 3 and 4 denote 316 and 304 respectively. Those digits are specific to that catalog. [1]
# compare|Read the material notes carefully
Alleima’s 3R12 and 3R60 data sheets illustrate the corrosion behavior of 304/304L and 316/316L families. Both sheets concern tube and pipe. Use them for metallurgy background and obtain the applicable bar or finished-part specification for the well. [2][3]
|Question|Evidence to request
|Could chlorides concentrate?|Process chemistry, evaporation, deposits and shutdown conditions
|Is a low-carbon grade required?|Specified grade, joining process and material certificate
|Could a crevice retain liquid?|Connection detail, sealing surfaces and cleaning procedure
|What must carry pressure?|Drawing, product form, rating basis and design conditions
The L suffix denotes lower carbon. It can help limit sensitization associated with welding. Chloride pitting and stress corrosion cracking still require separate evaluation. [3]
# case|A cleaning cycle changes the review
Consider a line normally at 45 °C with a 20-minute wash at 80 °C every day. A 30-day month gives 10 hours of wash exposure, with different chemistry and a 35 °C increase in fluid temperature. Send both cases and the rinse and idle conditions to the materials reviewer. An average temperature would conceal the peak. This example supplies no corrosion-rate prediction.
Review the {threaded-vs-flanged-thermowell|connection} and {thermowell-wake-frequency|mechanical assessment} independently of alloy selection. A change of material can require a new mechanical review. [4]
# faq|Common questions
? Is 316L immune to chloride attack?
No. Concentration, temperature, stress, deposits and geometry all influence the damage mechanism. [3]
? Can grade alone tell me the pressure rating?
The complete geometry, connection, temperature and design basis are required. Obtain the documented rating.
? What should be traceable at delivery?
Match the ordered grade, drawing revision and material records to the supplied item. Check the insert and well separately.`,
`# boundary|哪一层金属接触介质？
@ steelScope|本例中，套管外杆和端部接触工艺介质，测量芯护套位于内孔。接口处哪些表面接液，需对照实际图纸。[1]
采购单上的“316L 传感器”可能仅指测量芯护套。应分别索取接液套管、过程接口和连接材料的牌号。在 Tempco 系列 10 订货示例中，代码 3 表示 316，代码 4 表示 304。该编码只适用于相应目录。[1]
# compare|怎么看材料说明？
Alleima 的 3R12 和 3R60 资料分别介绍 304/304L 与 316/316L 系列的腐蚀行为。两份资料适用于管材，可作冶金背景参考，套管仍需索取适用的棒材或成品规范。[2][3]
|问题|需要的依据
|氯化物会局部浓缩吗？|工艺成分、蒸发、沉积物和停机条件
|是否要求低碳牌号？|指定牌号、连接工艺和材料证书
|缝隙中会积液吗？|接口细节、密封面和清洗程序
|哪些部位承压？|图纸、材料产品形式、额定依据与设计条件
L 后缀表示较低的碳含量，有助于降低焊接相关的敏化风险。氯化物点蚀和应力腐蚀开裂仍需单独评估。[3]
# case|清洗周期怎样改变选材审查？
假设管线平时为 45 °C，每天用 80 °C 清洗液冲洗 20 分钟。按 30 天计算，每月清洗暴露累计 10 小时，介质成分改变，流体温度还提高了 35 °C。应同时提交运行、清洗、漂洗和停机条件。只给平均温度会掩盖峰值。该算例无法预测腐蚀速率。
选定合金后，还要分别核对{threaded-vs-flanged-thermowell|接口}与{thermowell-wake-frequency|机械校核}。材料变更可能要求重新做机械评估。[4]
# faq|常见问题
? 316L 能完全避免氯化物腐蚀吗？
不能。浓度、温度、应力、沉积物和几何形状都会影响损伤机制。[3]
? 单凭牌号能确定承压等级吗？
还需要完整几何尺寸、接口、温度和设计依据。应索取书面额定数据。
? 到货时应追溯什么？
核对订购牌号、图纸版本和材料记录是否对应实物。测量芯与套管分别核实。`]
},
{
 slug:'threaded-vs-flanged-thermowell',subject:4,kind:0,visual:'wellJoints',refs:['W1','TW30','W5'],tool:'calculators#well-fit',
 tags:'threaded thermowell flanged thermowells connection types NPT flange vanstone bore lagging 螺纹套管 法兰式保护套管 连接形式',
 title:['Threaded vs flanged thermowells on a process drawing','图纸上的螺纹式和法兰式保护套管'],
 intro:['Match the thermowell to the process interface on the approved drawing. A threaded well needs a matching thread designation and sealing arrangement. A flanged well needs the flange standard, size, rating and facing. Specify the probe bore independently in either case.','根据批准图纸匹配保护套管的过程接口。螺纹式需确认螺纹代号和密封方式，法兰式需确认法兰标准、尺寸、等级与密封面。两种形式都要单独指定探头内孔。'],
 body:[`# interfaces|Find the process connection first
@ wellJoints|Conceptual outlines. The upper opening receives the instrument. The lower shank enters the process. Sealing details depend on the design. [1]
The instrument thread at the top can appear on both versions. Follow the pressure boundary to identify the process connection. A drawing marked with a thread at the head and a flange below can be perfectly consistent.
|Drawing field|Threaded version|Flanged version
|Mating feature|Threaded port|Mating flange
|Identify|Thread family, size and pitch|Standard, nominal size, class and facing
|Check length from|Specified thread datum|Specified flange datum
|Also review|Sealing method and engagement|Joint detail and gasket requirements
# example|What stays different when U is identical?
Tempco lists two flanged families with U = 4 in and A = 6 in options. Series 50 has a 0.260 in bore for a ¼ in element. Series 55 has a 0.385 in bore for a ⅜ in element. Both matched pairs have nominal diametral clearance of 0.010 in. [1]
Putting the smaller 0.250 in insert into the larger bore would change the gap to 0.135 in, or 3.429 mm. A matching flange and length would miss the change in {rtd-thermowell|thermal contact}. Verify the {thermowell-dimensions|depth and diameter} on the same drawing revision.
# profile|Can the shank shape be inferred from the flange?
WIKA’s TW30 lap-flange design offers tapered, straight and stepped profiles. Treat connection, shank, bore and {stainless-steel-thermowell|material} as separate order fields. Request mechanical review for the selected geometry and service cases. [2][3]
# faq|Common questions
? Is flange class a pressure in psi?
A class designation requires a pressure–temperature rating for the relevant standard and material. Use the approved rating for the whole assembly.
? Does the thread size give the bore diameter?
No. The thread identifies a mating interface and the bore receives the probe.
? Can I reuse the old insertion length?
First align the measurement datums and compare the projection beyond the inner wall. A new connection can shift the tip location.`,
`# interfaces|先找过程连接位置
@ wellJoints|外形概念图。上方开口连接仪表，下方杆部进入过程介质。密封细节取决于具体设计。[1]
两种套管顶部都可能有仪表螺纹。沿承压边界查找过程接口。图纸上端标有螺纹、下端画有法兰，两者可以同时成立。
|图纸项目|螺纹式|法兰式
|配合对象|螺纹接口|配对法兰
|识别信息|螺纹系列、尺寸及螺距|标准、公称尺寸、等级和密封面
|长度起点|指定螺纹基准|指定法兰基准
|另需复核|密封方式和啮合情况|接头细节与垫片要求
# example|U 相同时还可能有什么区别？
Tempco 的两个法兰系列都有 U 为 4 英寸、A 为 6 英寸的选项。系列 50 内孔为 0.260 英寸，匹配 ¼ 英寸元件。系列 55 内孔为 0.385 英寸，匹配 ⅜ 英寸元件。两组正确配合时标称直径间隙均为 0.010 英寸。[1]
把较细的 0.250 英寸测量芯放进大孔，直径间隙将变为 0.135 英寸，即 3.429 mm。仅检查法兰和长度会漏掉这个影响{rtd-thermowell|传热接触}的变化。请在同版图纸核实{thermowell-dimensions|孔深和直径}。
# profile|从法兰能推断杆部形状吗？
WIKA 的 TW30 松套法兰结构可选锥形、直形和阶梯形。订货时分别列出接口、杆形、内孔和{stainless-steel-thermowell|材料}。再按选定几何尺寸和使用工况做机械审查。[2][3]
# faq|常见问题
? 法兰等级是以 psi 表示的压力吗？
等级代号要结合相应标准和材料的压力温度额定表来读。请采用整套组件经批准的额定数据。
? 螺纹尺寸能推出内孔直径吗？
不能。螺纹用于接口配合，内孔用于容纳探头。
? 原来的插入长度可以沿用吗？
先对齐尺寸基准，再比较伸入管内壁的长度。接口改变后，端部位置可能也会变。`]
}
]
