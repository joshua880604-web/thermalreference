export const accuracySources={
 ACiec:['IEC','IEC 60584-1:2013 · Edition 3.0 · EMF specifications and tolerances','https://webstore.iec.ch/en/publication/2521'],
 ACg:['BIPM · CCT','Thermocouple Thermometry, Part 1 · Table 2, Manufacturing tolerances','https://www.bipm.org/documents/20126/53026765/Thermocouple_Thermometry_Part1.pdf/d23088f8-3bab-bacc-0cae-7358eb2666b4?version'],
 ACast:['ASTM International','E230/E230M-23a · Scope §1.2 · Initial tolerances','https://store.astm.org/e0230_e0230m-23a.html'],
 ACpreview:['ASTM · iTeh','E230/E230M-23a · Public preview, Table 1 and notes A, B and *','https://standards.iteh.ai/catalog/standards/astm/90aacef8-7bf7-4e14-88e9-2cd45f2a3b82/astm-e230-e230m-23a'],
 ACnist:['NIST','ITS-90 Type K · EMF table, reference junction at 0 °C','https://its90.nist.gov/downloadFiles/type_k.tab.txt'],
 ACilac:['ILAC','G8:09/2019 · Guidelines on Decision Rules and Statements of Conformity','https://ilac.org/publications-and-resources/ilac-guidance-series'],
}
export const accuracyGuide={
 slug:'thermocouple-accuracy',subject:0,kind:1,img:2,published:'2026-12-24',
 tool:'reference-tables',refs:['ACiec','ACg','ACast','ACpreview','ACnist','ACilac','GUIDE23'],
 title:['Thermocouple Accuracy and Tolerance Calculator for IEC and ASTM Grades','热电偶精度等级与允许误差：IEC 与 ASTM 对照及在线计算器'],
 tags:'type k thermocouple accuracy tolerance calculator limits of error SLE class 1 IEC 60584-1 ASTM E230 temperature calibration uncertainty thermocouple precision K型热电偶 允差 精度等级 误差 校准',
 intro:['At 800 °C, a new Type K thermocouple has an initial tolerance of ±3.2 °C under IEC Class 1 and ±6.0 °C under Class 2. ASTM Special and Standard give the same two limits at this temperature. At 100 °C, all four limits differ. Which one belongs on your inspection sheet?','同样是 K 型热电偶，800 °C 时 IEC 1 级允许偏差为 ±3.2 °C，2 级为 ±6.0 °C。此时 ASTM 特殊允差和标准允差恰好与这两档相同。把温度降到 100 °C，四个限值却各不相同。检验记录上该填哪一个？'],
 body:[`# calculator|Thermocouple tolerance calculator
Use the type and grade on the purchase order or certificate. Enter the reference temperature at the measuring junction. The chart plots the positive half-width of each ± tolerance band. A limit of 3.2 °C allows deviations from −3.2 to +3.2 °C. [1][2][3][4]
!acc-main
# type-k|Why Type K has four answers
At 100 °C, 0.4% of the Celsius temperature is only 0.4 °C. IEC Class 1 specifies the larger of 1.5 °C and 0.004 times the absolute value of t. The fixed term governs until 375 °C, where the two terms meet. For ASTM Special, the 1.1 °C floor meets the same slope at 275 °C.
= Type K · IEC Class 1 · L = max(1.5, 0.004 × |t|) °C, −40 ≤ t ≤ 1000 °C
|Type K|IEC 1|IEC 2|ASTM Special|ASTM Standard
|100 °C|±1.50|±2.50|±1.10|±2.20
|300 °C|±1.50|±2.50|±1.20|±2.25
|400 °C|±1.60|±3.00|±1.60|±3.00
|800 °C|±3.20|±6.00|±3.20|±6.00
|1100 °C|—|±8.25|±4.40|±8.25
All deviations are in °C. A dash means the grade has no limit at that point. At 1100 °C, extending the Class 1 line to ±4.4 °C would create a specification that IEC does not give. An instrument can still display a temperature there.
At 300 °C a +1.35 °C deviation lies inside the IEC Class 1 limit and outside the ASTM Special limit. Choosing a grade after seeing the result would change the acceptance criterion.
The percentage uses the temperature in °C, independent of transmitter span. At 1472 °F, first convert to 800 °C. A ±3.2 °C difference is ±5.76 °F. Only the reading needs the 32-degree offset. The calculator converts the Celsius limits and shows temperature differences in the selected unit.
# comparison|A calibration at 800 °C
A Type K thermocouple in a furnace produced a mean of 33.364 mV. The nominal Type K value at 800 °C with a 0 °C reference junction is 33.275 mV. Subtracting the two leaves 89 μV. At approximately 41 μV/°C that suggests a positive error of 2.17 °C. The furnace setpoint alone leaves out one observation. [5]
The reference Type S thermocouple read 7.339 mV. Its own certificate gives 7.347 mV at 800 °C. With the example’s rounded local sensitivity of 11 μV/°C, the comparison block was about 0.73 °C cooler than intended. A probe already reading high in that cooler block has a larger positive error relative to the actual temperature.
= Error ≈ (33.364 − 33.275) / 0.041 + (7.347 − 7.339) / 0.011 = +2.898 °C
!acc-case
Select 33.380 mV and switch the reference adjustment off and on. The simulated result moves from +2.56 to +3.29 °C, crossing the +3.20 °C boundary. The input bounds keep the calculation local to this example. For another temperature, use the appropriate certificate values and local sensitivities.
Here error means indication minus reference. The corresponding correction to this indication is approximately −2.90 °C. The extra digits show the calculation. They do not establish millikelvin accuracy. The approximation assumes the two junctions see the same temperature and both EMFs use a 0 °C reference. Check {cold-junction-compensation|cold-junction compensation} before adding any reference EMF.
# uncertainty|Does +2.90 °C pass?
The absolute error falls 0.302 °C inside the nominal limit. Under a simple acceptance rule based on the measured value alone, this point is inside. For an inspection that requires allowance for uncertainty, ask which decision rule was agreed before testing. [6]
= One possible guard band · accept when |error| + U ≤ L
With a hypothetical expanded uncertainty U of 0.20 °C, the sum is 3.098 °C. At U = 0.40 °C it is 3.298 °C. The latter misses this acceptance criterion even though the central estimate lies inside. The applicable rule determines how that outcome is reported. Neither value of U was reported in the 800 °C example.
A single point cannot establish conformity over the full temperature range. An order for a complete loop also needs limits for the extension wire, reference junction, readout and installation. A probe allowance of ±3.2 °C alone cannot guarantee a process measurement within ±2 °C.
# repeatability|What 22 recorded values tell us
The first experiment used a tube furnace, a metal equalizing block, a standard Type S thermocouple and a 0 °C reference junction. At each of two temperatures, the report lists six independent group means, each from four readings. A separate example lists ten individual measurements of one Grade II Type K at 1000 °C.
!acc-scatter
|Point|Recorded values|Mean (mV)|Range (μV)|Sample SD (μV)
|400 °C|6 means|16.38983|5|1.94
|600 °C|6 means|24.93483|11|3.92
|1000 °C|10 readings|41.32230|5|1.70
At 600 °C the listed group means run from 24.929 to 24.940 mV. Their sample standard deviation s is 3.92 μV using n − 1 in the denominator. For the mean of these six independent groups, the repeatability component s/√6 is about 1.60 μV. It excludes reference calibration, temperature gradients and other contributions. [7]
A constant offset of 20 μV added to every reading would move the mean by 20 μV while leaving all deviations on the plot unchanged. This is why repeatability alone cannot verify accuracy. These records lack the matching reference certificate data needed here to reconstruct all three errors. The separate series also cannot establish {type-k-vs-type-n-thermocouple-drift|drift over time}.
# tables|IEC and ASTM tolerance tables
Each cell gives the applicable interval in °C above the positive limit L in °C. Apply ±L. Use t in degrees Celsius and max to choose the larger term. A dash denotes an unlisted combination. These initial limits describe new thermocouples under the specified conditions. They exclude service drift. [1][2][3][4]
!acc-tables
At −100 °C, Type K IEC Class 3 gives ±2.5 °C and ASTM Standard gives ±2.2 °C. Order low-temperature coverage explicitly. A positive-temperature certificate alone does not establish it. ASTM Table 1 gives discussion values for subzero Type E and T special tolerances, which the calculator leaves out. It gives no subzero Type N limit. [2][4]
For Type E mineral-insulated, metal-sheathed thermocouples and cables covered by ASTM E608/E608M or E585/E585M, the Standard limit changes to max(2.2, 0.0075 × |t|) from 0 to 870 °C and max(2.2, 0.02 × |t|) from −200 to 0 °C. Select MIMS for this construction. The ordinary Type E row above excludes this exception. [4]
For R and S, IEC Class 1 stays at ±1 °C through 1100 °C and reaches ±1.9 °C at 1400 °C. For Type B at 600 °C, ASTM E230/E230M-23a gives ±3.0 °C Standard and ±1.5 °C Special. Check the edition on the order before using a chart with an 870 °C lower boundary. [2][4]
# field|Choosing a grade for the job
For a 100 °C water bath with a ±1 °C total requirement, IEC Class 1 Type T allows ±0.5 °C at that point. Type K of the same class allows ±1.5 °C. The Type T option leaves room for other contributions. Confirm probe compatibility and immersion, then verify the assembled loop against a calibrated reference.
|What to specify|Example for an 800 °C furnace
|Sensor|Type K, IEC 60584-1:2013 Class 1, intended service 400–800 °C
|Calibration|Request 400, 600 and 800 °C points with errors, expanded uncertainty U and coverage factor k
|Acceptance|Agree on a decision rule and identify whether it applies to the probe or the complete loop
|Installation|Record insertion depth, sheath, extension wire, reference junction and instrument channel
These are example purchasing details. Check the {thermocouple-protection-tubes#limits|protection tube ratings} and the limits of the complete assembly and plan {thermocouple-calibration|recalibration} according to exposure and historical drift.
# faq|Frequently asked questions
? Is ASTM Special interchangeable with IEC Class 1?
For Type K at 300 °C the limits are ±1.2 °C and ±1.5 °C respectively. Even where the numbers coincide, the applicable ranges and purchasing requirements can differ. Use the designation on the contract.
? Can calibration improve thermocouple accuracy?
A traceable calibration can identify a bias. Applying an appropriate correction can reduce that bias at the calibrated point. Check the sign, uncertainty, stability and any interpolation before using the correction elsewhere. [7]
? Why does a Class 1 probe disagree with the display?
Check the configured input type, extension cable polarity, terminal temperature and immersion depth. Compare the readout with a suitable simulator and the probe with a reference. See {thermocouple-measurement-errors|thermocouple measurement errors} for separate tests.
? Can I use these tolerances for extension cable?
ASTM E230/E230M assigns separate tables to thermocouples, extension wire and compensating extension wire. Look up the cable designation and the temperature limits at its ends. [3]
# evidence|Data and verification notes
The IEC record identifies edition 3.0 of IEC 60584-1:2013. The numerical limits for its Table 12 were cross-checked using BIPM’s Table 2. For ASTM E230/E230M-23a the sources are the ASTM scope and the public Table 1 preview with its notes. This summary covers eight types. Use the controlled edition specified by the contract for formal acceptance. [1][2][3][4]
A · Changhui Instrument, 热电偶误差计算方法及实例, Example 1, pp. 1–2. The reported means and rounded sensitivities are retained. The NIST Type K table confirms 33.275 mV at 800 °C. [5]
B · 热电偶测量结果不确定度评定1, §4.1, Table 4-1. C · 热电偶不确定度评定实例, §3.1.1. Statistics were recalculated from the printed values. These third-party examples have no independently verified calibration certificates. The CSV contains the reported numerical observations used here. All modified readings and uncertainty scenarios are illustrative.`,
`# calculator|热电偶允许误差计算器
先看采购单或证书上的分度号和等级，再输入测量端的参考温度。图中纵轴表示允差带的半宽。例如图上读到 3.2 °C，对应的允许偏差范围为 −3.2 至 +3.2 °C。选中任一等级即可突出对应曲线。[1][2][3][4]
!acc-main
# type-k|K 型热电偶为什么有四个限值？
假设水浴温度为 100 °C。乘以 0.4% 只能得到 0.4 °C。IEC 1 级还规定了 1.5 °C 的固定项，两项中取较大值，因此此时应填 ±1.5 °C。直到 375 °C，比例项才追上固定项。ASTM 特殊允差的固定项为 1.1 °C，交点提前到了 275 °C。
= K 型 · IEC 1 级 · L = max(1.5, 0.004 × |t|) °C，−40 ≤ t ≤ 1000 °C
|K 型温度|IEC 1 级|IEC 2 级|ASTM 特殊|ASTM 标准
|100 °C|±1.50|±2.50|±1.10|±2.20
|300 °C|±1.50|±2.50|±1.20|±2.25
|400 °C|±1.60|±3.00|±1.60|±3.00
|800 °C|±3.20|±6.00|±3.20|±6.00
|1100 °C|—|±8.25|±4.40|±8.25
表内偏差单位均为 °C。看最后一行，1100 °C 时仪表仍可显示温度，但 K 型已超出 IEC 1 级适用温区。把 0.004 × 1100 算成 4.4 °C，再把它填进 1 级检验栏，会给这个测点加上一项标准未规定的限值。
再看 300 °C 这一行。同一支 K 型热电偶若偏高 1.35 °C，按 IEC 1 级比较，在限值内，按 ASTM 特殊允差比较，则已超出限值。这也是为什么要在检验前确定验收依据。
比例项按摄氏温度计算，与变送器量程跨度无关。输入 1472 °F 时，先把温度换成 800 °C。得到 ±3.2 °C 后，温差只需乘以 1.8，结果为 ±5.76 °F。换算温差时不加 32。计算器切换到 °F 后也按这个顺序计算。
# comparison|800 °C 校准实例：别漏掉炉温修正
一支 K 型热电偶在炉内测得的平均热电势为 33.364 mV。以 0 °C 为参比端，查 NIST 分度表，800 °C 对应 33.275 mV。两者相差 89 μV。按案例取局部灵敏度 41 μV/°C，直接相除，示值看起来偏高 2.17 °C。[5]
同一均温块内还有一支标准 S 型热电偶。它在 800 °C 的证书值是 7.347 mV，现场平均读数却只有 7.339 mV。按案例取 11 μV/°C，差值 8 μV 表明测量位置比设定温度低约 0.73 °C。被校偶在偏冷的炉子里已经读高了，以实际温度为基准，正误差还要再增加。
= 示值误差 ≈ (33.364 − 33.275) / 0.041 + (7.347 − 7.339) / 0.011 = +2.898 °C
!acc-case
点击“试算 33.380 mV”，再取消并重新勾选“计入炉温修正”。这组模拟读数的误差从 +2.56 °C 变成 +3.29 °C，跨过了 +3.20 °C 的上限。输入框的范围只用于限制本例的局部近似。换到其他温度点，应重新查相应的标准偶证书值和两支偶的局部灵敏度。
本文把示值减去参考值定义为示值误差。因此原例读数偏高约 2.90 °C，对应的示值修正值为 −2.90 °C。保留三位小数是为了方便复算。原始灵敏度已经取整，不能由此推断测量精确到 0.001 °C。
这个算法假设两个测量端处在相同温度，且两路热电势都已折算到 0 °C 参比端。若仪表已完成{cold-junction-compensation|冷端补偿}，重复加上冷端热电势会引入新的偏差。
# uncertainty|偏高 2.90 °C，能判合格吗？
原例的误差绝对值距限值约 0.302 °C。若事先约定直接比较测得值和限值，这一点落在允差带内。若验收还要求考虑测量不确定度，就要看双方约定的判定规则。[6]
= 一种留出保护带的规则：仅当 |示值误差| + U ≤ L 时接收
假设扩展不确定度 U 为 0.20 °C，两项相加得 3.098 °C，满足这条规则。若 U 为 0.40 °C，结果变为 3.298 °C，已不满足这条接收条件。此时该如何报告，要按约定规则处理。这两个 U 都是演示值，800 °C 案例没有提供本次校准的 U。
单点满足限值也不能证明整个温区都符合该等级。若工艺要求整条回路误差不超过 ±2 °C，单凭传感器在 800 °C 处的 ±3.2 °C 允差无法作出保证。还要分别核查补偿导线、冷端、仪表和安装条件。
# repeatability|22 个实测数值能说明什么？
第一份记录采用管式炉、金属均温块、标准 S 型热电偶和 0 °C 参比端。400 °C 和 600 °C 各有 6 组独立测量，每组记录的是 4 次读数的平均值。另一份资料在 1000 °C 对一支Ⅱ级 K 型热电偶做了 10 次单独测量。
!acc-scatter
|温度|数据口径|均值（mV）|极差（μV）|样本标准差（μV）
|400 °C|6 组均值|16.38983|5|1.94
|600 °C|6 组均值|24.93483|11|3.92
|1000 °C|10 次读数|41.32230|5|1.70
以 600 °C 为例，6 组均值从 24.929 到 24.940 mV。按 n−1 作分母计算样本方差，开方后得到样本标准差 s ≈ 3.92 μV。如果最终使用这 6 组的平均值，重复性引入的标准不确定度分量为 s/√6，约 1.60 μV。标准偶校准、温场不均等其他分量还没算进去。[7]
设想每次读数都偏高 20 μV，均值也会随之增加 20 μV。图上每个点到均值的距离却完全不变。这解释了为什么读数很稳定，仍可能存在明显的系统偏差。
这些记录缺少足以还原各测点示值误差的配套证书数据。根据各批读数的分散程度，无法推算同一支偶的{type-k-vs-type-n-thermocouple-drift|长期漂移}，也不能把 1000 °C 的单次读数与 600 °C 的组均值直接比较，得出哪支偶更准的结论。
# tables|八种热电偶的 IEC 与 ASTM 允差表
每格上行为适用温区，下行为限值 L，单位均为 °C。实际允许偏差写成 ±L。t 为摄氏温度，|t| 表示绝对值，max 表示取较大值。“—”表示未列此组合。表中给出新热电偶在规定条件下的初始允差，使用后的漂移需另外评估。[1][2][3][4]
!acc-tables
低温订货时要写明负温范围。以 −100 °C 为例，K 型 IEC 3 级为 ±2.5 °C，ASTM 标准允差为 ±2.2 °C。正温等级不能自动保证低温性能。ASTM 表 1 注释仅将 E、T 型负温特殊允差建议值用于供需双方协商，计算器不将其列作正式限值。N 型在该表中没有负温限值。[2][4]
上表 E 型为常规结构。若采用 ASTM E608/E608M 或 E585/E585M 所述的矿物绝缘金属护套结构，ASTM 标准允差在 0 至 870 °C 取 max(2.2, 0.0075 × |t|)，在 −200 至 0 °C 取 max(2.2, 0.02 × |t|)。选择 E 型后，勾选 MIMS 即可切换。[4]
R、S 型 IEC 1 级在 0 至 1100 °C 保持 ±1 °C，到了 1400 °C 为 ±1.9 °C。B 型按 ASTM E230/E230M-23a，在 600 °C 处的标准允差为 ±3.0 °C，特殊允差为 ±1.5 °C。若手头资料把下限列为 870 °C，请先核对采购合同采用的版本。[2][4]
# field|怎么把精度要求写进采购单？
假设要测 100 °C 水浴，整套系统的目标是 ±1 °C。IEC 1 级 T 型在该点的允差为 ±0.5 °C，同等级 K 型为 ±1.5 °C。选 T 型能为其他误差来源留出余地。确认介质相容性、浸入深度后，还需要用校准过的参考温度计核查整条回路。
|采购项目|800 °C 电炉示例
|传感器|K 型，IEC 60584-1:2013 1 级，工作区间 400 至 800 °C
|校准要求|指定 400、600、800 °C 三点，报告示值误差、扩展不确定度 U 和包含因子 k
|验收范围|确认验收对象是探头还是整条回路，并书面约定判定规则
|安装记录|记录插入深度、护套、补偿导线、冷端位置和仪表通道
上述温度点仅供示范。实际订货还要核对组件耐温、介质和{thermocouple-protection-tubes#limits|保护管常用温度及最高温度}，结合高温暴露时间及历史漂移安排{thermocouple-calibration|复校}。
# faq|常见问题
? IEC 1 级和 ASTM 特殊允差可以互换吗？
以 300 °C 的 K 型为例，前者为 ±1.5 °C，后者为 ±1.2 °C。即使某个温度点数值相同，适用温区和订货条件也可能不同。按合同指定的标准和等级验收。
? 校准能提高热电偶的测量准确度吗？
校准可以找出特定条件下的偏差。合理应用修正值能减小该点的系统偏差。推广到其他温度前，要检查正负号、不确定度、稳定性和插值依据。[7]
? 为什么用了 1 级探头，现场读数仍与参考温度不符？
先检查仪表分度号、补偿导线极性、接线端温度和插入深度。用合适的信号模拟器检查仪表，再用参考温度计比对探头。具体步骤见{thermocouple-measurement-errors|热电偶测温误差排查}。
? 补偿导线也可以用本文的允差吗？
ASTM E230/E230M 分别列出热电偶、延长导线和补偿导线的允差。查电缆时要按导线型号及两端温度另选对应的表格。[3]
# evidence|资料来源与核对范围
IEC 60584-1:2013 的版本和范围查自 IEC 官方目录，表 12 的允差数值依据国际计量局 BIPM 指南表 2 交叉核对。ASTM E230/E230M-23a 查阅了 ASTM 官方范围说明及公开预览中的表 1 和脚注。本文整理其中八种常用分度号。正式验收请核对合同指定版本的标准原文。[1][2][3][4]
资料 A 为昌晖仪表《热电偶误差计算方法及实例》第 1 至 2 页实例 1。复算沿用原文的热电势均值和取整后的灵敏度。另用 NIST 分度表核对了 K 型在 800 °C 时的 33.275 mV。[5]
资料 B 为《热电偶测量结果不确定度评定1》第 4.1 节表 4-1。资料 C 为《热电偶不确定度评定实例》第 3.1.1 节。图表从第三方记录列出的数值重新计算，未独立核验原始校准证书。CSV 保留了这两份记录中用于绘图的数值。修改后的读数与假设不确定度仅供演示。`]
}