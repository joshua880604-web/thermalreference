export const errorGuide={
 slug:'thermocouple-measurement-errors',subject:0,kind:2,img:12,published:'2026-12-17',
 tool:'calculators#temperature-error',refs:['DEP12','DUCT69','GUIDE23','M','TI','DIAG'],
 tags:'thermocouple measurement errors troubleshooting low high reading immersion depth stem conduction radiation inhomogeneity cold junction compensation error response time K type 热电偶 测温误差 排查 解决方法 偏低 偏高 插深 辐射 冷端补偿 响应滞后',
 title:['Thermocouple measurement errors and how to fix them','热电偶测温误差分析及解决方法'],
 intro:['In a 420 °C bath, withdrawing a Type K probe from 200 to 75 mm increased its indicated temperature by about 1.8 °C. A second probe shifted slightly the other way. Before applying an offset, find out what makes the error change.','同一个 420°C 恒温槽，插深从 200 mm 减到 75 mm，一支 K 型热电偶的示值升高约 1.8°C，另一支却略有下降。遇到读数偏差，先找出它随什么条件变化，再决定要不要修正。'],
 body:[`!errors
# diagnosis|What changes when the reading goes wrong?
A furnace controller shows 402 °C while a reference reads 400 °C. The difference is +2 °C. Before entering a −2 °C correction, check what each sensor measures. A junction beside a heating element and a reference inside the workpiece can both be working correctly.
= Indication error = indicated temperature − reference temperature
Use a calibrated reference suitable for the range. Place the sensitive regions close together in a verified uniform zone, allow both readings to settle and log them at the same time. Record the original settings. The controller setpoint is a target, not a reference measurement. [3]
|Observed pattern|Check first|Action and verification
|Low on heating, high on cooling|Compare the time traces through a ramp and a hold.|Check sheath response and input filtering. Repeat the same ramp after changing one setting.
|Several channels shift together as the cabinet warms|Compare the indicated cold junction with an independent temperature measurement at the terminal block.|Check the compensation mode and move heat sources away. Repeat after thermal equilibrium.
|Reading shifts after reinstallation|Check depth, contact, lead routing and the temperature gradient along the sheath.|Reproduce the original position. Compare a second probe in the same fixture.
|Gas reading rises with wall temperature|Compare a radiation-shielded probe under matched flow conditions.|Keep gas flowing across the shielded junction. Check at the lowest operating flow.
|Spikes coincide with drive switching|Review cable layout, shielding, ground paths and input isolation.|Separate signal and power cables. Check the same switching event again. [5][6]
Before moving a probe, opening a circuit or testing insulation, follow the plant isolation procedure. Isolate power and pressure, let the equipment cool and arrange independent protection if the channel controls heating. Never withdraw a probe from a live pressurized fitting.
# depth|Why the deepest probe can still read high
Castanho and Baldo monitored a stable bath with a platinum resistance thermometer. They withdrew the thermocouples in 25 mm steps, using an ice bath for the reference junctions. Figure 11 shows three previously used Type K probes with a 1.6 mm outside diameter. The vertical axis is measured EMF minus the reference table value. [1]
|Probe|At 200 mm|At 75 mm|Change on withdrawal
|K #01|+161 µV|+154 µV|≈ −0.2 °C
|K #02|+80 µV|+92 µV|≈ +0.3 °C
|K #03|+25 µV|+101 µV|≈ +1.8 °C
K #01 barely moves, yet it shows the largest deviation at 200 mm, about +3.8 °C. K #03 is closest to the reference at that depth, about +0.6 °C. Withdrawing it brings the deviation to about +2.4 °C. A correction based on the deeper point would still leave about +1.8 °C at the shallow point.
Two effects can produce a depth-dependent reading. Heat can travel along the sheath to a cooler mounting point, pulling the junction below the local fluid temperature. Also, sections of used wire may have different thermoelectric properties. Moving a steep temperature gradient over those sections changes the voltage even if the junction stays at the same temperature. The scan alone cannot separate these effects. [1][3]
In a controlled comparison, mark the original depth and repeat a deep–shallow–deep sequence after settling at each position. Keep the reference fixed and remain inside the uniform zone. If both probes change together, check the fixture and temperature profile. If only the used probe changes, investigate its condition before relying on a fixed correction.
!jump 0
# radiation|When the duct wall heats the sensor
A thermocouple in air exchanges heat with both the gas and surrounding surfaces. A hot wall can raise the junction above the air temperature. A cold wall can reverse the sign. In an NBS duct test the wall was 50 °F (27.8 °C) warmer than the air. The researchers compared thermocouples, thermistors and a resistance thermometer. [2]
|Air speed|Unshielded error|Shielded error
|300 fpm · 1.5 m/s|≈ 3.8 °F (2.1 °C)|Below 0.2 °F
|500 fpm · 2.5 m/s|≈ 3.0 °F (1.7 °C)|Below 0.2 °F
|1,300 fpm · 6.6 m/s|≈ 1.0 °F (0.6 °C)|Not tested
The report gives approximate results across sensor types. At 300 fpm the unshielded error was about 2.1 °C. A shield cut it to below 0.2 °F, roughly a tenth of a degree Celsius. The small residual had substantial relative uncertainty. These results do not establish an accuracy specification for a furnace probe. [2]
Check the line of sight from the junction to the wall. Use a suitable shield that still allows gas to wash over the sensor. Compare the readings at the same flow, wall temperature and location. A closed cover that traps still air may introduce a different error.
!jump 1
# compensation|Why a 100 °C junction can display 75.9 °C
For an ideal Type K circuit, let E(T) be the reference EMF at temperature T relative to 0 °C. At a hot junction of 100 °C and terminals at 25 °C the meter receives about 3.096 mV. An instrument using 0 °C as the reference converts that signal to only 75.9 °C. [4][5]
= 4.096 mV − 1.000 mV ≈ 3.096 mV
The instrument must add the EMF corresponding to the actual terminal temperature before converting back to degrees. Matching the 25 °C terminal restores 100 °C in the model. Adding 25 °C directly to 75.9 °C would leave a 0.9 °C error because the Type K relationship is nonlinear.
Check where the thermocouple alloys actually meet copper. Verify the input type, polarity and {thermocouple-extension-wire|extension wire}. Confirm that the compensation sensor represents both transitions. If a transmitter already outputs a compensated temperature, avoid compensating it again downstream. See the {cold-junction-compensation|cold junction guide}. [5]
!jump 2
# verification|How to tell whether the fix worked
Keep the original readings. Repeat the comparison under the condition that triggered the problem, then at a second operating point. For a ramp, compare time-aligned traces and the final plateau separately. A faster {thermocouple-junction-types|junction design} may reduce lag, but check mechanical strength, isolation and service limits before changing it.
|Record|Before and after the change
|Process|Reference temperature, time, depth, flow, load and wall temperature
|Signal path|Probe ID, wire type, measured mV, terminal temperature and compensation setting
|Decision|Signed error, repeatability, uncertainty, allowed error and acceptance rule
For example, if the allowed error is ±2 °C and the result is +1.8 °C with expanded uncertainty 0.5 °C, the interval reaches +2.3 °C. A rule that requires the full interval to lie inside tolerance would not accept the result. Agree on the rule before the test. These numbers illustrate a decision, not a measured probe.
# faq|Common questions
? Can I use ten sheath diameters as the minimum immersion depth?
A diameter multiple alone cannot establish adequate immersion. Flow, thermal conductivity, wall temperature and the mounting arrangement all matter. Check for a stable reading over a range of depths in a uniform zone. A stable reading can still have an offset. [3]
? The reading jumps when equipment starts. Should I replace the probe?
First compare the event with other channels. Inspect connectors, moisture and routing. Have a qualified person disconnect the electronics before any insulation test, follow the manufacturer's limits and check whether the junction is intentionally grounded. A continuity check alone cannot establish accuracy. [6]
? Does a fresh calibration eliminate installation errors?
A {thermocouple-calibration|calibration} describes the conditions tested. Changing immersion or the temperature profile can change the result. If the same setup shifts over time, review the thermal history and {type-k-vs-type-n-thermocouple-drift|thermocouple drift} as well.
# method|Data and calculation notes
The depth chart uses 18 approximate marker readings from Figure 11, rounded to whole microvolts. Lines connect points for readability. The authors separately report a mean K-group span of 39.7 µV in Table 2, equivalent to about 0.94 °C near 420 °C. That span is a mean of maximum minus minimum values across depths. It has no error sign and is not an uncertainty limit. [1]
The duct chart follows section 5 of BSS 26. Temperature differences convert by multiplying °F by 5/9. The shielded result is an upper bound. The CSV preserves the original units and leaves the untested condition blank. [2]
The cold junction chart uses the NIST ITS-90 Type K reference function and numerical inversion. The depth conversion uses E⁻¹(E(420 °C) + ΔE) − 420 °C with consistent voltage units. Extra digits show the calculation only. Neither conversion adds precision to the measurements. [4]`,
`!errors
# diagnosis|读数偏了，先看它跟着什么变
炉温表显示 402°C，参考温度计显示 400°C，两者相差 +2°C。先别急着在控制器里填入 −2°C。假如热电偶靠近加热管，参考探头却埋在工件里，两支探头可能都测对了，只是测的地方不同。
= 示值误差 = 仪表示值 − 参考温度
选用在该温区经过校准的参考温度计。把两支探头的感温部位尽量靠近，放在已确认的均温区，等示值稳定后同步记录，并保留原始仪表设置。控制器设定值是希望达到的温度，不能直接拿来当参考温度。[3]
|现场现象|先查什么|怎样处理和复验
|升温时偏低，降温时偏高|把升降温曲线和保温段放在一起看|核对护套响应速度及仪表滤波设置。每次只改一项，再按相同速率升降温。
|机柜一热，多个通道一起偏移|用独立温度计核对端子排实温与仪表冷端读数|检查补偿模式，让端子远离局部热源，等温度稳定后复测。
|拆装后偏差改变|核对插深、接触状态、引线走向和护套沿程温差|恢复原安装位置，再换一支探头在相同条件下对照。
|气体读数随壁温升高|在相同流速下比较有、无辐射屏蔽的读数|让气体仍能流过测量端，在最低工作流速下复验。
|变频器一启动，读数就跳|核对布线、屏蔽、接地回路及通道隔离|信号线与动力线分开敷设，再观察相同启停过程。[5][6]
移动探头、断开回路或测试绝缘前，先按现场规程停机、断电、泄压并冷却。参与加热控制或联锁的通道还要落实独立保护措施。切勿带压拔出探头。
# depth|插得更深，为什么还会偏高？
Castanho 和 Baldo 用铂电阻温度计监测恒温槽，将热电偶的参考端置于冰浴中，待示值稳定后按 25 mm 的步距逐步抽出探头。论文图 11 记录了三支用过的 K 型热电偶，外径均为 1.6 mm。图中纵轴是实测热电势减去分度表参考值。[1]
|探头|插深 200 mm|插深 75 mm|抽出后示值变化
|K #01|+161 µV|+154 µV|约 −0.2°C
|K #02|+80 µV|+92 µV|约 +0.3°C
|K #03|+25 µV|+101 µV|约 +1.8°C
1 号探头的曲线最平，但在 200 mm 处，它偏高约 3.8°C，是三支中偏差最大的。3 号在同一位置只偏高约 0.6°C，退到 75 mm 时却偏高约 2.4°C。如果按深处的结果给 3 号统一减去 0.6°C，到了浅处仍会偏高约 1.8°C。
插深改变时，有两条路径会影响示值。一条是沿护套导热。安装座比介质冷时，热量可能沿护套流走，使测量端温度偏低。另一条是偶丝的热电不均匀性。用过的偶丝各段热电特性可能不同。即使测量端温度不变，温度梯度移到另一段偶丝上，输出电压也可能改变。单凭这三条曲线，无法拆分两者各占多少。[1][3]
在可控的校验装置里标出原插深，固定参考温度计，按“深、浅、再回到深处”的顺序复测。每个位置都要在均温区内，并等读数稳定。若两支被测探头都出现相似变化，先检查夹具和温场。若只有旧探头明显变化，优先检查这支探头的状态。
!jump 0
# radiation|风道壁比空气热，测温会偏高多少？
风道内的热电偶既与空气换热，也与周围壁面交换热辐射。壁面较热时，测量端可能比气流热。壁面较冷时，偏差方向可能反过来。美国国家标准局的一组风道试验把壁温控制在比气流高 50°F（约 27.8°C）的条件下，对比了热电偶、热敏电阻和电阻温度计的表现。[2]
|风速|无屏蔽时的误差|加屏蔽后的误差
|1.5 m/s · 300 fpm|约 3.8°F（2.1°C）|低于 0.2°F
|2.5 m/s · 500 fpm|约 3.0°F（1.7°C）|低于 0.2°F
|6.6 m/s · 1,300 fpm|约 1.0°F（0.6°C）|未测试
这里列的是报告对三类传感器的概括值。在 1.5 m/s 时，无屏蔽误差约 2.1°C。加装屏蔽后，误差低于 0.2°F，约为十分之一摄氏度的量级。报告也指出，这么小的剩余误差有较大的相对不确定度。这组结果不能直接用作高温炉内探头的精度指标。[2]
现场先看测量端能否直接“看见”高温壁面。选用合适的辐射屏蔽罩，同时保留气流通道。在相同的流速、壁温和测点位置下复测。若把测量端封进一团不流动的空气里，反而可能引入新的误差。
!jump 1
# compensation|测量端明明是 100°C，仪表为什么只显示 75.9°C？
以理想 K 型热电偶为例，分度表以 0°C 为参考端。测量端为 100°C、接线端子为 25°C 时，仪表实际接收到约 3.096 mV。如果仪表按 0°C 冷端直接查表，显示值就只有约 75.9°C。[4][5]
= 4.096 mV − 1.000 mV ≈ 3.096 mV
正确的补偿顺序是先加回端子实温对应的热电势，再把总电势换算成温度。把图中的补偿取值调到 25°C，示值就回到 100°C。若直接给 75.9°C 加上 25°C，结果会多出 0.9°C，因为 K 型热电偶的温度与电势并非线性关系。
沿线路找到热电偶合金实际转接到铜线的位置，核对仪表分度号、正负极和{thermocouple-extension-wire|延长线或补偿导线}。确认冷端传感器能代表两个转接点的实际温度。如果变送器已经输出补偿后的温度，下游就不要再补偿一次。详见{cold-junction-compensation|冷端补偿原理与接线}。[5]
!jump 2
# verification|改完怎么判断问题解决了？
保留原始读数。先复现最容易出问题的工况，再换一个工作温度复验。若问题出现在升温过程中，把两支探头的时间轴对齐，分别看升温段和最后的恒温段。改用响应更快的{thermocouple-junction-types|测量端结构}可能减小滞后，选型时还需核对强度、电气隔离和使用条件。
|记录项|改动前后都要记什么
|工况|参考温度、时间、插深、流速、负载、壁温
|测量回路|探头编号、导线型号、实测毫伏值、端子实温、补偿设置
|判定依据|带正负号的误差、重复性、不确定度、允许误差和验收规则
举个验收算例。若允许误差为 ±2°C，测得误差为 +1.8°C，扩展不确定度为 0.5°C，则区间上端达到 +2.3°C。如果事先约定整个区间都要落入允许范围，这次就不能判为合格。这里的数字仅用于说明判定规则，与上面的探头试验无关。
# faq|常见问题
? 插入深度达到护套直径的十倍就够了吗？
只看直径倍数无法判断。流速、护套导热能力、壁温和安装结构都会影响结果。可以在均温区内改变插深，寻找示值基本稳定的范围。即使曲线很平，也要与参考温度计核对偏差。[3]
? 设备启动时读数乱跳，需要换热电偶吗？
先看其他通道是否同步跳动，再查接头松动、受潮和布线。需要测试绝缘时，由合格人员先断开电子仪表，确认测量端是否本来就与护套接地，并遵守制造商规定的测试条件。万用表测得导通，只能说明回路连通。[6]
? 刚校准过，为什么装回去还是偏？
{thermocouple-calibration|校准结果}对应当时的试验条件。装回后若插深或沿程温度分布不同，偏差就可能改变。相同安装条件下示值随时间慢慢变化，还需要结合使用温度和{type-k-vs-type-n-thermocouple-drift|热电偶漂移}来判断。
# method|数据来源与换算说明
插深图共 18 个点，按论文图 11 的标记估读，取整至微伏。连线只帮助识别同一支探头。论文表 2 另行报告 K 型组的平均极差为 39.7 µV，在 420°C 附近约相当于 0.94°C。这个统计量先求每支探头在各插深下的最大值与最小值之差，再取组平均。它不表示偏高或偏低，也不能作为不确定度限值。[1]
风道图采用美国国家标准局 BSS 26 第 5 节的报告值。温差从华氏度换算成摄氏度时乘以 5/9。屏蔽后只给出上界，CSV 保留原始单位，未测试的工况留空。[2]
冷端图使用 NIST ITS-90 K 型参考函数及数值反算，属于理论模拟。插深图按 E⁻¹(E(420°C) + ΔE) − 420°C 换算温度偏差，计算前统一电压单位。显示的小数位用于比较计算结果，不会提高原始读图精度。[4]`]
}
