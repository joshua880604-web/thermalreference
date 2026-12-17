// Product names and dimensions below refer to the cited series.
export const heaterSelection=[
{
 slug:'ceramic-cartridge-heater',subject:1,kind:0,published:'2026-12-17',visual:'cartridgeCores',
 refs:['LD','HD','FIT','CA'],tool:'calculators#cartridge-density',
 tags:'ceramic cartridge heaters high density vs low density core magnesium oxide swaged construction coil ceramic insulator heat transfer 陶瓷单头加热管 陶瓷加热棒 高密度 低密度 缩管 氧化镁',
 title:['Ceramic vs. high-density cartridge heaters','陶瓷加热棒和高密度单头加热管有什么区别？'],
 intro:['A high-density cartridge heater can contain a ceramic core. The word “ceramic” may describe the electrical insulator, while “high density” often describes how the heater is built. Ask for a cross section showing the coil position, insulation and outer sheath before comparing ratings.','高密度单头加热管也可以用陶瓷芯。“陶瓷”可能指绝缘材料，“高密度”常用来描述制造结构。比较额定参数前，先看剖面图上的电阻丝位置、绝缘层和外护套。'],
 body:[`# section|Where does the wire sit?
In one low-density design, resistance coils pass through holes in ceramic insulators. In the high-density design below, the wire is wound around a magnesium oxide core, closer to the sheath. The manufacturer fills the remaining space with MgO and swages the assembly to compact it. [1][2]
@ cartridgeCores|Schematic cross sections of two Tempco constructions. Orange marks the resistance wire. The gray ring is the metal sheath. [1][2]
|Feature|Low-density example|High-density example
|Wire position|Inside ceramic passages|Around an MgO core
|Standard sheath|304 stainless steel|321 stainless steel
|Closed end|Roll-crimped disc|Welded disc
Those materials and end closures belong to the cited products. A welded disc says little about the lead exit. Check moisture exposure and the termination rating separately. If the drawing shows a ceramic outer body, obtain its own mounting limits before using a fit chart for metal cartridges.
# compare|Can two heaters have the same surface load?
Yes. For two round sheaths with the same heated length, diameter and watts, the average surface load is identical. Construction can change the internal temperature required to deliver that heat. The gap to the metal block adds another resistance to heat flow. [3][4]
Take a 60 W cartridge with a 6 mm diameter and a 60 mm body. Compare two illustrative cold-end layouts.
|Cold ends|Heated length|Average load
|5 + 5 mm|50 mm|6.37 W/cm²
|10 + 10 mm|40 mm|7.96 W/cm²
The second has 20% less active area, so the same watts produce 25% more surface load. Use the {cartridge-heater-watt-density|heated-length calculation} and compare the result with the series chart at the actual block temperature and {cartridge-heater-mounting|maximum clearance}.
# faq|Common questions
? Does high density mean higher power consumption?
Compare rated power at the same voltage and the fraction of time energized. Two 60 W cartridges each consume 0.06 kWh during an uninterrupted hour at rated power.
? Can I use the ceramic label to select a 3D printer heater?
Check the printer maker’s approved part, voltage, power, dimensions, lead rating and sensor arrangement. A matching diameter alone cannot establish compatibility. See the {dc-cartridge-heater|DC supply example}.
? Does the same sheath size guarantee the same heated zone?
No. Compare both ends of the active zone relative to the working face and any interruptions in the bore. This is especially important for {miniature-cartridge-heater|miniature cartridges}.`,
`# section|电阻丝放在哪里？
一种低密度结构将螺旋电阻丝穿在陶瓷绝缘件的孔道中。下图的高密度结构把电阻丝绕在氧化镁芯的外周，更靠近护套。厂家用氧化镁粉填充余隙，再通过缩管压实。[1][2]
@ cartridgeCores|Tempco 两种结构的横截面示意图。橙色表示电阻丝，灰色外圈表示金属护套。[1][2]
|对比项|低密度示例|高密度示例
|电阻丝位置|陶瓷孔道内|氧化镁芯外周
|标准护套|304 不锈钢|321 不锈钢
|封口端|卷边端片|焊接端片
材质和封口方式仅对应所引产品。端片焊接不能说明引线端的防潮能力，需单独核实受潮条件和端部额定值。若图纸显示外壳本身是陶瓷，应查该结构的安装要求，不能直接套用金属护套的配合曲线。
# compare|两种加热棒的表面负荷可以相同吗？
可以。圆柱护套的发热长度、直径和功率相同时，平均表面负荷相同。内部结构会影响传出同等热量所需的芯部温度。护套和金属块之间的间隙还会增加传热阻力。[3][4]
以 60 W、直径 6 mm、管身长 60 mm 的加热棒为例，比较两种假设的冷段布置。
|两端冷段|发热长度|平均表面负荷
|5 + 5 mm|50 mm|6.37 W/cm²
|10 + 10 mm|40 mm|7.96 W/cm²
第二种方案的有效面积减少 20%，同功率下表面负荷增加 25%。按{cartridge-heater-watt-density|发热长度计算}后，用实际金属块温度和{cartridge-heater-mounting|最大配合间隙}核对该系列曲线。
# faq|常见问题
? 高密度一定更耗电吗？
需比较相同电压下的功率和通电时间比例。两支 60 W 的加热棒各自以额定功率连续工作一小时，用电量均为 0.06 kWh。
? 给 3D 打印机选加热棒时看陶瓷标注就够了吗？
应核对打印机厂家认可的配件、电压、功率、尺寸、引线耐温和测温布置。仅凭直径相同无法确认兼容性。参阅{dc-cartridge-heater|直流供电算例}。
? 护套尺寸相同，发热区也一样吗？
未必。要对照工作面和孔内缺口，逐一标出发热区的两端。对{miniature-cartridge-heater|微型加热棒}尤其重要。`]
},
{
 slug:'miniature-cartridge-heater',subject:1,kind:1,published:'2026-12-17',visual:'miniLimits',
 refs:['MNC','FIT','CA'],tool:'calculators#cartridge-fit',
 tags:'miniature cartridge heater small 1/8 inch 5/32 3/16 mini actual diameter metric bore tolerance 24V clearance 微型加热棒 小型 单头 英寸 换算 公差 配合',
 title:['Miniature cartridge heater sizes and ⅛-inch bore fit','微型单头加热棒尺寸与 ⅛ 英寸孔径配合'],
 intro:['A nominal ⅛ inch equals 3.175 mm. The actual diameter of one miniature heater sold under that size is 0.122 ± 0.002 in. For bore fit, convert the two limits on the drawing before rounding.','公称 ⅛ 英寸等于 3.175 mm。某款按这一规格销售的微型加热棒，实际外径是 0.122 ± 0.002 英寸。核算配合时应先换算图纸上的上下限，最后再取整。'],
 body:[`# sizes|What does the catalog size represent?
These values come from Tempco’s Hi-Density Miniature dimensional table. The catalog lists a diameter tolerance of ±0.002 in. The last column converts the inch limits using exactly 25.4 mm per inch. Confirm which units govern the production drawing. [1]
|Nominal size|Listed diameter|Converted limits in mm
|⅛ in|0.122 in|3.0480 to 3.1496
|5⁄32 in|0.153 in|3.8354 to 3.9370
|3⁄16 in|0.184 in|4.6228 to 4.7244
# fit|Why a single 3.10 mm measurement is insufficient
Suppose the finished bore spans 3.1750 to 3.2000 mm. This example illustrates tolerance arithmetic only. For the first row, the largest heater in the smallest bore leaves 0.0254 mm. The smallest heater in the largest bore leaves 0.1520 mm.
@ miniLimits|Both combinations are possible on the same drawing. The diametral clearance varies by nearly a factor of six. [1][2]
Select the ⅛ inch example below for this case. The initial fields reproduce the larger {cartridge-heater-mounting|10 mm mounting example}. Use the maximum clearance for the heat-transfer review. Confirm the permissible fit for the miniature series, material and temperature with the supplier. [2][3]
! cartridge-fit
# order|Check the electrical variant
Tempco lists two 24 V versions of the same nominal ⅛ in diameter and 1 in length. HDC34987 is rated 15 W and HDC34990 is rated 30 W. At rated voltage they draw approximately 0.625 and 1.25 A respectively. A dimensional match can double the load. [1]
# faq|Common questions
? Can I substitute a 3 mm heater?
A true 3.000 mm diameter in a 3.175 mm bore would leave 0.175 mm diametral clearance, beyond the example range. Check both drawings and the applicable load curve.
? Is the radial gap half the clearance?
Only for concentric round parts. An off-center rod can touch one wall and leave a much larger gap on the opposite side.
? Where should the diameter be checked?
Measure across the active sheath at several positions. The end can be undersized. Allow room for lead exit and extraction as well as the heated body. [2][3]`,
`# sizes|目录标称尺寸代表什么？
以下数值来自 Tempco 微型高密度系列的尺寸表。直径公差列为 ±0.002 英寸。最后一列按每英寸等于 25.4 mm 换算英制上下限。生产图纸以哪种单位为准，仍需向厂家确认。[1]
|标称尺寸|目录棒径|换算上下限，mm
|⅛ 英寸|0.122 英寸|3.0480 至 3.1496
|5⁄32 英寸|0.153 英寸|3.8354 至 3.9370
|3⁄16 英寸|0.184 英寸|4.6228 至 4.7244
# fit|只量到一个 3.10 mm 的棒径，为什么还不够？
假设成品孔径为 3.1750 至 3.2000 mm。此例只演示公差计算。按第一行，最小孔配最大棒的间隙为 0.0254 mm，最大孔配最小棒则为 0.1520 mm。
@ miniLimits|同一张尺寸图允许出现这两种组合，最大直径间隙接近最小值的六倍。[1][2]
点击下方的 ⅛ 英寸算例即可代入这组数据。初始值来自{cartridge-heater-mounting|10 mm 安装算例}。复核传热时用最大间隙，允许值应按微型系列、金属块材质和工作温度向厂家确认。[2][3]
! cartridge-fit
# order|别漏看电气规格
Tempco 目录中有两支同为 24 V、标称直径 ⅛ 英寸、长度 1 英寸的加热棒。HDC34987 的额定功率为 15 W，HDC34990 为 30 W。额定电压下的电流分别约为 0.625 A 和 1.25 A。尺寸相同，负载可以相差一倍。[1]
# faq|常见问题
? 可以换成 3 mm 加热棒吗？
实际外径为 3.000 mm 的加热棒装入 3.175 mm 孔中，直径间隙为 0.175 mm，已超出上述算例区间。需对照两张图纸与适用的负荷曲线。
? 单侧径向间隙等于直径间隙的一半吗？
仅在理想同心圆条件下成立。偏心时棒体可能接触一侧孔壁，另一侧间隙会更大。
? 应该从哪里测量直径？
在发热段护套上选多个位置测量。端部直径可能偏小。除了管身长度，还要留出引线和抽出空间。[2][3]`]
},
{
 slug:'ptfe-immersion-heater',subject:1,kind:0,published:'2026-12-17',visual:'bathLayers',
 refs:['TFP','TMT','QU','OT'],tool:'calculators#active-area',
 tags:'Teflon PTFE coated immersion heater fluoropolymer chemical resistance plating tank temperature limit chemical immersion heater quartz guard 聚四氟乙烯 特氟龙 电镀槽 耐腐蚀 氟塑料 浸入式 加热器',
 title:['PTFE immersion heaters for chemical tanks','化学槽用 PTFE 浸入式加热器怎么选？'],
 intro:['PTFE identifies a polymer. On a heater drawing it might describe the heated surface or only a protective guard. Locate every part that touches the bath, then confirm its chemical and temperature limits for both production and cleaning.','PTFE 是聚四氟乙烯。在加热器图纸上，它可能指发热体的接液表面，也可能只指防护罩。先找出所有接液件，再分别核实生产和清洗工况下的耐化学性与温度上限。'],
 body:[`# material|Do Teflon and PTFE mean the same thing?
Teflon™ is a Chemours brand covering several fluoropolymer families, including PTFE, FEP and PFA. A brand name alone leaves the polymer and the component unspecified. Ask for the resin designation, construction and a section drawing. [1]
@ bathLayers|Two different places to find PTFE on a parts list. In the quartz example, the solution can still contact the quartz through openings in the guard. [2][3]
|Catalog example|Where PTFE appears|What to confirm
|Tempco TMT01|Fluoropolymer immersion coil|Exposed parts, process solution and temperature [2]
|Tempco KMH|Optional guard around quartz|Quartz compatibility as well as guard material [3]
# temperature|Can a high-temperature resin rating set the bath limit?
Use the assembled heater’s application data. Tempco describes the TMT01 coil for specified plating, anodizing and pickling duties up to 190 °F (88 °C). This limit belongs to that product and application. Its enclosure and conduit use other materials. [2]
Consider a proposed 75 °C process with a 92 °C cleaning step. The process temperature lies below the cited limit, but the cleaning temperature exceeds it. If the heater remains in the tank, ask for written exposure limits even when power is off. Chemical compatibility remains an independent check.
# bath|What should go on the inquiry?
|Condition|Record for each stage
|Chemistry|Full solution, concentrations, additives and contaminants
|Temperature|Normal, maximum excursion and cleaning exposure
|Tank|Minimum local level, deposits, circulation and space for removal
|Heater|Active dimensions, allowable surface load and independent protection
For an {over-the-side-immersion-heater|over-the-side assembly}, compare the marked active zone with the lowest level. Check all supports, guards and seals with the heater manufacturer and chemical supplier. [2][4]
# faq|Common questions
? Is a PTFE-coated metal tube the same as a solid PTFE component?
The substrate and construction differ. Request the underlying material and the maker’s inspection and replacement criteria for the covering.
? Can I use a metal heater’s watt density?
Obtain the limit for the selected assembly in the actual bath. Use the {low-watt-density-heating-element|active area calculation} only after confirming that value. [4]
? Does a PTFE guard isolate a quartz tube from a liquid?
An open guard provides mechanical separation from nearby objects. Verify the exposed quartz independently. [3]`,
`# material|Teflon 和 PTFE 是一回事吗？
Teflon™ 是科慕旗下品牌，覆盖 PTFE、FEP、PFA 等多种含氟聚合物。仅有品牌名，无法知道具体材料和部件。应索取树脂名称、结构说明和剖面图。[1]
@ bathLayers|两张物料表都可能写 PTFE。在石英管示例中，槽液仍可通过防护罩的开口接触石英。[2][3]
|产品示例|PTFE 所在部位|还需核实
|Tempco TMT01|氟塑料浸入式盘管|外露部件、工艺液和温度 [2]
|Tempco KMH|石英管外的可选防护罩|石英和罩体分别能否接触槽液 [3]
# temperature|可以用树脂的耐温值决定槽温吗？
应查看完整加热器的应用资料。Tempco 为 TMT01 盘管列出的特定电镀、阳极氧化和酸洗工况上限为 190 °F（88 °C）。这一数值仅对应该产品及其应用条件。接线盒和导管还使用了其他材料。[2]
假设生产温度为 75 °C，清洗时升至 92 °C。生产温度低于上述上限，清洗温度却超过了它。若清洗时加热器仍留在槽内，即便断电也应取得书面的暴露温度要求。化学兼容性还要另行确认。
# bath|询价单要写哪些工况？
|条件|每个阶段分别记录
|化学组成|完整配方、浓度、添加剂及杂质
|温度|正常值、短时最高值与清洗温度
|槽体|局部最低液位、沉积、循环及拆卸空间
|加热器|发热区尺寸、允许表面负荷及独立保护
对{over-the-side-immersion-heater|槽边挂入式组件}，应在图纸上对照发热区与最低液位，并与加热器厂家、化学品供应商核实支架、防护罩和密封材料。[2][4]
# faq|常见问题
? PTFE 包覆金属管与实心 PTFE 件一样吗？
两者的基材与结构不同。应索取包覆层下方的材料说明，以及厂家对包覆层的检查与更换标准。
? 可以沿用金属管的表面负荷吗？
先取得所选组件在实际槽液中的允许值，再用{low-watt-density-heating-element|有效面积计算方法}核算。[4]
? PTFE 防护罩能将石英管与液体隔开吗？
开孔式护罩能减少周围物件与石英管的直接碰撞。仍要单独核实裸露石英的适用性。[3]`]
},
{
 slug:'drum-heater',subject:1,kind:0,published:'2026-12-17',visual:'drumLoads',
 refs:['DIB','DBN','DIS','Q','NGL'],tool:'calculators#drum-time',
 tags:'drum heater 55 gallon barrel heaters blanket band silicone rubber drum immersion heater heating time viscosity liquid fill 55加仑 桶加热器 加热毯 加热带 桶内液体 升温时间',
 title:['55-gallon drum heaters and liquid warm-up time','55 美制加仑桶的加热方式与升温时间'],
 intro:['A blanket or band heats through the drum wall. An immersion heater places its heated surface in the contents. Choose the path that the container and liquid can tolerate, then calculate warm-up from the actual fill and the average power reaching it.','加热毯与加热带通过桶壁传热，浸入式则把发热表面置于物料中。先按桶体和液体的耐受条件选择传热路径，再用实际装液量与传给液体的平均功率估算升温时间。'],
 body:[`# options|Which heater fits a 55-gallon drum?
|Style|Where heat enters|Check first
|Insulated blanket|A broad section of wall|Active height, wall material and contact [1]
|Silicone band|A narrower wall zone|Permitted position, liquid level and local wall temperature [2]
|Immersion unit|Directly through the wetted sheath|Bung opening, compatible fluid and minimum cover [3]
A wrap can cover more wall than it heats. Check the {flexible-heating-elements|active area of the flexible heater}. For example, one Tempco full-coverage blanket heats the lower 67% and leaves the upper 33% unheated. The same maker offers an immersion design for a 2-inch bung on a metal drum. Verify the individual model against the container drawing. [1][3]
For a larger rectangular container, check the {ibc-tote-immersion-heater|IBC heater drawing and 800 L calculation} before reusing drum assumptions.
# energy|How long will a partial fill take?
Assume 40 US gal of well-mixed liquid at 1 kg/L and 4.18 kJ/(kg·K). A 20 °C rise takes about 151.42 × 4.18 × 20 = 12,659 kJ. With a 2 kW average input and 0.25 kW average losses, the liquid receives 1.75 kJ/s. Divide the energy by this rate, then by 60 to get minutes. [4][5]
@ drumLoads|At the same net power, time scales with liquid mass. These are separate batch volumes for comparison. Follow the container’s fill and expansion limits.
! drum-time
The result is a bulk energy estimate. It excludes the drum’s heat capacity, melting and evaporation. If the controller cycles, use average input over the interval. For instance, a 2 kW element energized for 60% of the time averages 1.2 kW before losses. Include vessel heat capacity in a separate {immersion-heater-sizing|power requirement calculation}. [4]
# faq|Common questions
? Why is the wall warm while the center is cold?
A viscous liquid may circulate slowly. Compare a representative product reading with the wall reading and check the permitted wall temperature before considering more power.
? Can a metal drum blanket heat a plastic drum?
Check the exact product approval. The cited blanket has separate control ranges for metal and poly drums. The container and contents impose their own limits. [1]
? What if heat loss equals average input?
Net heating power is zero in this model. The liquid cannot reach a higher temperature under those conditions. Recheck measured input, insulation and ambient conditions.`,
`# options|55 加仑桶用哪种加热器？
|形式|热量从哪里进入|先核对什么
|保温加热毯|较大范围的桶壁|实际发热高度、桶壁材料和贴合情况 [1]
|硅橡胶加热带|较窄的桶壁区域|允许位置、液位与局部壁温 [2]
|浸入式|直接通过接液护套|桶口尺寸、介质兼容性与最小覆盖深度 [3]
包覆面积可能大于发热面积，需核对{flexible-heating-elements|柔性加热片有效面积}。例如 Tempco 的一款全包式加热毯只有下方 67% 发热，上方 33% 不发热。该厂家另有适用于金属桶 2 英寸桶口的浸入式设计。应将具体型号与桶体图纸逐项核对。[1][3]
换用更大的矩形容器时，先查{ibc-tote-immersion-heater|吨桶加热器图纸与 800 L 算例}，再判断原先的桶加热假设能否沿用。
# energy|没有装满时需要加热多久？
假设装入 40 美制加仑混合均匀的液体，密度为 1 kg/L，比热容为 4.18 kJ/(kg·K)。升温 20 °C 需要约 151.42 × 4.18 × 20 = 12,659 kJ。平均输入 2 kW，平均散热 0.25 kW，液体每秒获得 1.75 kJ。用热量除以每秒净输入，再除以 60 得到分钟数。[4][5]
@ drumLoads|净功率和物性相同时，时间与液体质量成正比。图中两种批量仅供比较，实际装量应符合容器限值并留出膨胀空间。
! drum-time
结果估算液体整体升温，未计桶体吸热、熔化与蒸发。若控制器间歇通电，要用该时段的平均功率。例如 2 kW 元件只在 60% 的时间通电，扣除散热前的平均功率为 1.2 kW。若要计入桶体热容，可另用{immersion-heater-sizing|所需加热功率计算器}。[4]
# faq|常见问题
? 为什么桶壁热了，中心仍然冷？
黏稠液体可能循环缓慢。先对比有代表性的物料温度与壁温，检查允许壁温后再评估功率。
? 金属桶加热毯能用于塑料桶吗？
要看具体产品的适用范围。所引加热毯对金属桶和塑料桶列出不同的温控范围。桶体和物料也各有温度限制。[1]
? 如果散热等于平均输入功率会怎样？
模型中的净加热功率为零，按该工况无法继续升温。应复核实测输入、保温情况与环境温度。`]
}
]
