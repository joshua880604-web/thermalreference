// Model-specific figures are tied to the documents cited in each article.
export const applications=[
{
 slug:'immersion-heater-with-temperature-control',subject:1,kind:0,published:'2026-12-17',visual:'temperatureWindow',
 refs:['PL','LV','omron'],tool:'calculators#temperature-band',
 tags:'immersion heater with temperature control thermostat adjustable digital controller tank water heater overshoot tolerance band immersion heater with thermostat 浸入式加热器 温度控制 温控器 恒温器 温度偏差',
 title:['Immersion heater with temperature control: thermostat or PID?','带温控的浸入式加热器，选恒温器还是 PID？'],
 intro:['Start with the allowed temperature range at the point of use. A built-in thermostat may be adequate for a well-mixed holding tank. For a tight range or a changing load, compare a separate probe and controller using readings at the work location.','先确定用液位置允许的温度范围。混合均匀、只需保温的槽体可以先评估内置恒温器。若允许范围窄或负载常变，可对比独立探头配温控器的方案，用工作位置的读数验收。'],
 body:[`# selection|What does the controller measure?
A bulb in a {screw-plug-immersion-heater|screw-plug heater} senses conditions near its well. A cold inlet on the opposite side can change the outlet temperature before that bulb responds. Ask where the sensing point sits relative to the heater, return flow and outlet. [1]
|Requirement|Candidate|Evidence to request
|Simple holding duty|Integral thermostat|Switching differential and a complete cycle at the outlet
|Changing demand|Remote probe and {pid-temperature-controller|PID control}|Recovery time and peak deviation after a load change
|Minimum liquid coverage|Separate level protection|Minimum permitted operating level and response on loss of liquid
A thermostat switches at thresholds. A PID controller can vary the average heat input as the error changes. Neither choice corrects a stagnant pocket of liquid. Compare the {pid-vs-on-off|control actions} under the same load. [3]
# readings|Can a 1.9 °C swing exceed a 2 °C window?
Yes. Suppose the required temperature is 60 ± 1 °C. After warm-up, a calibrated outlet probe records 59.4 to 61.3 °C over a full cycle. The span is 1.9 °C, yet the peak is 0.3 °C above the upper limit.
@ temperatureWindow|The shaded band runs from 59 to 61 °C. The orange segment shows the part of the observed range above 61 °C.
! temperature-band
Keep the probe location, sampling interval and observation period with the result. A short recording can miss an overshoot. If the margin is close to the measurement uncertainty, review the decision rule before accepting the run.
# protection|Which controls belong on the specification?
List normal control, independent overtemperature protection and low-liquid protection separately. Chromalox assigns the integral thermostat of its PD407 screw-plug series to normal control only. Have a qualified designer verify the protective devices and switching ratings for the complete system. [2]
# faq|Common questions
? Is the thermostat differential the same as the tank swing?
No. The differential describes switching at the sensor. Stored heat can keep warming the liquid after the switch opens.
? Would a larger heater improve control?
It can shorten recovery but may increase overshoot. Check the {immersion-heater-sizing|heat-up and holding loads} separately.
? Can I average two probes to check the limit?
An average can hide a hot location. Check the required limits at each specified point and compare simultaneous readings for gradients.`,
`# selection|温控器测到的是哪里的温度？
{screw-plug-immersion-heater|螺纹式加热器}的感温包反映套管附近的温度。若冷液从槽体另一侧进入，出口温度可能先变，感温包稍后才有反应。选型时要问清测点相对发热管、回流口与出液口的位置。[1]
|需求|可评估方案|应索取的资料
|简单保温|内置恒温器|开关回差与出口完整周期的温度记录
|负载变化|远置探头与 {pid-temperature-controller|PID 温控器}|负载变化后的恢复时间和最大偏差
|发热段需保持浸没|独立液位保护|最低允许工作液位与缺液时的保护动作
恒温器在阈值处通断，PID 可随偏差变化调整平均热输入。两者都无法消除液体滞流区。应在相同负载下比较{pid-vs-on-off|两种控制方式}。[3]
# readings|温度只波动 1.9 °C，也会超出宽度为 2 °C 的窗口吗？
会。假设要求为 60 ± 1 °C。升温完成后，经校准的出口探头在一个完整周期中读到 59.4 至 61.3 °C。最高与最低只差 1.9 °C，最高值却已超出上限 0.3 °C。
@ temperatureWindow|底色为 59 至 61 °C 的允许范围。橙色段标出观测范围内超过 61 °C 的部分。
! temperature-band
记录结果时应写明探头位置、采样间隔和观察时段。记录过短可能漏掉超调。若剩余裕量接近测量不确定度，验收前应复核判定规则。
# protection|技术规格书要列出哪些控制功能？
分别列出正常调节、独立超温保护和低液位保护。Chromalox 的 PD407 螺纹式加热器说明书明确内置恒温器仅用于正常温控。应由合格设计人员核实整套系统的保护装置与开关额定参数。[2]
# faq|常见问题
? 恒温器回差就是槽温波动幅度吗？
回差描述测点的通断阈值之差。断开后，元件余热仍可能让液温继续上升。
? 提高加热功率能改善温控吗？
可能缩短恢复时间，也可能加大超调。应分别核算{immersion-heater-sizing|升温负荷与保温负荷}。
? 可以取两个探头的平均值判断是否超限吗？
平均值可能掩盖局部过热。应分别核对指定位置的温度限值，再对比同一时刻的读数判断温度梯度。`]
},
{
 slug:'laboratory-immersion-heater',subject:1,kind:0,published:'2026-12-17',visual:'bathFill',
 refs:['JCO','JCD','OT'],tool:'calculators#bath-level',
 tags:'laboratory immersion heater water bath immersion circulator clamp recirculator bath level volume displacement temperature uniformity 实验室 浸入式加热器 循环恒温器 水浴槽 排液量',
 title:['Laboratory immersion heater or circulating water bath?','实验室浸入式加热器与循环恒温水浴怎么选？'],
 intro:['For a bath that only needs heat, check whether an immersion element and existing mixing system meet the requirement. For a uniform working zone, compare circulators with the rack installed. For a remote jacket, confirm that the pump supports an external circuit.','浴槽已有搅拌系统时，先核对单独的浸入式元件能否满足加热需求。要求工作区温度均匀时，装上支架再比较循环恒温器。要给外部夹套供液，还须确认泵能接外循环。'],
 body:[`# models|Three layouts for different jobs
|Layout|Where fluid moves|Check before choosing
|{over-the-side-immersion-heater|Over-the-side element}|Natural convection or existing mixer|Approved bath fluid and minimum coverage [3]
|Internal circulator|Within the bath|Rack clearance and flow around the load [1]
|External circulation|Through a connected jacket|Pump curve at the actual circuit resistance and compatible hoses [2]
JULABO lists the CORIO C for internal applications up to 30 L with a minimum bath vessel depth of 15 cm. Its CORIO CD supports external circulation with an optional pump set. Vessel depth, liquid level and space available for the load are three separate checks. [1][2]
# level|How much does a rack raise the water?
With the circulator already installed, suppose the unobstructed area at the surface is 300 × 200 mm. The water starts 40 mm below the rim. A fully submerged load displaces 1.2 L, or 1,200,000 mm³. The water rises 20 mm, leaving 20 mm to the rim.
@ bathFill|The same bath before and after loading. The example uses a constant free surface area and ignores thermal expansion.
! bath-level
Use the submerged volume that actually excludes water. An open rack fills with water. Counting its entire outer envelope can greatly overstate the rise. If the cross section changes with height, use a measured volume-to-level curve. Confirm the low mark after removal and the high mark under the hottest loaded condition.
# stability|What does ±0.03 °C tell me?
JULABO lists ±0.03 °C temperature stability for the CORIO C. This figure alone cannot tell you how far a corner of a crowded bath differs from the center. Log readings at a fixed point over time, then compare calibrated probes across the loaded work zone. Keep both results. [1]
# faq|Common questions
? Can a heater hold a bath close to room temperature?
Check the cooling requirement. JULABO specifies additional cooling for applications near or below ambient on this model. [1]
? Can the pump feed a second vessel?
Check for an external circuit option and a suitable pressure and flow curve. A pump for internal mixing alone does not establish that capability. [2]
? Does enough freeboard prove the heater is covered?
No. A vessel can have ample room at the top and too little liquid at the element. Verify both operating level marks on the selected equipment.`,
`# models|三种布置分别适合什么任务？
|布置|液体流向|选型前核对
|{over-the-side-immersion-heater|槽边挂入式元件}|自然对流或已有搅拌|允许的浴液和最小浸没深度 [3]
|内循环恒温器|槽内循环|支架间隙和工件周围流路 [1]
|外循环恒温器|流经外接夹套|实际管路阻力下的泵曲线与软管相容性 [2]
JULABO 的 CORIO C 用于内循环，浴槽最大装液量为 30 L，槽体最浅为 15 cm。CORIO CD 配选装泵组件后可接外循环。槽深、工作液位和工件可用空间要分开核对。[1][2]
# level|放入支架和工件后水位升高多少？
假定循环器已装好，水面有效面积为 300 × 200 mm，初始液面距槽沿 40 mm。完全浸入的工件与支架排开 1.2 L 水，即 1,200,000 mm³。液位上升 20 mm，剩余空高为 20 mm。
@ bathFill|同一浴槽放入工件前后的水位。示例假设自由液面面积恒定，忽略热膨胀。
! bath-level
按实际阻挡水进入的浸没体积计算。开放式支架内部能进水，按外廓体积计算会高估液位升幅。截面积随高度变化时，应使用实测容积与液位曲线。取出工件后要核对下限，满载且温度最高时核对上限。
# stability|±0.03 °C 能说明什么？
JULABO 列出 CORIO C 的温度稳定性为 ±0.03 °C。单凭这项指标，无法推算满载浴槽角落与中心相差多少。先记录固定位置随时间变化的读数，再用经校准的探头比较满载工作区各测点，分别保留两组结果。[1]
# faq|常见问题
? 加热器能让水浴保持在室温附近吗？
要评估冷却需求。该型号用于接近或低于环境温度的场合时，厂家要求配合冷却装置。[1]
? 循环泵可以向另一个容器供液吗？
要确认外循环选件和适用的压力流量曲线。仅有槽内搅拌功能无法证明可以外接。[2]
? 空高足够就说明加热器已浸没吗？
槽沿以下可能还有很大空间，发热段却浸没不足。应分别核对所选设备的上下液位标记。`]
},
{
 slug:'ibc-tote-immersion-heater',subject:1,kind:1,published:'2026-12-17',visual:'toteHeat',
 refs:['BTI','BIM','BIC','BWR','Q'],tool:'calculators#drum-time',
 tags:'IBC tote immersion heater 275 gallon 330 gallon tank blanket IBC container heating wrap low level time IBC 吨桶 加热器 集装桶 包覆式加热毯 升温时间',
 title:['IBC tote immersion heaters and wrap-around heaters','IBC 吨桶浸入式加热器与包覆式加热毯怎么选？'],
 intro:['An IBC immersion heater needs a clear insertion path and enough liquid over the heated section throughout withdrawal of product. A wrap transfers heat through the wall and avoids contact with the contents. Check the liner temperature limit and the actual fill in either case.','IBC 吨桶浸入式加热器需要足够的装入空间，放料期间也必须保证发热段有足够液体覆盖。包覆式加热毯隔着桶壁传热，无需接触物料。两种方式都应核对内胆温度限值和实际装液量。'],
 body:[`# fit|Will the heater fit through the lid?
Check the opening, the path the heater follows during insertion and the clearance to the floor and walls. For example, BriskHeat lists an immersion length of 31.75 in from the adapter and a 19 in foot on the TTI design. A vertical depth measurement alone misses the horizontal reach. [1][2]
@ toteHeat|The orange line marks the heat source. The immersion design needs internal clearance. The wrap needs a compatible container and a suitable heated zone at the lowest fill. [2][4]
|Check|Immersion|Wrap-around
|Material|Sheath, wells, plug and seals|Liner, cage and wall temperature
|Falling level|Required submergence and sensing points|Permitted zones at each fill height
|Temperature check|Representative liquid away from the foot|Liquid near the wall and in the center
The TTI web specification and instruction manual list a 2 in NPT bushing. The linked catalog sheet says 2 in NPS. Ask for a current assembly drawing with thread form, adapter and seal for the exact part number before ordering. The web specification also lists a 5 to 50 °C setpoint range separately from a 75 °C temperature rating. [1][2][3]
# time|How long would 800 L take to warm?
Assume 800 L of well-mixed liquid at 1 kg/L with a specific heat of 4.18 kJ/(kg·K). Raising it 15 °C takes 50,160 kJ. With 1.5 kW average input and 0.25 kW average losses, the liquid receives 1.25 kJ/s. That gives 40,128 seconds, or about 11 hours 9 minutes. [5]
Select the 800 L example below. Reset returns to the smaller {drum-heater|drum example}. Both estimates exclude container heat capacity and phase changes.
! drum-time
# limits|What changes as the tote empties?
Obtain the required coverage and sensor position from the exact model manual. BriskHeat specifies clearance from the walls and floor and excludes flammable liquids for the cited unit. For the two-zone wrap, confirm which zones may operate at the lowest fill. Check mixing and local wall temperature before using a bulk estimate for a viscous liquid. [2][4]
# faq|Common questions
? Does a 275-gallon label give the heating time?
No. Use the measured batch volume and its actual fluid properties. Container capacity only describes a size class.
? Can I heat a sealed tote with an external wrap?
A wrap avoids a heater opening. It does not establish that sealed heating is permissible. Obtain the container supplier’s temperature, expansion and venting requirements.
? Will twice the electrical rating halve the time?
Only doubling the average net power delivered to the same liquid would halve this estimate. Heat losses and controller cycling change that power.`,
`# fit|加热器能从桶盖装进去吗？
要核对开口、插入时经过的空间，以及与桶底和侧壁的间距。例如 BriskHeat 的 TTI 设计从适配器算起浸入长度为 31.75 英寸，底部横段长 19 英寸。只量垂直深度会漏掉横向空间。[1][2]
@ toteHeat|橙色线标示热源。浸入式要留出桶内空间，包覆式要确认容器相容性以及最低液位下允许使用的发热区。[2][4]
|核对项|浸入式|包覆式
|材料|护套、测温套管、螺塞和密封件|内胆、外框和桶壁允许温度
|液位下降|所需覆盖深度和测点位置|各液位允许开启的区域
|测温点|远离底部横段的代表性液体|近壁液体与桶中心
TTI 产品页和使用说明书列的是 2 英寸 NPT 衬套，所附目录却写着 2 英寸 NPS。订货前请按具体料号索取现行装配图，核对螺纹形式、适配器与密封方式。网页还分别列出 5 至 50 °C 的设定范围和 75 °C 的温度额定值，不能把后者当成可设上限。[1][2][3]
# time|加热 800 L 液体需要多久？
假设实际装有 800 L 混合均匀的液体，密度为 1 kg/L，比热容为 4.18 kJ/(kg·K)。升温 15 °C 需要 50,160 kJ。平均输入 1.5 kW，平均散热 0.25 kW，每秒净吸热 1.25 kJ。需要 40,128 秒，约 11 小时 9 分钟。[5]
点击下方按钮代入 800 L 算例。重置后恢复为较小的{drum-heater|桶加热算例}。两者均忽略容器吸热与相变。
! drum-time
# limits|放料时还要复核什么？
从具体型号的说明书确认最低浸没要求和测点位置。所引 BriskHeat 型号要求与桶壁和桶底保持间距，禁止用于易燃液体。使用双区加热毯时，应确认最低液位下允许开启哪些区域。对于黏稠物料，采用整体升温估算前还要核对混合状况和局部壁温。[2][4]
# faq|常见问题
? 看桶上写着 275 加仑就能计算加热时间吗？
容量标签只说明容器规格。计算应采用实际批量和物料物性。
? 用外包加热毯就能给密闭吨桶加热吗？
加热毯无需开加热器安装孔。能否密闭加热仍需向容器供应商核实温度、膨胀空间和通气要求。
? 电功率翻倍，时间就减半吗？
同一批液体获得的平均净功率翻倍时，估算时间才会减半。散热和温控器通断都会改变净功率。`]
},
{
 slug:'metric-cartridge-heater',subject:1,kind:1,published:'2026-12-17',visual:'metricLimits',
 refs:['MET','FIT','CA'],tool:'calculators#cartridge-fit',
 tags:'metric cartridge heater dimensions 6.5 8 10 12.5 16 20 mm diameter chart clearance bore inch substitute drawing metric tolerance 公制 单头加热管 加热棒 棒径 尺寸表 英制替换',
 title:['Metric cartridge heater sizes and actual diameter chart','公制加热棒尺寸表与实际外径上下限'],
 intro:['A nominal 8 mm cartridge may measure 7.92 mm at the heated sheath. Use the series drawing to find both diameter limits before comparing an inch replacement or specifying a bore. The table below covers six sizes from one metric series.','标称 8 mm 的加热棒，发热段护套外径可能为 7.92 mm。比较英制替代件或确定孔径前，先按系列图纸查出外径上下限。下表列出一个公制系列的六档尺寸。'],
 body:[`# chart|What diameter goes into the fit calculation?
Tempco’s metric Hi-Density dimensional table gives a tolerance of ±0.05 mm on the listed actual diameter. The last two columns apply that tolerance. Use the rod diameter along the heated section. The ends may be smaller. [1][2]
|Nominal mm|Listed mm|Minimum mm|Maximum mm
|6.5|6.43|6.38|6.48
|8|7.92|7.87|7.97
|10|9.93|9.88|9.98
|12.5|12.42|12.37|12.47
|16|15.93|15.88|15.98
|20|19.91|19.86|19.96
# compare|Can a 5/16 inch cartridge replace an 8 mm one?
Exactly 5/16 inch converts to 7.9375 mm. That nominal value falls within the metric diameter range, but it gives neither limit of the replacement part. Request the inch drawing and convert its actual limits as in the {miniature-cartridge-heater|miniature size example}.
@ metricLimits|The metric range spans 7.87 to 7.97 mm. The marker is a nominal inch conversion. The inch part’s tolerances remain unknown.
For an illustrative 8.00 to 8.02 mm bore, the tightest combination gives 8.00 − 7.97 = 0.03 mm. The loosest gives 8.02 − 7.87 = 0.15 mm. Select the 8 mm example below. Reset restores the {cartridge-heater-mounting|10 mm mounting example}.
! cartridge-fit
# drawing|Why do two 10 mm examples disagree?
The dimensional table gives 9.93 ± 0.05 mm. A separate fit example uses 9.95 ± 0.03 mm. Both allow 9.98 mm at the top end, but the lower limits differ by 0.04 mm. In the same 10.02 mm maximum bore, that changes the largest clearance from 0.14 to 0.10 mm. Use the current part drawing for purchase and inspection. [1][2]
# faq|Common questions
? Is a positive clearance enough to approve the heater?
Check the largest clearance against the maker’s {cartridge-heater-watt-density|surface loading} limits at the working block temperature. Installation clearance alone cannot confirm heat transfer. [2]
? Can I specify the nominal length as heated length?
Check the end construction. The sheath includes unheated sections, and their lengths depend on the termination. [1]
? What else should a replacement drawing show?
Include lead exit, length tolerance, straightness, rated voltage and watts, plus room for removal. Confirm the sensor location if fitted. [1][3]`,
`# chart|核算配合时用哪个直径？
Tempco 的公制 Hi-Density 尺寸表对所列实际外径给出 ±0.05 mm 公差。后两列按此计算。测量时取发热段的棒径，端部可能更细。[1][2]
|标称 mm|目录实际外径 mm|下限 mm|上限 mm
|6.5|6.43|6.38|6.48
|8|7.92|7.87|7.97
|10|9.93|9.88|9.98
|12.5|12.42|12.37|12.47
|16|15.93|15.88|15.98
|20|19.91|19.86|19.96
# compare|5/16 英寸能替代 8 mm 加热棒吗？
5/16 英寸精确换算为 7.9375 mm。该标称值落在公制棒径范围内，但替代件的两个极限尺寸仍然未知。应索取英制图纸，按{miniature-cartridge-heater|微型规格算例}换算实际上下限。
@ metricLimits|公制棒径范围为 7.87 至 7.97 mm。图中标记仅代表英制标称值换算结果，未给出英制零件公差。
假设孔径为 8.00 至 8.02 mm，最紧组合为 8.00 − 7.97 = 0.03 mm，最松组合为 8.02 − 7.87 = 0.15 mm。点击下方按钮代入 8 mm 算例。重置后恢复为{cartridge-heater-mounting|10 mm 安装算例}。
! cartridge-fit
# drawing|为什么两个 10 mm 算例的棒径不同？
尺寸表列出 9.93 ± 0.05 mm，另一份配合示例采用 9.95 ± 0.03 mm。两者上限均为 9.98 mm，下限却相差 0.04 mm。同样放在最大直径 10.02 mm 的孔中，最大间隙会从 0.14 变成 0.10 mm。采购与验收应以当前料号图纸为准。[1][2]
# faq|常见问题
? 只要间隙为正就能批准使用吗？
还要按金属块工作温度，将最大间隙与厂家的{cartridge-heater-watt-density|表面负荷}曲线对照。仅有装配空间无法确认传热能力。[2]
? 可以把公称长度当成发热长度吗？
要核对端部结构。护套包括不发热区，其长度随引出方式而变化。[1]
? 替代件图纸还应列出什么？
标明出线方式、长度公差、直线度、额定电压与功率，并留出抽出空间。若带传感器，还应核对测点位置。[1][3]`]
}
]
