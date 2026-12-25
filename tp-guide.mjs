export const tpSources={
 TPgas:['Resideo','Q309, Q335, Q340, Q390 Thermocouples and Q313 Thermopile Generators · 60-2087-05, pp. 1–2 · Application and open-circuit output','https://digitalassets.resideo.com/damroot/Original/10013/60-2087.pdf'],
 TPwhite:['Bradford White','Service Manual 238-51542-00E, Rev 08/22 · RG-II, pp. 15–17 · Thermocouple/Thermopile Testing and Replacement','https://docs.bradfordwhite.com/Service_Manual/238-51542-00_Current.pdf'],
 TPhan:['U. Han, D. G. Jung & D. Jung','Effect of Thermocouple Geometry on the Performance of MEMS Thermopile Infrared Sensors · Journal of Sensor Science and Technology 35(5), 2026 · Table 1, Figs. 5–7, Sec. 3','https://doi.org/10.46670/JSST.2026.35.5.530'],
 TPxia:['Y. Xia et al.','Development of a novel radially-distributed spiral bilayer thermopile infrared sensor with enhanced responsivity · Microsystems & Nanoengineering 12, 169 (2026) · Table 2, Exp. rows','https://pmc.ncbi.nlm.nih.gov/articles/PMC13161401/'],
 TPli:['李凯、孙捷、杜在发等','带有垂直石墨烯的金属热电堆红外探测器 · 物理学报 72(3), 038101 (2023) · 摘要与图 5','https://wulixb.iphy.ac.cn/article/doi/10.7498/aps.72.20221564'],
 TPir:['Amphenol Thermometrics','Thermopile IR Detectors and Their Uses · AAS-930-306A, June 2024 · Calibration and thermopile characteristic tables, pp. 3–5','https://www.amphenol-sensors.com/hubfs/AAS-930-306A-Thermometrics-IR-Detectors-060624-web.pdf'],
 TPbot:['J.-S. Botero V., A. Salazar & L.-J. Morantes G.','An Inverse Linearization Model for the Characterization of Non-Contact Thermopiles · International Journal on Smart Sensing and Intelligent Systems 9(2), 2016 · OTP-538U experiments, Figs. 2–4','https://reference-global.com/download/article/10.21307/ijssis-2017-888.pdf'],
 TPti:['Texas Instruments','TMP006/B Infrared Thermopile Sensor in Chip-Scale Package · Object temperature calculation, emissivity and field of view','https://www.ti.com/lit/ds/symlink/tmp006.pdf']
}
export const tpGuide={
 slug:'thermopile-vs-thermocouple',subject:0,kind:1,img:2,published:'2026-12-25',refs:['M',...Object.keys(tpSources)],tool:'calculators#thermocouple-output',
 title:['Thermopile vs Thermocouple: Voltage, Testing and Applications','热电堆与热电偶的区别：输出电压、检测方法与选型'],
 tags:'thermopile vs thermocouple thermocouple vs thermopile difference millivolts gas fireplace water heater pilot generator open circuit voltage 750 mV thermopile infrared sensor thermocouples in series Seebeck 热电堆 热电偶 串联 毫伏 热水器 燃气壁炉 检测 红外测温',
 intro:['A thermocouple uses one pair of dissimilar conductors. A thermopile connects multiple pairs in series so their voltages add. A gas pilot may heat both, each doing a different job. An infrared thermopile can produce less than a millivolt. Voltage alone cannot identify the part.','热电偶用一对不同材料的导体感知温差。热电堆把多对热电偶串联，让电压相加。同一簇引火火焰可以同时加热两种器件，各自承担不同任务。红外热电堆的输出却可能不到 1 mV。只看毫伏数，很容易认错。'],
 body:[`# identify|Which device do I have?
A gas fireplace has two metal tips beside the same flame. Why keep both? One may hold a safety valve open while the other powers the main valve operator. In an industrial instrument the question changes. You may need the temperature of a probe tip, the difference between two surfaces, or the radiation arriving from a target. Select the job below. [1][2][7]
!tp-choose
|What to check|Thermocouple|Thermopile
|Sensing element|A pair of dissimilar conductors|Several thermocouple pairs in series
|What the voltage represents|EMF between measuring and reference temperatures|Signed sum of the individual EMFs
|What the instrument needs|Wire type, reference temperature and a matching input|The specific assembly, its thermal geometry, calibration and electrical load
|Common roles|Contact probe or pilot safety device|Differential sensor, infrared detector or millivolt generator
Check the model marking and the wiring diagram first. A threaded connection or a pair of spade terminals can be a clue on a pilot assembly. Lead count alone is inconclusive. A thermopile can bring hundreds of internal junctions out to just two terminals.
# series|How series voltage adds
For an ideal, homogeneous thermocouple at open circuit, subtract the reference function at the reference end from the same function at the measuring end. For a Type K probe at 100 °C with terminals at 25 °C, the two rounded table values are 4.096 and 1.000 mV. A high-impedance meter should see about 3.096 mV. The 4.096 mV table entry assumes a 0 °C reference. [1]
= V₁ = E(Tmeas) − E(Tref)
= Vopen = V₁ + V₂ + … + Vₙ
The shortcut N × V₁ applies when all pairs use the same materials, see the same two temperatures and add in the same direction. In the sketch each upper dot is a measuring junction. The lower row is the reference region. Colors distinguish the two legs and are independent of cable color codes.
!tp-sum
With eight identical Type K pairs at 100 and 25 °C, the calculated result is 24.768 mV. Reverse one and seven contributions add while one subtracts, leaving 18.576 mV. The physical count is still eight. With two pairs in opposition and equal temperatures at both measuring junctions, the output cancels completely.
These curves use the NIST reference functions for standard thermocouple wire. A gas generator's nominal voltage cannot tell you its pair count without knowing the materials and junction temperatures. For a single industrial channel, see {thermocouple-millivolts|how to read the millivolt table} and {cold-junction-compensation|reference-junction compensation}.
# gas|Gas pilots and 750 mV ratings
A Q382 pilot burner is a useful example. The Q335 thermocouple keeps the safety valve open while heated. The Q313 thermopile supplies the operator when the main valve is called on. A pilot that stays lit therefore tells you little about available power under demand. Other appliances use different controls. Check the parts diagram before applying this example. [2]
|Pilot device [2]|Normal open circuit|Lowest acceptable open circuit
|Q309, Q340, Q390 thermocouples|26–32 mV|18 mV
|Q335 thermocouple|20–30 mV|15 mV
|Q313 thermopile generator|600–750 mV|540 mV
The Q313 has a normal range and a separate lower acceptance limit. A 560 mV open-circuit reading lies between them. Calling it typical would miss useful diagnostic information. Comparing a 560 mV loaded reading to this table would use the wrong test.
? How do open and closed circuit tests differ?
An open-circuit reading estimates the source voltage with negligible current. With a load connected, current produces a drop across the source, leads and contacts. The following model assumes a fixed source and resistive load at steady temperature. It omits valve motion and changes in flame heating.
= I (mA) = Vopen (mV) / (Rsource + Rwire + Rload) (Ω)
= Vload (mV) = I (mA) × Rload (Ω)
!tp-gas
In this example a 600 mV source with 3 Ω internal resistance and a 9 Ω load delivers 450 mV to that load. Another 3 Ω in the connections reduces the load voltage to 360 mV even though the open reading remains 600 mV. A healthy-looking open reading can hide an excessive drop in the circuit.
Bradford White gives a practical example of why the test name matters. Service procedure RG-II lists 20–30 mV open circuit and at least 10 mV closed circuit for the specified White Rodgers mechanical thermocouple test. For the listed electronic controls, the thermopile test specifies 350–850 mV open circuit at its designated test points. Those limits belong to the listed water heaters. [3]
Gas controls are safety devices. Leave live pilot tests, gas valve work and parts replacement to a qualified service provider. Never jumper a safety device or substitute one sensor for another. If you smell gas, leave the area without operating switches and contact the gas supplier or local emergency service from a safe place.
# measured|Does a higher pair count win?
Han and colleagues compared two MEMS infrared thermopiles under the same 1.372 mW incident power. The Line design had 266 pairs and averaged 91.1 mV. The Core design used only 231 pairs but averaged 119 mV. The authors corrected the reported voltages for the amplifier’s gain. Select “Pairs” and then “Voltage” to see the order reverse. [4]
!tp-bench
The Core device placed hot junctions nearer the center and used longer, narrower legs. That changes the temperature difference along the legs. The measured resistance also rose from 754.8 kΩ to 2.074 MΩ. Voltage increased by about 30.6%, but the paper's calculated specific detectivity decreased. Responsivity describes output per incident watt. Detectivity also accounts for noise. [4]
For a second experiment, select Xia. With a 75 °C blackbody, the straight and spiral layouts produced 315.57 ± 12.61 and 425.33 ± 4.51 µV, respectively. The measured response times were 15.9 ± 4.8 and 17.4 ± 4.5 ms. These are the experimental rows of Table 2. The reported spreads do not establish a clear speed advantage. That 75 °C is the blackbody temperature, not a junction-to-junction difference. [5]
The download separates design dimensions, measured outputs and performance metrics. Values are published summaries. No individual trial traces were reconstructed. The two setups use different sources and optics, so a direct ranking of their millivolts would be misleading.
In a separate experiment reported in Acta Physica Sinica, Li and colleagues measured up to 1.53 V/W at 792 nm using a vertical graphene absorber, about 28 times the response of their bare metal design. Wavelength and absorption matter. That figure cannot be used to calibrate a long-wave infrared thermometer. [6]
# infrared|Why zero volts can mean 30 °C
A non-contact thermopile senses the temperature difference between an absorber and its supporting structure. The target heats the absorber through radiation. The object temperature and detector temperature are separate inputs to the calibration. Select a 30 °C target, then change the ambient setting from 20 to 30 °C. [7][8]
!tp-ir
For the same 30 °C target, the manufacturer's example gives 1.546 mV at 20 °C ambient, 0.793 mV at 25 °C and zero at 30 °C. For a 25 °C target at 30 °C ambient the sign reverses to −0.793 mV. These selected table entries illustrate a transfer characteristic. They are neither raw trial readings nor a universal conversion table. [7]
Botero and colleagues used a Type T thermocouple as a reference when characterizing an OTP-538U with 116 thermocouples. They varied the test surface and the surrounding temperature. This is a practical way to compare contact and infrared readings. Keep the target large enough to fill the field of view, verify surface emissivity, and let the detector settle. A contact probe on the back of a plate can see a different temperature from its front face. [8][9]
# test|How to check a reading
|Observation|First check|What it tells you
|Type K reads 3.096 mV near boiling|Measure terminal temperature and check the input mode.|At 25 °C terminals this agrees with a 100 °C measuring end. Confirm actual bath temperature independently.
|Series output is low|Check polarity and whether every junction reaches the intended region.|One reversed pair removes two ideal contributions from the expected sum.
|Pilot stays lit but main burner does not start|Record the appliance model and exact symptom for a qualified technician.|The pilot alone cannot verify the generator, contacts, valve circuit or other interlocks.
|IR reading shifts with distance|Compare the target size with the field of view.|Background radiation can enter when the target underfills the spot.
For a passive, isolated industrial probe, compare the raw millivolts with the expected difference at two known temperatures. A continuity test can find an open conductor but cannot establish calibration. If the error follows the controller switching cycle, investigate {thermocouple-noise|electrical pickup} before replacing a probe. See {how-to-test-a-thermocouple|the industrial thermocouple test guide} for the full procedure.
# faq|Common questions
? Can I replace a thermopile with a thermocouple?
Use the approved part for the appliance. A different source voltage, internal resistance or dropout behavior can change how a safety control works. A matching connector is insufficient.
? Is a thermopile more accurate?
Series connection can make a small temperature difference easier to detect. Accuracy still depends on calibration, thermal gradients and electrical loading. For a contact probe, start with {thermocouple-accuracy|the relevant tolerance specification}. For an IR sensor, also assess the surface and optics.
? Does a thermopile need power?
The thermoelectric element generates its own EMF. Amplifiers, digital interfaces and displays may need a supply. A raw IR detector does not automatically have enough power to operate a valve.
? Is every thermopile an infrared sensor?
No. A pilot generator gets heat from a flame. A differential thermopile can bridge two contact surfaces. An infrared detector uses an absorber and an optical path to turn radiation into a junction temperature difference.`,
`# identify|怎么判断手里是哪一种？
燃气壁炉里，同一簇小火旁为什么会伸出两个金属探头？有些机型用其中一个维持安全阀开启，另一个给主阀执行机构供电。到了工业现场，还要区分测量任务。你关心的是探头所在位置的温度、两个表面之间的温差，还是从远处接收到的热辐射？选一个场景，看看该核对什么。[1][2][7]
!tp-choose
|判断依据|热电偶 Thermocouple|热电堆 Thermopile
|感温结构|一对不同材料的导体|多对热电偶串联
|输出电压含义|测量端与参考端之间的热电势|各对热电势按极性相加
|配套条件|分度号、参考端温度、仪表输入类型|具体组件、传热结构、标定关系和电气负载
|常见用途|接触测温、引火火焰安全检测|微小温差测量、红外探测、毫伏供电
识别实物时先看型号标记和设备接线图。燃气引火组件上的螺纹接头或插片端子可以作为线索。仅凭引线数量很难分辨，内部串联了几百对热电偶的热电堆，对外也可能只有两个输出端子。
# series|串联输出电压怎么算？
先从单对热电偶算起。对于材料均匀、处于开路状态的热电偶，把测量端和参考端分别代入同一分度函数，再将两者相减。以 K 型热电偶为例，测量端 100 °C 对应 4.096 mV，参考端 25 °C 对应约 1.000 mV，高内阻电压表读到的应是约 3.096 mV。直接查到的 4.096 mV 以参考端 0 °C 为前提。[1]
= 单对电压 V₁ = E(测量端温度) − E(参考端温度)
= 串联开路电压 = V₁ + V₂ + … + Vₙ
只有每对材料相同、测量端和参考端分别等温、接线极性一致，才能简化成 N × V₁。图中上排圆点代表测量结，下排代表参考端区域。两种线色用于区分材料，与实际导线色标无关。
!tp-sum
选择 8 对 K 型热电偶，测量端 100 °C、参考端 25 °C，理想开路输出为 24.768 mV。勾选“将最后一对反接”，七对相加、一对相减，只剩 18.576 mV，相当于六对同向串联。再将对数改成 2，保持反接，两对的电压就会完全抵消。
计算器采用 NIST 标准热电偶分度函数。燃气热电堆内部的合金和各结温度未必已知，不能按额定毫伏数反推它有多少对。单支工业探头的读数换算可参阅{thermocouple-millivolts|热电偶毫伏分度表读法}和{cold-junction-compensation|冷端补偿原理}。
# gas|燃气设备上的 750 mV 是什么意思？
以 Resideo Q382 引火器为例。火焰加热 Q335 热电偶，使安全阀保持开启。主燃烧器需要工作时，Q313 热电堆为主阀执行机构供电。因此，引火火焰能维持，只能说明部分功能在工作，不能据此确认带载时供电充足。其他机型可能采用不同控制结构。[2]
|引火组件中的器件 [2]|正常开路电压|最低可接受开路电压
|Q309、Q340、Q390 热电偶|26～32 mV|18 mV
|Q335 热电偶|20～30 mV|15 mV
|Q313 热电堆发电器|600～750 mV|540 mV
以 Q313 为例，750 mV 是这张表中正常开路范围的上端。假设测得 560 mV，若是开路值，它低于正常范围，但仍高于手册单列的最低可接受值。若是带载值，就不能拿这张表判断。记录读数时，把测量状态写在数字旁边很重要。
? 为什么开路电压看着正常，接上负载就下降？
开路测量时，电压表取用的电流很小。接入负载后，电流流过电源内阻、导线和接点，每一段都产生压降。下方用稳态直流电源和纯电阻做演算，假设受热情况不变，未模拟阀门动作和火焰变化。
= 电流 (mA) = 开路电压 (mV) ÷ (内阻 + 线阻及接触电阻 + 负载电阻) (Ω)
= 负载电压 (mV) = 电流 (mA) × 负载电阻 (Ω)
!tp-gas
默认算例中，电源开路电压 600 mV、内阻 3 Ω、负载 9 Ω，负载分到 450 mV。把接点与导线总电阻增加到 3 Ω，负载只分到 360 mV，开路值仍是 600 mV。单看开路读数就可能漏掉这 90 mV 的变化。
Bradford White 热水器维修手册 RG-II 给出了实际判据。指定的 White Rodgers 机械式控制器采用热电偶，开路测试为 20～30 mV，闭路测试则要求至少 10 mV。手册所列电子式控制器采用热电堆，指定测点的开路正常范围为 350～850 mV。这些数值仅适用于该手册对应的机型和测试方法。[3]
带火检测、气阀检修和更换组件应交由有资质的维修人员。不要短接安全装置，也不要随意互换两类器件。若闻到燃气味，避免操作电器开关，立即离开现场，在安全地点联系燃气公司或当地应急部门。
# measured|实测对照：对数越多，电压越高吗？
Han 等把两种微机电红外热电堆放在相同的 1.372 mW 入射功率下测试。分布型（Line）有 266 对，平均输出 91.1 mV。中心型（Core）只有 231 对，平均输出却达到 119 mV。论文已扣除放大器增益的影响。先点“热电偶对数”，再点“电压”，两条柱子的长短顺序会对调。[4]
!tp-bench
中心型把更多热结集中在辐照区域中心，并采用更长、更窄的热电偶臂。传热路径改变，每对热电偶实际承受的温差也随之变化。中心型电压提高约 30.6%，但实测电阻从 754.8 kΩ 升到 2.074 MΩ，论文计算的比探测率反而下降。响应率回答的是每瓦入射功率能产生多少电压，比探测率还考虑了噪声。
切换到 Xia 等的实验。面对 75 °C 的黑体辐射源，直线型与螺旋型热电堆分别输出 315.57 ± 12.61 µV 和 425.33 ± 4.51 µV。响应时间分别为 15.9 ± 4.8 ms 和 17.4 ± 4.5 ms。这里取自表 2 的实验行。仅凭这组数据，很难确定哪款响应更快。特别注意，75 °C 是黑体温度，不能把它当成热电堆内部两端的温差。[5]
下载表区分设计参数、实测输出和性能指标，保留论文公布的汇总值。两项研究的辐射源和光学条件不同，不宜直接按毫伏数给两组器件排名。
国内研究也展示了吸收材料的影响。李凯等在《物理学报》发表的实验中，采用垂直石墨烯吸收层的器件在 792 nm 波长下，室温响应率最高达到 1.53 V/W，约为原金属器件的 28 倍。这个结果有特定的波长条件，不能直接拿来标定长波红外测温仪。[6]
# infrared|为什么目标有 30 °C，输出却是零？
红外热电堆内部感受的是吸收区与支撑区的温差。目标通过热辐射加热吸收区，目标温度与探测器自身温度需要分别考虑。将目标固定在 30 °C，再把环境温度从 20 °C 切换到 30 °C，观察同一个目标下的输出。[7][8]
!tp-ir
在厂家示例表中，同一个 30 °C 目标，环境 20 °C 时输出 1.546 mV，环境 25 °C 时只有 0.793 mV，环境 30 °C 时降为零。如果此时把目标调低至 25 °C，输出会变为 −0.793 mV。图中摘选的是厂家特性表数值，不能当成不同型号都适用的实测标定曲线。[7]
Botero 等研究一款含 116 对热电偶的 OTP-538U 红外热电堆时，用 T 型热电偶作接触式参考，同时改变被测表面和周围环境的温度。做类似比对时，要让目标覆盖视场，核对表面发射率，还要等探测器自身温度稳定。若接触探头贴在板材背面，红外探头对着正面，两者看到的温度本来就可能不同。[8][9]
# test|遇到异常读数先查什么？
|现象|优先核对|判断依据
|K 型热电偶放入接近沸腾的水中，表上只有 3.096 mV|端子温度和仪表输入模式|端子为 25 °C 时，这与测量端 100 °C 相符。水温仍应由独立参考确认
|串联输出低于预期|各对极性、每个测量结和参考结的位置|等温差条件下，一对反接会少掉两对的输出
|引火火焰能维持，主燃烧器不启动|记录设备型号和具体表现，交由专业人员排查|引火状态无法单独证明发电器、接点、阀门回路和其他联锁都正常
|红外读数随测距变化|目标尺寸是否覆盖测量光斑|视场里混入背景会改变读数
对已与设备回路隔离的无源工业探头，可在两个已知温度点对照原始毫伏值与理论值。通断检查能找出断线，却无法证明测温准确。若读数随加热器开关周期跳动，先排查{thermocouple-noise|信号干扰}。具体步骤见{how-to-test-a-thermocouple|工业热电偶检测方法}。
# faq|常见问题
? 热电堆坏了，可以直接换成热电偶吗？
燃气设备应使用厂家认可的配套零件。即使接头能装上，输出电压、内阻或熄火后的释放特性也可能不同，进而改变安全控制的动作。
? 热电堆的精度比热电偶高吗？
串联有利于把微小温差变成更容易分辨的电信号。准确度还取决于标定、温度分布和电路负载。选接触式探头时，先查{thermocouple-accuracy|精度等级与允许误差}。选红外测温方案时，还要评估被测表面和光学条件。
? 热电堆需要外接电源吗？
热电元件自身可以产生电势。放大器、数字接口和显示器可能需要额外供电。红外热电堆能产生电压，也不代表它能为燃气阀提供足够功率。
? 热电堆都是红外传感器吗？
燃气热电堆可以直接由火焰加热，差分热电堆可以跨接两个接触表面。红外探测器则依靠吸收层和光学通路，把入射辐射转换成器件内部的温差。`]}
