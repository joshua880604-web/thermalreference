export const selectionGuides=[
{
 slug:'flanged-immersion-heater',published:'2026-12-17',subject:1,kind:0,visual:'bundleFace',refs:['FL','H','LV'],tool:'calculators#bundle-density',
 tags:'flange heater size flanged immersion heater bundle watt density selection tank process pressure nozzle 法兰加热器 管束 接管 孔径 表面负荷',
 title:['Flanged immersion heaters and bundle watt density','法兰式浸入加热器选型与管束表面功率密度'],
 intro:['Match a flanged immersion heater to the vessel connection first. Then check whether the bundle can pass through the nozzle and spread the required power over enough heated surface. Two bundles with the same flange and kW can have quite different surface loads.','先核对容器接口，再看管束能否通过接管、发热面积能否分摊所需功率。即使法兰规格与总功率相同，两组管束的表面负荷也可能相差很大。'],
 body:[`# size|How do I choose the flange size?
For an existing vessel, start with the nozzle drawing. For a new vessel, ask the vessel designer and heater supplier to agree on the connection and bundle layout together. A flange class alone gives no working pressure without material and temperature data. [1]
|Drawing or data sheet|What to compare
|Mating faces|Standard, nominal size, class, facing and gasket
|Opening|Minimum clear bore through the neck versus the full bundle envelope, including supports
|Service conditions|Design pressure and temperature versus ratings of the complete assembly
|Maintenance|Straight withdrawal path, handling room and nearby obstructions
If a support spans 103 mm and the narrowest passage measures 100 mm, the bundle cannot pass. A matching bolt circle leaves this conflict unresolved. A positive gap still needs a tolerance and handling review.
# element-count|Count the elements behind the face
@ bundleFace|Each pair of legs belongs to one U. This simplified six-element example has twelve tube penetrations. Check the return paths on the drawing before counting. [1][2]
Take six identical 10 mm tubes sharing 12 kW equally. Each has 1,000 mm of heated centerline, including its active return bend. The total heated area is 6 × π × 10 × 1,000 / 100 = 1,885 cm². Dividing 12,000 W by this area gives 6.366 W/cm².
! bundle-density
When elements have unequal power or heated lengths, calculate {tubular-heater-watt-density|each tube separately}. A bundle average can hide a short, heavily loaded element. Check the fluid condition, flow and deposits before comparing the result with a supplier limit. [1]
# faq|Common questions
? Can a larger flange reduce the surface load?
Only a change in heated area or power changes the average. Extra flange space can accommodate more elements if the nozzle and vessel allow them.
? Does immersion length equal heated length?
Immersion length is a projection into the vessel. Use the heated path along both legs, excluding {tubular-heater-cold-ends|cold sections}. [2]
? When is a smaller connection worth considering?
A {screw-plug-immersion-heater|screw plug} may fit a threaded opening. For liquid duty, check full coverage at minimum level and clearance above sludge. [3]`,
`# size|法兰尺寸怎么定？
已有容器先找接管图。新容器应由容器设计方与加热器供应商一起确定接口和管束布置。只知道法兰等级，缺少材质与温度，无法确定允许工作压力。[1]
|资料|需要核对的项目
|配对密封面|标准、公称尺寸、等级、密封面形式和垫片
|通道|接管最小净孔与管束最大外廓，包括支架
|设计工况|用设计压力和温度核对整套组件的额定值
|维护空间|直线抽出路径、吊装空间和周围障碍物
例如支架宽度为 103 mm，通道最窄处只有 100 mm，即使螺栓孔完全对齐，管束也进不去。即便有正间隙，还要复核尺寸公差和装拆余量。
# element-count|从法兰背面数清元件
@ bundleFace|每对管腿属于同一个 U 形元件。示例中六支元件共穿过法兰十二次。实际数量要沿图纸上的回弯逐支确认。[1][2]
六支直径 10 mm 的管子均分 12 kW。每支发热中心线长 1,000 mm，已计入发热回弯。总发热面积为 6 × π × 10 × 1,000 / 100 = 1,885 cm²。用 12,000 W 除以该面积，得到 6.366 W/cm²。
! bundle-density
若单支功率或发热长度不同，应{tubular-heater-watt-density|逐支计算}。整束平均值可能掩盖短管的高负荷。比较供应商限值前，还要核对介质状态、流动与沉积情况。[1]
# faq|常见问题
? 增大法兰能降低表面负荷吗？
只有功率或发热面积发生变化，平均值才会变。若接管与容器允许，较大的法兰可为增加元件提供空间。
? 浸入长度等于发热长度吗？
浸入长度是伸入容器的投影尺寸。发热长度沿两条管腿及回弯计量，还要扣除{tubular-heater-cold-ends|冷段}。[2]
? 什么时候考虑较小的接口？
槽壁已有螺纹孔时可评估{screw-plug-immersion-heater|螺塞式加热器}。加热液体时，最低液位应覆盖全部发热段，底部还要避开沉渣。[3]`]
},
{
 slug:'over-the-side-immersion-heater',published:'2026-12-17',subject:1,kind:0,visual:'sideLevel',refs:['OT','LV','S'],tool:'calculators#heat-up',
 tags:'over the side immersion heater L shape side mount tank bottom heaters maintenance liquid level chemical bath 挂入式 槽边加热器 冷段 液位 沉渣',
 title:['Over-the-side immersion heaters and minimum liquid level','槽边挂入式浸入加热器与最低液位'],
 intro:['An over-the-side heater enters from above the tank rim, leaving the wall intact. Choose its shape by marking the lowest operating liquid level and highest deposit layer on one drawing. The entire active section must fit between them with the specified clearances.','槽边挂入式加热器从槽口上方放入，无需在槽壁开孔。先在同一张图上标出最低工作液位和沉积层最高点，再选形状。全部发热段都应位于两条线之间，并留出规定间距。'],
 body:[`# geometry|Which shape fits the process?
An L-shaped heater places the active tubes near the floor and leaves room for a shallow bath. A vertical side unit leaves more floor space, but the cold length at the top must suit the level swing. Check space for the lid, basket, agitator and lifting path in both cases. [1]
@ sideLevel|Example elevations from the tank floor. At the lowest operating level, 90 mm of liquid covers the highest active point. The lower gap above deposits is only 35 mm.
# levels|Check both margins from one datum
|Feature|Height above floor
|Lowest liquid surface|240 mm
|Top of heated section|150 mm
|Bottom of heated section|75 mm
|Highest sediment|40 mm
The two gaps are 240 − 150 = 90 mm and 75 − 40 = 35 mm. Lowering the heater by 30 mm increases cover to 120 mm but leaves just 5 mm over sediment. These are drawing dimensions. Obtain required margins and independent low-level protection requirements for the actual model. [1][2]
# upkeep|What changes between cleanings?
Record deposit depth and check for scale, corrosion, support movement and damage at the riser. Compare readings at the same fill, starting temperature and power. A slower warm-up alone cannot distinguish fouling from a larger batch. Arrange qualified isolation, cooling and inspection before any removal. [2]
# faq|Common questions
? Can I move the heater to another liquid?
For chemical baths, identify the {ptfe-immersion-heater|heated surface and guard materials}. Recheck all wetted parts against concentration, temperature and cleaning chemicals. Confirm allowable surface load with the supplier. See {heater-sheath-materials|sheath selection}. [3]
? Is the normal fill line enough?
Include pump-down, displacement when baskets leave the bath, waves and the minimum level during circulation. A local low point can expose a tube.
? What if the cover cannot open far enough?
For drums with a bung opening, compare an {drum-heater|external blanket and a bung heater}. Check the removal path on the drawing. If there is no top access, compare a {flanged-immersion-heater|side-entry bundle} with its own withdrawal clearance.`,
`# geometry|哪种形状适合这个槽？
L 形结构把发热管布置在槽底附近，适合液面较低的工况。立式侧挂结构占用的底部空间较少，但上部冷段必须适应液位变化。两种结构都要检查槽盖、料篮、搅拌器及吊出路径。[1]
@ sideLevel|以槽底为零点。最低工作液位时，发热段最高点上方仍有 90 mm 液体，但下方与沉积层之间仅有 35 mm 间隙。
# levels|从同一基准计算上下间距
|位置|距槽底高度
|最低液面|240 mm
|发热段顶端|150 mm
|发热段底端|75 mm
|沉积层最高点|40 mm
上方覆盖深度为 240 − 150 = 90 mm，下方间距为 75 − 40 = 35 mm。若把加热器下移 30 mm，覆盖深度增至 120 mm，但下方只剩 5 mm。这些数字是图纸算例。应向厂家核实所选型号的最小间距与独立低液位保护要求。[1][2]
# upkeep|两次清洗之间要记录什么？
记录沉积层厚度，检查结垢、腐蚀、支架移位和立管损伤。比较升温时间时，保持装液量、初温和功率一致。仅凭升温变慢很难区分结垢与装液量增加。拆出前由合格人员完成能源隔离、冷却和检查。[2]
# faq|常见问题
? 可以换一种液体使用吗？
在化学槽中先区分{ptfe-immersion-heater|发热表面和防护罩的材质}。按浓度、温度和清洗剂重新核对所有接液件，并向厂家确认允许表面负荷。参阅{heater-sheath-materials|护套选材}。[3]
? 只看正常液位够吗？
还要考虑抽液、料篮移出后的液位下降、波动和循环时的最低液位。局部液面下降也可能使发热管外露。
? 槽盖开度不够怎么办？
带桶口的容器可比较{drum-heater|外包加热毯与桶口浸入式加热器}。在图纸上检查拆卸路径。顶部空间不足时可评估{flanged-immersion-heater|侧向插入的法兰管束}，同时检查水平抽出距离。`]
},
{
 slug:'screw-plug-immersion-heater',published:'2026-12-17',subject:1,kind:0,visual:'plugBore',refs:['PL','LV'],tool:'calculators#heat-up',
 tags:'screw plug screw in immersion heater threaded heating element NPT thermostat coupling 螺纹式 螺塞式 浸入加热器 开孔 盲区',
 title:['Screw plug immersion heaters, thread size and tank clearance','螺塞式浸入加热器的螺纹、通孔与槽内间隙'],
 intro:['A screw plug immersion heater carries tubular elements through a threaded fitting. For a replacement, compare three separate dimensions on the approved drawing. Read the thread designation, the minimum clear opening and the reach inside the tank.','螺塞式浸入加热器将管状元件固定在螺纹接头上。更换时应在确认图上分别核对螺纹代号、最小净通孔和伸入槽内的长度。'],
 body:[`# thread|What does a 2-inch plug tell you?
Compare threaded models by element count, wetted materials and sensor arrangement. A single element and a multi-element plug can have different clearance requirements. An internal thermowell measures a different location from a sensor attached to the sheath. [1]
The nominal pipe size identifies a thread family when paired with its standard. A 2 in NPT order line still leaves the internal passage and the heater length to be checked. Do not infer interchangeability with another thread system from the inch marking. [1]
@ plugBore|Two entries from the Tempco screw plug dimension table. The opening is the passage needed by the assembly. Use the specified thread drawing for machining. [1]
|Plug designation|Minimum hole in this catalog|Standard cold end
|1 in NPT|1⅛ in|1 in
|1¼ in NPT|1⅜ in|1 in
|2 in NPT|2¼ in|2 in
These examples apply to the listed series only. A 2⅛ in restriction falls ⅛ in short of the 2¼ in passage for the last row. Check internal shoulders as well as the coupling entrance. [1]
# reach|How far does the active section project?
Take a drawing with the first active point 50 mm from the seating datum. If the inside wall lies 35 mm from that same datum, the active zone starts 15 mm inside the tank. A longer coupling that places the wall at 60 mm leaves the first 10 mm inside the connection. Ask the supplier to review that trapped section before ordering. Check the far end against coils and baffles too.
# faq|Common questions
? Can I use the integral thermostat as the high limit?
The thermostat described in Chromalox PD407 is for process control only. Have the designer specify independent protection for overheating and low liquid level. [2]
? What belongs on a replacement request?
Include a dimensioned drawing, thread standard, fluid, design pressure and temperature, minimum level, voltage, phase and kW. State whether there is a thermowell or a sheath sensor. [1]
? What if the passage is too small?
Compare an approved smaller assembly, a {flanged-immersion-heater|flanged bundle} or, for an open tank, an {over-the-side-immersion-heater|over-the-side unit}. Recheck the available heated area for each option.`,
`# thread|2 英寸螺塞代表什么？
比较螺塞式型号时，先看元件数量、接液材料与测温方式。单支与多支组件的通孔要求可能不同。装在测温套管里的传感器与贴在护套上的传感器，测量位置也不同。[1]
公称管尺寸结合螺纹标准可以确定接口规格。订单上写了 2 in NPT，还要确认内部通道和加热器长度。不同螺纹体系即使英寸数字相同，也不能据此判断能否互换。[1]
@ plugBore|Tempco 螺塞尺寸表中的两个例子。通孔尺寸用于核对组件能否通过，螺纹加工应另按规定图纸执行。[1]
|螺塞代号|该目录的最小通孔|标准冷段
|1 in NPT|1⅛ in|1 in
|1¼ in NPT|1⅜ in|1 in
|2 in NPT|2¼ in|2 in
数据仅适用于该目录所列系列。按最后一行，若内部缩口只有 2⅛ in，距离所需的 2¼ in 还差 ⅛ in。除了入口，还要检查接头内的台阶。[1]
# reach|发热段实际从哪里开始？
假设图纸上发热起点距安装基准面 50 mm，槽内壁距同一基准面 35 mm，发热段便从伸入槽内 15 mm 处开始。若换成长接头，使内壁位置变为 60 mm，前 10 mm 发热段就会落在接头里。订货前请厂家复核该段的散热，同时检查远端会不会碰到盘管和挡板。
# faq|常见问题
? 一体式温控器可以兼作超温限制器吗？
Chromalox PD407 说明书中的温控器只用于过程控制。应由设计人员另行确定独立超温和低液位保护。[2]
? 更换询价要提供哪些资料？
提供尺寸图、螺纹标准、介质、设计压力和温度、最低液位、电压、相数及功率，并说明有无测温套管或护套传感器。[1]
? 通孔太小怎么办？
可评估经确认的较小组件、{flanged-immersion-heater|法兰管束}，敞口槽也可考虑{over-the-side-immersion-heater|槽边挂入式}。每个方案都要重新核对发热面积。`]
},
{
 slug:'immersion-cartridge-heater',published:'2026-12-17',subject:1,kind:0,visual:'wetEnd',refs:['CAR','IC','S','H'],tool:'calculators#cartridge-density',
 tags:'cartridge immersion heater immersion cartridge heater liquid water threaded fitting potting seal single ended 浸入式单头加热管 加热棒 封口 引线 接液件',
 title:['Can a cartridge heater go directly into liquid?','单头加热管能直接放进液体吗？'],
 intro:['Use a cartridge explicitly rated for the liquid, pressure and mounting arrangement. A close-fitting bore heater and an immersion cartridge can share a diameter and wattage while having different seals, fittings and heat paths.','只有产品明确适用于相应介质、压力和安装方式时才能直接浸入。插入金属孔的加热棒与浸入式加热棒可以同径、同功率，但密封、接头和传热路径可能完全不同。'],
 body:[`# seal|Follow the liquid boundary
In a {cartridge-heater-mounting|drilled block}, heat moves across the bore interface. In direct immersion the liquid contacts the sheath. Identify the joint at the tank wall and the lead seal separately. A moisture-resistant termination alone says nothing about the pressure rating of the tank connection. [1][2]
@ wetEnd|Section through a wall-mounted example. The fitting seals the tank opening. The lead seal is outside the tank and has its own local temperature limit. [2]
|Component|Question for the supplier
|Sheath|Compatible with process fluid and cleaning solution? [3]
|Fitting and joint|Approved material, pressure, temperature and wall connection?
|Lead exit|Local temperature limit, splash exposure and cable strain relief?
Tempco lists one immersion design with an Incoloy sheath, brass fitting and an epoxy lead seal marked 130 °C standard and 90 °C under its UL rating. Those values refer to the lead end. Confirm the applicable configuration and actual local temperature before specifying it. [2]
# load|Compare the heated surfaces
Two illustrative cartridges each have a 12 mm diameter and a 300 W rating. One has 100 mm of active sheath, the other 150 mm. Dividing power by π × diameter × active length gives 7.96 and 5.31 W/cm² respectively. This compares geometry only. Ask for a limit at the actual flow, concentration and starting viscosity. [3][4]
Use the cylindrical body dimensions below, excluding the fitting. Replace the default cold lengths with those on the selected cartridge drawing.
! cartridge-density
# faq|Common questions
? Does an immersion rating cover the wires?
Only if the documentation explicitly covers the entire submerged assembly. Check where the liquid may reach during filling and cleaning. [2]
? Is an immersion cartridge the same as a screw plug heater?
Some cartridges have a threaded fitting. A {screw-plug-immersion-heater|screw plug assembly} can also carry several tubular elements. Compare the actual section drawings.
? How do I compare two quotes?
Mark the wetted materials, active interval, allowable load and approved termination on each drawing. Resolve any missing rating before comparing price.`,
`# seal|沿着接液边界检查
在{cartridge-heater-mounting|金属安装孔}中，热量要跨过孔与管之间的配合面。直接浸入时，液体接触护套。应分开确认槽壁接头与引线封口。引线端具备防潮能力，仍需单独确认槽壁接口的承压等级。[1][2]
@ wetEnd|穿壁安装示例剖面。接头负责槽壁开孔处的密封。引线封口位于槽外，有独立的局部耐温要求。[2]
|部位|向供应商确认
|护套|能否接触工艺液和清洗液？[3]
|接头及连接处|材质、压力、温度和穿壁方式是否经过确认？
|出线端|局部温度上限、飞溅暴露和电缆应力释放要求是什么？
Tempco 的一种浸入结构采用 Incoloy 护套、黄铜接头和环氧引线封口。该封口标准标注为 130 °C，UL 额定条件下为 90 °C。两个温度都指引线端。选型时要核对实际配置及该处的局部温度。[2]
# load|比较有效发热表面
两支示例加热棒直径均为 12 mm、额定功率均为 300 W，发热长度分别为 100 mm 和 150 mm。用功率除以 π × 管径 × 发热长度，换算后分别为 7.96 和 5.31 W/cm²。这只比较几何差异。允许值要按实际流动、浓度与启动黏度向厂家确认。[3][4]
下方按圆柱管身计算，接头长度不计入。请用所选型号图纸上的两端冷段替换默认值。
! cartridge-density
# faq|常见问题
? 标为浸入式，引线也可以泡在液体里吗？
只有资料明确覆盖整个浸没组件才可以。要检查注液与清洗时液体可能到达的位置。[2]
? 浸入式单头加热管和螺塞式一样吗？
部分单头管带螺纹接头。{screw-plug-immersion-heater|螺塞式组件}还可以包含多支管状元件，比较时应查看实际剖面图。
? 怎么比较两份报价？
在各自图纸上标出接液材料、发热区间、允许负荷与获准的出线结构。先补齐缺失的额定条件，再比较价格。`]
},
{
 slug:'custom-heating-elements',published:'2026-12-17',subject:1,kind:1,visual:'uPath',refs:['H','E','FL'],tool:'calculators#u-bend',
 tags:'custom heating element industrial tubular heater U shaped developed length drawing custom made heating elements RFQ bend allowance heated length 定制电热元件 管状加热管 U形 展开长度 图纸 询价',
 title:['Custom heating elements and the U-shaped tube drawing','定制加热元件询价与 U 形管展开长度计算'],
 intro:['For a custom tubular element, give the supplier a dimensioned path and mark where heating starts and stops. A U-shaped tube can keep exactly the same outside dimensions while a change in cold ends increases its surface load.','定制管状加热元件时，应提供带尺寸的管路图，标明发热起止位置。同样外形的 U 形管，仅改变两端冷段长度，就可能提高表面负荷。'],
 body:[`# order|What does the manufacturer need?
Start with the material being heated and the heat path. A tube in flowing air, a tube clamped to a plate and a submerged tube can share a shape while needing different surface loads and sheaths. Record the least favorable operating condition, including startup. [1][3]
|Item|Specify on the request
|Heat duty|Medium, target temperature, startup time, minimum flow or contact area
|Electrical rating|Voltage across each tube, watts per tube, number of tubes and control mode
|Drawing|Reference face, tube diameter, bend centerline, tangents, tolerances and cold ends
|Termination|Orientation, local temperature, moisture and available connection space
# length|Read the U from end to end
@ uPath|Orange shows the heated path along two straights and a semicircle. The 400 mm straight dimension includes a 50 mm cold end on each leg. External pins are excluded. [1]
Measure from each sheath end to the tangent where the curve starts. For a 10 mm tube with a 25 mm inside radius, the {tubular-heater|centerline radius} is 25 + 5 = 30 mm. The return arc adds π × 30 = 94.25 mm. The two 400 mm straights bring the developed centerline to 894.25 mm.
! u-bend
# compare|Compare two quotes at 1,500 W
|Cold length per end|Heated path|Average load
|50 mm|794.25 mm|6.01 W/cm²
|75 mm|744.25 mm|6.42 W/cm²
Both quotes fit the same 70 mm outside width. The second concentrates the power over a shorter path, raising the {tubular-heater-watt-density|average surface load} by about 6.7%. Confirm the allowable load with the supplier. [2]
# faq|Common questions
? Can I use overall depth as the straight dimension?
Overall depth can include the crown. If measured from aligned sheath ends to the far outside of a semicircle, subtract the centerline radius and half the tube diameter to obtain one straight length.
? What if only part of the bend heats?
Request the active zone drawing. Add just the heated arcs and straights. The calculator assumes an entirely active bend.
? Does the developed length specify the blank to cut?
The calculation describes the finished centerline. Leave stock length, forming allowances, minimum bend radius and insulation checks to the manufacturer. [1]`,
`# order|厂家需要哪些询价资料？
先说明加热对象和传热方式。放在流动空气中、夹紧在金属板上或浸入液体的管子可以外形相同，但所需的表面负荷与护套不同。询价时还要记录启动等不利工况。[1][3]
|项目|询价内容
|热负荷|介质、目标温度、启动时间、最小流量或接触面积
|电气参数|单管两端电压、单管功率、数量及控制方式
|尺寸图|基准面、管径、弯曲中心线、切点、公差和冷段
|端部|朝向、局部温度、潮湿程度及接线空间
# length|从一端沿 U 形量到另一端
@ uPath|橙线沿两条直段和半圆弯标出发热路径。每条 400 mm 直段均包含 50 mm 冷段，不计外露引出棒。[1]
从护套端面量到曲线开始的切点。管径 10 mm、内弯半径 25 mm 时，{tubular-heater|中心线半径}为 25 + 5 = 30 mm。回弯弧长为 π × 30 = 94.25 mm。加上两条 400 mm 直段，中心线展开全长为 894.25 mm。
! u-bend
# compare|比较两份 1,500 W 的报价
|每端冷段|发热长度|平均表面负荷
|50 mm|794.25 mm|6.01 W/cm²
|75 mm|744.25 mm|6.42 W/cm²
两种方案外宽都是 70 mm。第二种方案把相同功率集中在更短的路径上，{tubular-heater-watt-density|平均表面负荷}约高 6.7%。允许值需向厂家确认。[2]
# faq|常见问题
? 能用总深度代替直段长吗？
总深度可能包含弯顶。若从齐平的护套端面量到半圆最外侧，应减去中心线半径和一半管径，才得到单条直段长度。
? 弯段只有一部分发热怎么办？
向厂家索取发热区图，只累计实际发热的弧段和直段。上方计算器假设整个半圆都发热。
? 展开长度可以直接作为下料长度吗？
计算值描述成品中心线长度。下料尺寸、成形余量、最小弯曲半径和绝缘检查均需由厂家确认。[1]`]
},
{
 slug:'chromel-alumel-thermocouple',published:'2026-12-17',subject:0,kind:2,visual:'alloyPair',refs:['M','N','CC'],tool:'calculators#thermocouple-output',
 tags:'chromel alumel thermocouple alloys type K positive negative leg wire composition KP KN nickel chromium aluminum constantan K型热电偶 镍铬 镍铝 镍硅 正负极 偶丝',
 title:['Chromel and Alumel in a Type K thermocouple','K 型热电偶的 Chromel 和 Alumel 分别是什么？'],
 intro:['Chromel is the traditional name for the positive nickel–chromium leg of a Type K thermocouple. Alumel is the negative nickel–aluminum alloy leg. A nickel–chromium lead alone cannot identify the pair because Type E uses a similar positive material.','在 K 型热电偶中，Chromel 是正极镍铬合金的传统名称，Alumel 是负极镍铝系合金的传统名称。E 型也使用相近的正极材料，仅看一根镍铬线无法确定分度号。'],
 body:[`# alloys|What is in each conductor?
NIST Monograph 175 lists nominal compositions and historical trade names. KP and KN identify the positive and negative thermoelements of Type K. Order thermocouple wire by its type, grade, tolerance and intended range. A bulk alloy recipe alone cannot establish its thermoelectric performance. [1]
|Leg|Traditional name|Nominal composition by mass
|KP (+)|Chromel|90% nickel, 10% chromium
|KN (−)|Alumel|95% nickel, 2% aluminum, 2% manganese, 1% silicon
@ alloyPair|Keep the positive alloy family and change the negative leg. The resulting Type K and E pairs have different outputs at a 100 °C tip and a 0 °C reference. [1][2]
# compare|Why does the second wire matter?
Both conductors contribute to the measured voltage along a temperature gradient. A {type-e-thermocouple|Type E pair} uses a copper–nickel negative leg. Compare the nominal pair outputs below, with both reference junctions held at 0 °C. [1][2]
|Tip|K pair|E pair
|0 °C|0.000 mV|0.000 mV
|100 °C|4.096 mV|6.319 mV
|200 °C|8.138 mV|13.421 mV
With the terminals instead at 25 °C, the 100 °C signals drop to approximately 3.096 mV for K and 4.824 mV for E. Switch the type below to see the change. Check the cable markings and calibration record before relying on a voltage comparison.
! thermocouple-output
# faq|Common questions
? Is Alumel pure aluminum?
Nickel is the main constituent. The name reflects one alloying addition. [1]
? Which color marks the negative wire?
On ANSI Type K thermocouple wire it is red. Under IEC it is white. Check the {thermocouple-wire-color-code|color standard} and the polarity marks on the connector. [3]
? Can ordinary heater wire replace KP?
A similar alloy name gives no assurance of thermocouple tolerance. Use documented {type-k-thermocouple-wire|Type K conductors} and distinguish sensing wire from extension cable.`,
`# alloys|两根导线各含哪些成分？
NIST 第 175 号专著列出了名义成分和历史商品名。KP 和 KN 分别表示 K 型的正、负热电极。采购时应写清分度号、线材等级、允差与适用温区。仅有合金配方还无法确认热电性能。[1]
|热电极|传统名称|名义质量分数
|KP 正极|Chromel|镍 90%、铬 10%
|KN 负极|Alumel|镍 95%、铝 2%、锰 2%、硅 1%
@ alloyPair|正极合金同属镍铬系，换了负极配对后输出就不同。图中测量端均为 100 °C，参考端为 0 °C。[1][2]
# compare|为什么要确认另一根线？
两根导线在温度梯度下共同决定测得的电压。{type-e-thermocouple|E 型}的负极是铜镍合金。下面将两组参考端都保持在 0 °C，对比名义输出。[1][2]
|测量端|K 型|E 型
|0 °C|0.000 mV|0.000 mV
|100 °C|4.096 mV|6.319 mV
|200 °C|8.138 mV|13.421 mV
若端子改为 25 °C，测量端仍为 100 °C，K 型和 E 型的原始信号分别约为 3.096 mV 和 4.824 mV。可在下方切换分度号对比。判断实际探头时，还要查线缆标识和校准记录。
! thermocouple-output
# faq|常见问题
? Alumel 是纯铝吗？
主要成分是镍，名称反映的是其中一种添加元素。[1]
? 哪种颜色表示负极？
按 ANSI 配色，K 型负极为红色。按 IEC 配色，负极为白色。请核对{thermocouple-wire-color-code|颜色标准}和接插件上的极性标志。[3]
? 普通加热用镍铬丝能替代 KP 吗？
合金名称相近无法保证热电偶允差。应使用有规格证明的{type-k-thermocouple-wire|K 型偶丝}，并区分测温线与延长线。`]
}
]
