export const industrialGuides=[
{
 slug:'industrial-immersion-heater',subject:1,kind:0,published:'2026-12-17',visual:'stageLoad',
 refs:['FL','LV','CR','LOCK'],tool:'calculators#heater-stages',
 tags:'industrial immersion heater selection RFQ three phase staged heater load bank tank full load amps kW 480V 工业浸入式加热器 三相 分级 电流 询价',
 title:['Industrial immersion heaters: specifying power stages and line current','工业浸入式加热器怎样分级并核对线电流？'],
 intro:['Two 36 kW immersion heaters can draw the same full-load current and behave differently near the setpoint. Ask for the power and phase balance of each independently switched group. Compare the smallest step with the tank’s holding demand.','两台 36 kW 浸入式加热器的满载电流可以相同，接近设定温度时的表现却可能不同。应索取每个独立投切组的功率和三相负载分配，再将最小功率级与水箱保温需求比较。'],
 body:[`# stages|How many power stages does the process need?
Start with the {immersion-heater-sizing|heat-up and holding loads}. Suppose a tank needs 36 kW for warm-up but loses just 6 kW at its target temperature. Compare these two proposals at the rated supply.
|Proposal|Available steady steps|At a 6 kW holding load
|Three equal 12 kW banks|0, 12, 24, 36 kW|One bank at 50% duty on average
|Six equal 6 kW banks|0 to 36 kW in 6 kW steps|One bank continuously on
This ideal comparison assumes constant losses. The first proposal needs a switching device rated for the chosen cycling pattern. The second provides a smaller step with more independent circuits. A bundle of six tubes might have only one control input. Ask for the stage schedule and a drawing of which tubes heat at each step.
# current|What current does a 36 kW heater draw at 480 V?
For a balanced three-phase resistive load at full conduction, divide total active watts by √3 times the line-to-line RMS voltage. Use the power actually available at that voltage. [3]
= I = 36,000 / (√3 × 480) = 43.30 A
@ stageLoad|Each 12 kW stage is independently balanced across all three phases. The indicated current flows in each supply line.
! heater-stages
Two banks on together draw 28.87 A per line. With one bank cycling at 50% duty, the line still carries 14.43 A during its full-on intervals. See the {pid-controller-for-heating-element|duty cycle example}. Do not size wiring or protection from average heating demand.
# quote|What should the supplier confirm?
|Review item|Request in the quotation
|Fluid and cleaning|Wetted materials, allowable sheath loading and deposit assumptions [1]
|Tank geometry|Lowest liquid level, heated length, nozzle clearance and withdrawal space [1][2]
|Electrical supply|Voltage, total rating, kW and line currents for every stage combination
|Fault response|Independent high limit, low-level shutdown and restart conditions
Check whether the active tubes remain immersed during pump-down. Operating only one stage may leave its tubes at full local {flanged-immersion-heater|surface loading}. Have qualified personnel review the electrical design and follow isolation and verification procedures before service. [2][4]
# faq|Common questions
? Can I divide total power by 480 V?
That would use a single-phase relation. For balanced three-phase resistance heating, include √3. [3]
? Does the calculator apply to unequal stages?
Only if the selected set can be represented by equal, individually balanced groups. Otherwise obtain the per-line currents for each switching state.
? Can a 50% duty command replace a second stage?
It may match average watts over a cycle. It changes the timing and possibly the location of heat input. Check temperature swing and switching life with the designer.`,
`# stages|工艺需要几级功率？
先分别计算{immersion-heater-sizing|升温与保温负荷}。假设水箱升温需要 36 kW，达到目标温度后只散失 6 kW。下面按额定供电比较两个方案。
|方案|可持续投入的功率|保温需要 6 kW 时
|三组，每组 12 kW|0、12、24、36 kW|一组平均占空比 50%
|六组，每组 6 kW|0 至 36 kW，每步 6 kW|一组持续接通
这个理想比较假定散热恒定。前者需确认开关器件能承受所选通断频率。后者调节步长更小，独立回路也更多。一个六管管束可能只有一路控制输入。应要求厂家列出各级功率，并在图上标明每一级投入时哪些管子发热。
# current|480 V、36 kW 的线电流是多少？
三相平衡纯电阻负载全导通时，用总有功功率（W）除以 √3 与线电压有效值的乘积。功率应取该电压下的实际可用值。[3]
= I = 36,000 / (√3 × 480) = 43.30 A
@ stageLoad|每个 12 kW 组自身都是三相平衡负载。图中电流是每根供电相线中的电流。
! heater-stages
两组同时接通时，线电流为 28.87 A。即使只用一组按 50% 占空比通断，接通期间线电流仍为 14.43 A。参阅{pid-controller-for-heating-element|占空比算例}。不能按平均热需求选导线和保护器件。
# quote|报价时要求厂家确认什么？
|核对项|报价单中要求列明
|介质与清洗|接液材质、允许护套面负荷、沉积物假设 [1]
|槽体几何|最低液位、发热长度、接管间隙和抽出空间 [1][2]
|供电|电压、总功率、各投切组合的功率与每相线电流
|故障响应|独立超温限制、低液位停热及复位条件
抽液期间也要确认发热段保持浸没。只投一级时，该组管子的局部{flanged-immersion-heater|表面负荷}仍可能达到满载值。电气设计交由具备资质的人员审核，检修前按规定隔离电源并验电。[2][4]
# faq|常见问题
? 总功率直接除以 480 V 可以吗？
这是单相纯电阻负载的算法。平衡三相电阻加热还需计入 √3。[3]
? 各级功率不同能用这个工具吗？
仅当选中的组合能等效为若干等功率且各自三相平衡的组时才适用。否则应取得每种投切状态的各相线电流。
? 50% 占空比可以代替增设一级吗？
一个周期内的平均功率可能相同，但输入热量的时序和位置可能改变。应与设计方核对温度波动和开关寿命。`]
},
{
 slug:'heating-element-coil',subject:1,kind:1,published:'2026-12-17',visual:'helixTurn',
 refs:['HEL','N80','H','COIL'],tool:'calculators#coil-length',
 tags:'heating element coil coil heating element wire length calculation helical resistance coil pitch outside diameter nichrome 电热丝 线圈 中径 节距 展开长度 螺旋',
 title:['Heating element coil length from diameter, pitch and turns','怎样用线圈外径、节距和圈数求电热丝展开长？'],
 intro:['Follow the center of the wire. Subtract one wire diameter from the coil outside diameter, then combine the circumference at that mean diameter with the axial advance per turn. Straight tails need a separate length entry in your resistance estimate.','计算长度要沿丝材中心线。线圈外径减去一个丝径得到中径，再将中径对应的圆周长和每圈轴向前进量合成。估算电阻时，直尾长度要另计。'],
 body:[`# dimensions|Which diameter belongs in the formula?
Use a dimensioned drawing of a single uniform round-wire helix. All measurements should describe the same temperature and state of stretch. A coil wound from a heater cable may contain a second, much smaller resistance winding. The outside cable dimensions cannot reveal the length of that inner wire. [3][4]
|Drawing dimension|Convert to centerline diameter D
|Outside diameter OD|D = OD − wire diameter
|Inside diameter ID|D = ID + wire diameter
|Diameter at the wire centerline|Use directly
Pitch p is axial advance per revolution. If two corresponding points ten full turns apart are 20 mm apart along the axis, p is 2 mm. A count of ten adjacent crests spans only nine intervals from the first crest to the last.
# length|Why is a turn longer than its circumference?
Unroll one revolution of the cylinder through the wire centerline. The resulting right triangle has a base of πD and a height of p. Its diagonal is the length of one turn. [1]
= L = N × √((πD)² + p²)
@ helixTurn|One turn with D = 8 mm and p = 2 mm. The vertical dimension is exaggerated to make the pitch visible.
! coil-length
For 8.5 mm OD and 0.5 mm wire, D is 8.0 mm. One turn takes 25.212 mm and 40 turns take about 1.0085 m. Using the OD as D gives 1.0711 m, an overestimate of about 6.2%.
# ohms|How does length affect the resistance estimate?
For 0.50 mm Nikrothal 80 wire, use the nominal 20 °C resistivity of 1.09 Ω·mm²/m. The winding alone is about 5.60 Ω. Two additional 50 mm tails of identical wire add about 0.56 Ω, making 6.15 Ω using unrounded values. [2]
Enter the combined length in the {nichrome-wire-resistance|wire resistance calculator}. If the tails are different leads or cold pins, model each with its own material and section. For operation at temperature, see {nichrome-heating-element|hot resistance and power}.
# faq|Common questions
? Can I use the axial length as the wire length?
No. Forty turns at 2 mm pitch advance 80 mm along the axis while using just over a metre of wire in this example.
? What about changing pitch or diameter?
Calculate each uniform section separately. For tapers, transitions and end loops, use the centerline length from the supplier’s drawing or CAD model.
? Does pitch greater than wire diameter prove the turns are safe?
No. This calculation gives a geometric length only. Hot movement, sag, support spacing, insulation and electrical clearances require separate review.`,
`# dimensions|公式里用哪个直径？
采用单层等节距圆丝螺旋的尺寸图。各尺寸应对应同一温度和拉伸状态。若外面看到的是加热电缆绕成的圈，电缆内部还可能有更细的发热丝绕组。仅凭外层电缆的尺寸无法推算内部丝长。[3][4]
|图纸标注|换算为中心线直径 D
|线圈外径 OD|D = OD − 丝径
|线圈内径 ID|D = ID + 丝径
|丝材中心线所在圆的直径|直接使用
节距 p 指绕一圈时沿轴向前进的距离。相隔十个整圈的两个对应点若相距 20 mm，节距就是 2 mm。若数的是相邻十个波峰，从首峰到末峰只有九个间隔。
# length|每圈丝长为什么大于圆周长？
沿丝材中心线所在的圆柱面展开一圈，得到底边为 πD、高为 p 的直角三角形。斜边就是一圈的丝长。[1]
= L = N × √((πD)² + p²)
@ helixTurn|一圈展开图，中径 8 mm、节距 2 mm。图中纵向放大以便辨认节距。
! coil-length
线圈外径 8.5 mm、丝径 0.5 mm，中径为 8.0 mm。每圈用丝约 25.212 mm，40 圈合计约 1.0085 m。若误用外径计算，会得到 1.0711 m，约偏高 6.2%。
# ohms|这段丝长对应多少电阻？
以直径 0.50 mm 的 Nikrothal 80 为例，20 °C 标称电阻率为 1.09 Ω·mm²/m。螺旋段约为 5.60 Ω。若另有两段各长 50 mm、材质和丝径相同的直尾，约增加 0.56 Ω，按未舍入数据计算总值约 6.15 Ω。[2]
可把总长代入{nichrome-wire-resistance|电阻丝阻值计算器}。若尾部换成其他引线或冷端引棒，需按各自材质和截面分段计算。工作状态另见{nichrome-heating-element|热态电阻与功率}。
# faq|常见问题
? 能把轴向长度当成丝长吗？
不能。例中节距 2 mm，40 圈沿轴向前进 80 mm，实际用丝却超过 1 米。
? 如果节距或直径变化呢？
各均匀段分别计算。锥形段、过渡段和端部弯环可按厂家图纸或 CAD 中的中心线长度计入。
? 节距大于丝径就能确认匝间安全吗？
不能。这里仅计算几何长度。热态变形、下垂、支撑间距、绝缘和电气间隙都需另行核查。`]
},
{
 slug:'stainless-steel-heating-element',subject:1,kind:0,published:'2026-12-17',visual:'scaleRing',
 refs:['SPH','SS304','SS316','TCSE','MITC','S'],tool:'calculators#scale-drop',
 tags:'stainless steel heating element immersion heater sheath 304 316 316L pitting chloride scale fouling temperature gradient 不锈钢加热管 点蚀 缝隙腐蚀 氯离子 水垢',
 title:['Stainless steel heating elements: checking the sheath grade and scale','不锈钢加热管怎样核对护套牌号与结垢温差？'],
 intro:['Check which component the stainless steel designation covers. The plug and the heated sheath can use different alloys. Then review both corrosion exposure and the temperature difference across any deposits on the tube.','先核对不锈钢牌号对应哪个零件。螺塞和发热管护套可能采用不同合金。选型还要分别评估腐蚀环境和管外沉积物引起的温差。'],
 body:[`# parts|Is the tube itself stainless steel?
One Tempco screw plug listing for oil service pairs a 304 stainless steel plug with Incoloy 800 elements. Looking only at the connection would identify the wrong sheath. Request a wetted-parts list for the exact model, including joints, seals and any sensor pocket. [1]
# chemistry|When does 316L offer an advantage over 304L?
Alleima describes its 3R12 tube as susceptible to pitting and crevice corrosion even in some low-chloride solutions. Its 3R60 tube contains about 2.6% molybdenum and has better resistance to these forms of attack than 304-type steels. These data concern specific tube grades. Confirm the finished heater construction with its maker. [2][3]
|Ask about|Why it changes the review
|Chloride range and pH|Routine fill water may differ from concentrated tank liquid
|Wash chemistry, temperature and dwell|Cleaning can expose the tube to a second operating environment
|Joints, crevices and deposits|Local conditions can differ from a bulk sample
Include startup, shutdown and cleaning in the {heater-sheath-materials|fluid profile}. A single chloride reading cannot establish service life. [6]
# deposit|How much temperature difference can a deposit create?
Mineral deposits can insulate an element and increase its internal temperature. To isolate one effect, assume steady radial conduction through a uniform cylindrical layer with constant conductivity k. Use heat flux q at the original metal radius r and radial deposit thickness t. [4][5]
= ΔT = q × r × ln(1 + t/r) / k
@ scaleRing|A 10 mm tube with 0.50 mm of scale on each side has an outside diameter of 11 mm. Heat flows from the metal through the deposit.
! scale-drop
Assume q = 4 W/cm² = 40,000 W/m², r = 0.005 m and k = 1 W/(m·K) for illustration. With t = 0.0005 m, the metal surface is 19.06 K hotter than the outside of the deposit. Doubling the thickness gives 36.46 K. The conductivity here is an example value, not a property assigned to stainless steel or all deposits.
# faq|Common questions
? Can I add 19.06 K to the tank temperature?
The reference is the outer scale surface. The temperature difference between that surface and the bulk liquid requires a separate convection estimate.
? Will switching to 316L remove the scale problem?
A more corrosion-resistant grade can still collect deposits. Review water treatment, local {tubular-heater-watt-density|watt density} and the approved cleaning procedure. [4]
? Does zero scale mean the sheath is at liquid temperature?
Zero thickness removes only the deposit term. Heat transfer to the liquid and temperature differences inside the tube still matter.`,
`# parts|发热管本身是不锈钢吗？
Tempco 的一款油用螺塞加热器标注了 304 不锈钢螺塞，发热元件却用 Incoloy 800。只看接口会判断错护套材料。应按具体型号索取接液零件清单，包含连接部位、密封件和可能配备的测温套管。[1]
# chemistry|316L 在什么情况下优于 304L？
Alleima 的 3R12 管材资料指出，即使某些溶液的氯离子含量较低，也可能发生点蚀和缝隙腐蚀。该厂 3R60 管材约含 2.6% 钼，对这两种腐蚀的抵抗能力优于 304 类钢材。以上数据对应具体管材，加热器成品结构仍需厂家确认。[2][3]
|应询问的条件|对判断的影响
|氯离子浓度范围和 pH|日常补水与槽内浓缩液可能不同
|清洗剂成分、温度和接触时长|清洗过程可能构成另一套使用环境
|接头、缝隙和沉积物|局部环境可能与大槽取样结果不同
在{heater-sheath-materials|介质工况表}里列入启动、停机和清洗阶段。单次氯离子读数不足以判断寿命。[6]
# deposit|一层水垢能造成多大温差？
矿物沉积层会阻碍散热，可能使元件内部温度升高。为单独估算垢层影响，假定均匀圆筒形垢层内为稳态径向导热，导热系数 k 恒定。热流密度 q 按原金属表面半径 r 计算，垢层径向厚度为 t。[4][5]
= ΔT = q × r × ln(1 + t/r) / k
@ scaleRing|裸管外径 10 mm，两侧各有 0.50 mm 厚的垢层，含垢外径为 11 mm。热量从金属表面向外穿过垢层。
! scale-drop
假设 q = 4 W/cm² = 40,000 W/m²，r = 0.005 m，垢层导热系数 k 取 1 W/(m·K)。当 t = 0.0005 m 时，金属外表面比垢层外表面高 19.06 K。厚度加倍时温差为 36.46 K。这里的导热系数仅为算例假设，不能当成不锈钢或各类水垢的通用物性。
# faq|常见问题
? 能给水箱温度直接加上 19.06 K 吗？
计算的参考点是垢层外表面。它与主体液体之间的温差还要另算对流换热。
? 换成 316L 就不会结垢吗？
耐腐蚀性更好的牌号也可能形成沉积物。还需核对水处理、局部{tubular-heater-watt-density|表面功率密度}和厂家认可的清洗方式。[4]
? 没有垢层时，护套就与水同温吗？
厚度为零只消除了垢层这一项。护套到水的传热和管内温差仍需考虑。`]
},
{
 slug:'flexible-heating-elements',subject:1,kind:0,published:'2026-12-17',visual:'padFootprint',
 refs:['F1','KAP','F2'],tool:'calculators#flex-density',
 tags:'flexible heating elements silicone rubber heater polyimide heating film pad etched foil wire wound PSA watt density cutout heater mat 柔性加热片 硅橡胶加热器 聚酰亚胺 电热膜 蚀刻箔 压敏胶',
 title:['Flexible heating elements: choosing a pad and checking watt density','柔性加热片如何选结构、算面负荷和核对背胶？'],
 intro:['Choose the mounting method and map the available contact area before specifying watts. A hole for a sensor, an unheated border or a lead exit can force the same power into a smaller area. Ask for a drawing of the actual heating pattern.','先确认固定方式和可贴合面积，再指定功率。传感器开孔、冷边和出线区都可能让相同功率集中到更小的区域。询价时应索取实际发热布局图。'],
 body:[`# construction|Wire wound or etched foil?
Silicone rubber describes an insulating material. A silicone pad can contain wire or foil. Tempco also uses etched foil in its polyimide heaters. Separate those two choices when comparing quotations. [1][2]
|Construction|What to look for on the drawing
|Wire wound in silicone|Route of the supported resistance wire around openings and lead exits
|Etched foil in silicone|Pattern spacing, cold edges and any separately powered zones
|Etched foil in polyimide|Laminate stack, termination thickness and permitted mounting method
For a curved part, specify its radius and whether the pad bends once during fitting or repeatedly in service. Obtain the allowable bend conditions for the exact laminate, adhesive and lead joint.
# area|How much of the outline actually heats?
Consider a 200 × 100 mm pad with an inactive 20 × 100 mm strip. Its outer rectangle covers 200 cm² and 180 cm² remains active. Compare both area conventions with the supplier’s watt density definition. [1]
@ padFootprint|The shaded end strip is outside the heated zone. The diagram shows area allocation only, without the resistance pattern.
= 180 W / 200 cm² = 0.90 W/cm²
= 180 W / 180 cm² = 1.00 W/cm²
! flex-density
If a revised drawing excludes 50 cm² in total, 180 W over 150 cm² gives 1.20 W/cm². Count overlapping exclusions only once. For independent zones divide each zone’s power by its own active footprint. This average cannot show a hot spot near a cutout.
# bond|What limits the adhesive-backed assembly?
Tempco’s pressure-sensitive adhesive instructions for silicone rubber heaters specify a maximum continuous operating temperature of 149 °C (300 °F), depending on the bonding surface. The same instructions call for a clean, dry surface, removal of trapped air and 24 to 72 hours for optimum bonding. Apply these conditions only to the covered assembly. [3]
The manufacturer warns against powering that heater before proper installation. Air pockets reduce thermal contact and can cause premature failure. A pad that lifts at an edge needs review even if the average watt density looks acceptable. [3]
# faq|Common questions
? Can I cut a sensor hole into a finished heater?
Request a factory opening with the trace layout revised around it. Cutting through a finished pad can damage insulation or interrupt the circuit. [1]
? Can I use the full surface of a drum as the heater area?
Use the active area shown on the {drum-heater|blanket drawing}. A wrap can include a cold overlap or an unheated upper section.
? Can I infer the pad temperature from W/cm²?
The temperature also depends on the substrate, contact, insulation and heat removal. Validate the hottest point and the control sensor location on the assembled part.`,
`# construction|绕线还是蚀刻箔？
硅橡胶描述的是绝缘材料。硅橡胶加热片内部既可以绕线，也可以用金属箔。Tempco 的聚酰亚胺加热片也采用蚀刻箔。比较报价时，绝缘材料和发热结构应分开核对。[1][2]
|结构|图纸上重点看什么
|硅橡胶绕线|带支撑的电阻丝如何绕开孔位和出线区
|硅橡胶蚀刻箔|线路间距、冷边和独立供电分区
|聚酰亚胺蚀刻箔|层压结构、端接处厚度和允许的安装方式
如果基体有曲面，应说明曲率半径，以及仅安装时弯曲一次还是运行中反复弯曲。按实际层压材料、背胶和引线接头核对允许弯曲条件。
# area|外形范围内有多少面积发热？
假设一片 200 × 100 mm 的加热片，端部有一条 20 × 100 mm 的不发热区。外接矩形面积为 200 cm²，有效区域为 180 cm²。比较面负荷时，应先确认厂家的面积定义。[1]
@ padFootprint|右端阴影部分不发热。图中只表示面积分配，未画实际电阻线路。
= 180 W / 200 cm² = 0.90 W/cm²
= 180 W / 180 cm² = 1.00 W/cm²
! flex-density
若改版后合计扣除 50 cm²，180 W 分摊到 150 cm²，面负荷增至 1.20 W/cm²。重叠的扣除区域只算一次。独立供电的分区应分别按各区功率和有效面积计算。平均值无法显示开孔附近的局部热点。
# bond|背胶组件受哪些限制？
Tempco 的硅橡胶加热片压敏胶安装说明给出连续工作温度上限 149 °C（300 °F），具体还取决于粘接面材质。同一说明要求表面清洁干燥、排除气泡，并留出 24 至 72 小时以获得最佳粘接效果。上述条件仅适用于该说明覆盖的产品。[3]
厂家要求正确安装前不得给该加热片通电。气泡会削弱传热接触，可能导致提前失效。即使平均面负荷合适，边缘翘起也需要复核。[3]
# faq|常见问题
? 能在成品上自行开测温孔吗？
应让厂家预留开孔并调整周围的线路。裁切成品可能破坏绝缘或切断回路。[1]
? 能拿整个桶的表面积算吗？
按{drum-heater|桶用加热毯图纸}标出的有效区域计算。搭接处或上部可能不发热。
? 知道 W/cm² 就能推算加热片温度吗？
温度还取决于基体、贴合状况、保温和散热。需在实际总成上验证最热点及控制传感器位置。`]
}
]
