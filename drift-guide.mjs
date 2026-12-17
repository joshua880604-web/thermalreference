export const driftGuide = {
 slug:'type-k-vs-type-n-thermocouple-drift', published:'2026-12-17', subject:0, kind:0, img:8,
 refs:['SC15','TK22'], tool:'reference-tables',
 tags:'K vs N thermocouple drift long term accuracy drift rate mineral insulated Inconel 600 furnace stability diameter K 型 N 型 热电偶 高温 漂移 稳定性 铠装 直径',
 title:['Type K vs Type N thermocouple drift at high temperatures','K 型与 N 型热电偶的高温漂移对比'],
 intro:['After 200 hours at 1,200 °C, two 3 mm probes drifted almost equally. Type K shifted by −4.1 °C and Type N by −4.2 °C. Reducing the diameter to 1.5 mm widened the gap to 1.3 °C in the same study.','在 1,200 °C 下恒温 200 小时后，两支外径 3 mm 的探头漂移接近，K 型为 −4.1 °C，N 型为 −4.2 °C。同一研究中，外径减至 1.5 mm 时，两者的漂移差扩大到 1.3 °C。'],
 body:[`!drift
# diameter|How much does probe diameter matter?
Suppose a furnace probe reads progressively lower while an independent reference stays steady. Would changing from {type-k-thermocouple|Type K} to {type-n-thermocouple|Type N} help? The first comparison to make is between probes of the same outside diameter, at the same temperature, after the same number of hours.
Michele Scervini tested mineral-insulated, metal-sheathed probes in a furnace. The outer sheath was Inconel 600. A Type S reference measured temperature near the test junction. The comparison below uses the paper’s Type K composition 1, whose negative leg contains manganese and aluminium. The paper also tested a second K alloy separately. [1]
|Outside diameter|Type K|Type N|Gap
|3.0 mm|−4.1 °C|−4.2 °C|0.1 °C
|2.0 mm|−5.5 °C|−7.3 °C|1.8 °C
|1.5 mm|−6.7 °C|−8.0 °C|1.3 °C
Each value gives the drift after 200 h at 1,200 °C. The last column gives the absolute difference between the two drift values. The largest gap occurred at 2 mm. [1]
Now read down each column. From 3.0 to 1.5 mm, the magnitude of drift increased by 2.6 °C for K and 3.8 °C for N. Both changes exceeded the difference between K and N at any one diameter. If a replacement changes both alloy and diameter, the new reading alone cannot tell you which change mattered.
!view diameter
# time|Why the comparison changes with time
At 1,200 °C the 3 mm K probe had drifted 0.1 °C less than N at 200 h. At 400 h the readings were −6.7 °C for K and −6.0 °C for N. The order had reversed. Such small gaps in individual traces cannot establish a general ranking. [1]
The change between those readings also tells you why doubling a 200 h drift value can be misleading. For the 3 mm K probe, doubling −4.1 °C would give −8.2 °C at 400 h. The measured drift was 1.5 °C closer to zero. The probe accumulated another −2.6 °C during the second 200 h.
A missing value can be just as important. At 1,200 °C the 1.5 mm K probe failed after about 250 h with roughly −9 °C drift. The N probe reached −13 °C at 400 h. There is no surviving K reading to compare at that point. [1]
!view time
# temperature|What happens at lower temperatures?
At 1,000 °C after 200 h, the 2 mm K probe had shifted upward by 2.1 °C, compared with 0.2 °C for N. At 1,200 °C both shifted downward, and K was closer to zero. A choice based on the 1,000 °C result alone would miss the change in direction and relative magnitude. [1]
These were separate constant-temperature tests. Following the temperature axis does not describe a single probe heating up. Each point answers how far a probe drifted after the selected exposure.
!view temperature
# design|What a second sheath changed
Tucker and colleagues ran a separate experiment with 3 mm conventional and dual-wall probes. Three laboratories conducted the 1,200 °C isothermal tests. The authors corrected the readings against reference thermocouples to account for furnace variation. [2]
|Design at 500 h|Type K|Type N
|Conventional|−2.3 ± 0.6 °C|−2.7 ± 1.3 °C
|Dual-wall|−1.9 ± 0.6 °C|−0.9 ± 1.2 °C
The figures give the mean and one standard deviation from Table 3. In the Type N group, the mean drift magnitude dropped from 2.7 to 0.9 °C. The spread remained similar. A smaller mean therefore gives limited information about how one replacement probe will behave. [2]
The 500 h values belong to different probes and a different test protocol. Appending them to the 400 h curves above would create an apparent recovery that neither study measured.
!view design
# field|How to check a drifting furnace probe
Start with a stable process and an independent, calibrated reference. Record the difference between the installed probe and the reference at a known insertion depth. Repeat at the same temperature and depth after a known exposure. Subtract the initial difference to separate a change over time from a pre-existing offset.
= Drift = (probe − reference) later − (probe − reference) initially
For example, an initial difference of +0.8 °C and a later difference of −2.1 °C give −2.9 °C of drift. This worked example assumes the reference remains stable. A change in immersion depth or furnace gradient can affect the comparison, especially after the thermocouple wire has aged unevenly. [2]
Record the sheath alloy, diameter, atmosphere and heating cycles alongside the two readings. Check the {cold-junction-compensation|cold-junction compensation} and extension wiring before assigning the change to the sensor. Use the process error allowance and your own {thermocouple-calibration|calibration history} to set a verification interval.
# faq|Common questions
? Is Type N always more stable than Type K?
The results depend on the construction and exposure. In the 2015 experiment, the 2 mm N probe was closer to its baseline at 1,000 °C, while the 2 mm K probe was closer at 1,200 °C after 200 h. [1]
? Can I use these curves to predict drift at 1,000 hours?
The data shown here stop at 400 h for the first study and 500 h for the independent isothermal comparison. Neither gives a validated 1,000 h prediction for your probe.
? Does a negative drift mean the furnace cooled?
A negative value means the indicated temperature shifted downward relative to its baseline after accounting for the reference. Check the independent reference and the {thermocouple-failure-symptoms|other symptoms} before changing the furnace setpoint.
# method|How the chart was assembled
The 2015 numerical values come from sections 3.1 and 3.2. We also read intermediate points from curves f and g in Figures 7–9, rounding to 0.1 °C for display. Open symbols identify these estimates. The source text takes precedence where both are available. The lines between points are visual guides. [1]
The 2022 view uses the published isothermal means and standard deviations in Table 3. The authors discuss anomalous readings in section 3.3.1. We use their summaries without pooling these results with the earlier study. The CSV includes the study, probe construction, value source and location for each entry. [2]`,
`!drift
# diameter|外径和分度号，哪个影响更大？
炉温参考读数保持稳定，现场探头却越读越低。把{type-k-thermocouple|K 型}换成{type-n-thermocouple|N 型}会有帮助吗？要看清分度号的影响，先找外径相同、温度相同、暴露时间也相同的探头做比较。
Michele Scervini 在炉内测试了采用 Inconel 600 护套的矿物绝缘铠装热电偶，并在测量端附近用 S 型热电偶作参照。下表采用论文中的 K 型配方 1，其负极含锰和铝。论文另测了第二种 K 型合金配方。 [1]
|护套外径|K 型|N 型|差值
|3.0 mm|−4.1 °C|−4.2 °C|0.1 °C
|2.0 mm|−5.5 °C|−7.3 °C|1.8 °C
|1.5 mm|−6.7 °C|−8.0 °C|1.3 °C
这六个数值都取自 1,200 °C 恒温 200 小时的试验。最后一列为同一外径下两个漂移值之差的绝对值，差距最大的是 2 mm 组。 [1]
再沿每一列往下看。外径由 3.0 mm 减至 1.5 mm，K 型漂移幅度增加了 2.6 °C，N 型增加了 3.8 °C。两者都超过了表中任一行 K 型和 N 型之间的差距。因此，如果换探头时同时改变分度号和外径，仅凭更换后的读数很难判断哪个因素起了作用。
!view diameter
# time|为什么 200 小时和 400 小时的结果会反转？
在 1,200 °C 下，外径 3 mm 的 K 型探头在 200 小时时比 N 型少漂移了 0.1 °C。到 400 小时，K 型为 −6.7 °C，N 型为 −6.0 °C，反而是 N 型更接近初始值。个别样品曲线上这样的小差距，无法证明某种分度号普遍更稳定。 [1]
如果直接把 3 mm K 型探头前 200 小时的 −4.1 °C 乘以 2，会得到 −8.2 °C。实测的 400 小时漂移比这个估计少了 1.5 °C。后 200 小时内，它只额外漂移了 −2.6 °C。
缺失的读数也值得关注。在 1,200 °C 下，外径 1.5 mm 的 K 型样品约在 250 小时失效，当时漂移约 −9 °C。N 型到 400 小时时为 −13 °C，此时已经没有同组 K 型的有效读数可供比较。 [1]
!view time
# temperature|温度降低后，结论还成立吗？
恒温 200 小时后，1,000 °C 试验中外径 2 mm 的 K 型探头向上漂移了 2.1 °C，N 型只有 0.2 °C。到了 1,200 °C 的试验，两支探头都向下漂移，K 型反而更接近零。只看 1,000 °C 的结果，会漏掉方向和相对幅度的变化。 [1]
各温度点来自独立的恒温试验。图上的横轴表示试验温度，每个点代表探头在该温度下经历指定时长后的漂移。不能把这些点当成一支探头升温过程中的连续读数。
!view temperature
# design|双壁结构带来了什么变化？
Tucker 等人另行比较了外径 3 mm 的常规和双壁探头。三家实验室开展了 1,200 °C 恒温试验，研究人员用参考热电偶修正了炉温波动的影响。 [2]
|500 小时时的结构对比|K 型|N 型
|常规|−2.3 ± 0.6 °C|−2.7 ± 1.3 °C
|双壁|−1.9 ± 0.6 °C|−0.9 ± 1.2 °C
表中数据为原论文表 3 的均值和一个标准差。N 型探头的平均漂移幅度从 2.7 °C 降至 0.9 °C，但两组读数的离散程度接近。仅凭较小的平均值，仍很难预测下一支替换探头的实际表现。 [2]
这组 500 小时的数据来自不同的探头和试验方案。若把它们接到前一项研究的 400 小时曲线上，就会出现两项研究都没有测到的“回升”。
!view design
# field|现场怎样核对炉温探头的漂移？
先让工况稳定下来，选用经过校准的独立参考探头。记录插入深度和现场探头与参考探头的温差。经过一段已知时长后，在相同温度、相同插深下复测。用后一次温差减去初始温差，可区分原有偏差与随时间产生的变化。
= 漂移量 = 复测时（探头读数 − 参考读数）− 初始时（探头读数 − 参考读数）
例如，初始温差为 +0.8 °C，复测温差为 −2.1 °C，则漂移为 −2.9 °C。这个算例假设参考探头保持稳定。若偶丝老化不均匀，改变插入深度或炉内温度梯度也会影响比对结果。 [2]
两次比对都要记录护套合金、外径、气氛及冷热循环情况。判断探头老化前，先排查{cold-junction-compensation|冷端补偿}和延长线接线。复核间隔应结合工艺允许误差和现场{thermocouple-calibration|校准记录}确定。
# faq|常见问题
? N 型一定比 K 型稳定吗？
结果取决于探头结构和使用条件。2015 年的试验中，同样采用 2 mm 外径，恒温 200 小时后，在 1,000 °C 下 N 型更接近初始值，在 1,200 °C 下则是 K 型更接近初始值。 [1]
? 能用这些曲线推算 1,000 小时后的漂移吗？
这里展示的第一项研究最长到 400 小时，另一项独立恒温对比到 500 小时。两项研究均未给出适用于现场探头的 1,000 小时漂移预测模型。
? 负漂移意味着炉温下降了吗？
负值表示在考虑参考读数后，探头的示值相对初始状态向下移动。调整炉温设定值前，请先复核独立参考读数，并排查{thermocouple-failure-symptoms|其他故障迹象}。
# method|图表数据是怎样整理的？
2015 年研究的数值取自论文第 3.1 和 3.2 节。我们还从图 7 至图 9 的 f、g 曲线读取了中间时点，按 0.1 °C 取整显示，图中用空心符号标出。正文和曲线都有数据时，优先采用正文数值。点间连线只用于辅助阅读。 [1]
2022 年视图采用论文表 3 的恒温均值与标准差。原作者在第 3.3.1 节讨论了异常读数的处理方式。我们沿用论文汇总结果，与前一项研究分开呈现。CSV 逐条列出研究来源、探头结构、数据类型和原文位置。 [2]`]
}
