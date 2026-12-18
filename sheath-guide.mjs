export const sheathGuide={
 slug:'tubular-heater-sheath-failure',subject:1,kind:2,img:1,published:'2026-12-18',
 tool:'calculators#watt-density',refs:['IM23','SONG18','GSB','LV','LOCK','CR','E'],
 title:['Why tubular heater sheaths rupture and how to prevent repeat failures','电加热管爆管原因分析及解决方法'],
 tags:'tubular heater split sheath rupture immersion heater exploded pinhole failure analysis pitting chloride stress corrosion cracking dry firing overvoltage magnesium oxide 电加热管爆管 电热管开裂 鼓包 穿孔 点蚀 干烧 结垢 绝缘 漏电',
 intro:['A split in a heater can be the last damage to occur. In one failed Incoloy 800 immersion heater, a thin spot measured just 189.7 µm against 824.8 µm nearby. Investigators traced the damage from external corrosion to water entry and then to cracking inside the sheath.','电加热管上最显眼的裂口，可能是最后才出现的损伤。一支失效的 Incoloy 800 浸入式加热管，局部壁厚只有 189.7 µm，约为同一截面参考厚度的 23%。研究人员发现，外壁先腐蚀穿孔，水进入管内后，内壁才出现应力腐蚀裂纹。'],
 body:[`!sheath
# first|What to do when a heater leaks or splits
Stop heating. Treat the vessel, liquid and exposed metal as potentially energized. Keep people clear. Have qualified personnel isolate and lock out all energy sources, verify absence of voltage, then cool, isolate and depressurize the equipment under site procedures before removal. Do not reset a trip to see whether a leaking element still heats. [4][5]
A ground fault, a broken resistance wire and a ruptured sheath describe three different observations. A failed seal can let moisture into the insulation without a visible split. A wire can burn open while the sheath remains intact. Even a normal resistance between the terminals cannot clear a suspect sheath for service. [3][4]
Before anyone cleans the element, photograph the whole assembly and each damaged spot with a scale. Mark the installed orientation, liquid line, bends, supports, welds and heated length. Preserve the deposits and the controller log, especially the last level, flow and power changes before the trip.
# evidence|A rust spot with a hole underneath
Ibrahim and MacIntyre examined a double-loop water heater. Their team chose a corroded area with no obvious rupture under the deposit. After controlled cleaning in the laboratory, a hole was visible near its center. The images show the same spot with different imaging methods. [1]
!pitphotos
A surface photograph can tell you where to take a section. It cannot tell you how much metal is left under a crust. In a separate cross-section in Figure 8, the authors marked two thicknesses. The two measurements differ by 0.6351 mm. [1]
= Remaining thickness ratio = 189.7 / 824.8 ≈ 23.0%
That difference is about 77.0% of the reference thickness. Both measurements came from one failed specimen. They give no corrosion rate, minimum safe thickness or time to rupture. A thickness survey should include adjacent intact material and the other elements in the same bank.
!shell 0
# sequence|Why the crack started on the inside
The team observed pitting and thinning on the water side. Near the perforations, branching cracks extended from the inner surface toward the outside. The authors concluded that water entered through the initial holes and created conditions for secondary stress corrosion cracking (SCC). A crack that grows outward can therefore have an external corrosion event earlier in its history. [1]
The bent tube also showed local differences in hardness. Compare like positions through the wall. A reading next to a crack cannot be paired with an arbitrary point at the center of an unaffected section.
|Position|Unaffected, HV10|Near SCC, HV10
|Mid-wall|126|200
|Near inside surface|130|192
|Near outside surface|128|183
|Immediately beside crack|No matching reading|215
At mid-wall the difference was 74 HV10. Higher hardness is consistent with local work hardening during forming. It does not measure tensile residual stress directly. For repeat damage at the same bend, check bend geometry, local thinning, forming records and cracks on a section away from the visible opening. [1]
!shell 1
Energy-dispersive X-ray spectroscopy (EDS) detected chlorine in material sampled in damaged regions. In zone A the reported values ranged from 0.85% to 2.67%. Zone B gave 0.52% to 3.02%, with two further readings of 0.46% and 0.60% inside the opening. These are local analyses. Obtain separate water samples and cleaning records to evaluate exposure to chlorides. [1]
!shell 2
# split|A bulge and a lengthwise split can tell another story
Song and colleagues examined a 316L stainless steel heater tube from a heat-storage tank. The tube showed a bulge and a lengthwise rupture. The investigators linked surface defects from tube drawing to the start of corrosion. Water entering the tube reacted with the magnesium oxide filler to form magnesium hydroxide. Expansion of the filler increased internal pressure against an already damaged wall. [2]
= MgO + H₂O → Mg(OH)₂
This case shows why a long split warrants examination of both the wall and the filler. Ask the laboratory to identify the phases in the filler, inspect the fracture and locate any entry path. A bulge alone cannot establish hydration. The Incoloy case above involved a different secondary mechanism.
# diagnosis|Match the repair to the evidence
|Observation|Evidence to collect|What to change if confirmed
|Pinholes beneath deposits|Retain scale, inspect pit sections and check water chemistry and cleaning history.|Address deposit formation and review {heater-sheath-materials|alloy compatibility} at the actual sheath temperature.
|Damage near the liquid line or a trapped gas pocket|Compare the exposed segment with the active zone and minimum operating level. Check fill and vent records.|Keep the heated length submerged. Correct venting and verify the low-level trip before restart.
|One section covered by heavy scale or sludge|Map deposits against the hot zone. Check circulation, inlet blockage and flow history.|Restore circulation, remove deposits using an approved method and review local watt density.
|Split at a bend, weld or support|Identify the crack origin, compare adjacent sections and look for rubbing, constraint or a seam discontinuity.|Correct the confirmed forming, welding or mounting problem. Inspect other units from the same batch.
|Several heaters fail after rewiring|Compare each element rating against the connection drawing, branch records and actual load.|Have a qualified electrician correct the circuit and verify the protective devices. [3][4]
A submerged heater can overheat locally if scale insulates it or flow stalls. Conversely, a melt mark can be a later electrical fault after water has entered. Establish the sequence with level, flow and protection records before assigning heat as the initial cause. [3][4]
# voltage|What a 10% voltage increase can explain
At constant resistance, power follows the square of the voltage across the individual element. For a 2,000 W element rated at 220 V, a recorded element voltage of 242 V would imply 2,420 W. The extra 420 W raises average {tubular-heater-watt-density|watt density} by 21% if the heated area is unchanged. [6][7]
= P₂ / P₁ = (V₂ / V₁)²     ·     q = P / heated area
Use actual element voltage in the model. Line-to-line supply voltage may differ from the voltage across each element in a three-phase bank. Temperature-dependent resistance, duty cycling and current limiting also change actual power. Use recorded data only. Never recreate an overload or a dry-fire event to test a theory.
!shell 3
# restart|Before putting the replacement into service
Replace a breached element and inspect adjacent elements. Match the rating, {tubular-heater-cold-ends|cold ends}, mounting, sheath alloy and heated area to the application. Confirm that the vessel and fitting retain their required pressure rating. A blanket wall thickness recommendation cannot account for temperature, external pressure, material and supports.
Have qualified personnel verify earth continuity, insulation to the sheath, supply connections, the independent overtemperature limit and applicable level or flow interlocks according to the manufacturer and site procedure. Fill and vent the system as specified before energizing. Record initial current, temperature, flow and insulation test conditions as a baseline. [4][5]
# faq|Common questions
? Does a rupture mean the watt density was too high?
A failed tube may have suffered localized corrosion or lost cooling even at its rated load. Compare where the damage occurred with the conditions there. The {tubular-heater-watt-density-vs-service-life|surface load and service life study} explains why a wire burnout is a different test endpoint.
? Is a 1 mm seamless tube always safer?
No single wall thickness qualifies a heater for every pressure and temperature. A liquid surrounding a sheath normally applies external pressure. Expansion inside a breached tube loads it differently. Review the actual design conditions and the manufacturer's rating.
? Can a heater that still passes a continuity check go back in?
Continuity checks the conductive path between terminals. It cannot prove the condition of the insulation or pressure boundary. Remove a visibly breached element from service even if the wire is continuous. [3][4]
# method|Measurements, calculations and image credits
The CSV contains 18 measurements from a single failed heater in Ibrahim and MacIntyre (2023). Two thickness values come from Figure 8, seven hardness readings from Table 5 and nine Cl readings from Tables 2–4. EDS percentages retain the paper’s notation. The bars compare spectra on a common scale. They do not represent elapsed time. [1]
Figures 2, 8, 11, 20 and 21 are reproduced unchanged under CC BY 4.0. The interactive comparisons and ratios are our calculations. The 316L case comes from a separate study. The voltage example is a model and does not describe either failed heater. [1][2]`,
`!sheath
# first|发现爆管、漏水或跳闸，第一步怎么做？
立即停止加热，让人员远离可能带电的槽体、液体和外露金属。由合格人员按现场规程隔离能源、上锁挂牌并验电，待设备冷却、介质隔离和泄压确认后再拆检。发现护套破损或漏水，切勿反复合闸试烧。[4][5]
现场常把漏电跳闸、电阻丝烧断、护套破裂都叫作“爆管”。三者需要分开记录。封口受潮也会导致绝缘下降，电阻丝烧断时外管可能仍然完好。即使两个端子之间测得的电阻正常，也无法证明护套完整、对地绝缘合格。[3][4]
拆下来的管子先别急着除垢。先拍整组安装照片，再带标尺拍损伤特写。标出朝向、液位线、弯头、支撑、焊缝和发热段边界。保留垢样和控制器记录，尤其要保留跳闸前最后几次液位、流量和功率变化。
# evidence|锈斑下面藏着什么？
Ibrahim 和 MacIntyre 检查一支双 U 形浸入式加热管时，选了一处被腐蚀产物覆盖、外观看不出明显破口的位置。实验室分次清理后，锈斑中心附近露出一个孔。下面两张原图记录的是同一位置，成像方式不同。[1]
!pitphotos
表面照片能帮助定位取样点，却很难看出垢下还剩多少金属。论文图 8 另给出一张金相截面，标注了两处壁厚。减薄位置比参考位置薄了 0.6351 mm。[1]
= 剩余厚度比 = 189.7 ÷ 824.8 ≈ 23.0%
两者相差约 77.0%。这两个数来自同一失效件的不同位置，不能据此推算年腐蚀速度、最低安全壁厚或还能使用多久。现场做测厚对比时，还应检查受损区旁边的完整管壁和同组其他加热管。
!shell 0
# sequence|外壁先腐蚀，为什么裂纹反而从内壁开始？
研究人员在接触水的外壁发现点蚀和局部减薄。在穿孔附近，分叉裂纹却从内壁向外扩展。论文结论给出了先后顺序。外壁先腐蚀穿孔，水进入管内的绝缘填料，局部才具备发生应力腐蚀开裂（SCC）的条件。因此，裂纹从内向外扩展，与外壁先穿孔并不矛盾。[1]
弯管区域还出现了明显的硬度差异。比较时要把壁厚中部与中部、近内壁与近内壁配对。紧邻裂纹的测点没有一一对应的正常区读数。
|测点位置|未受影响区 HV10|开裂附近 HV10
|壁厚中部|126|200
|靠近内壁|130|192
|靠近外壁|128|183
|紧邻裂纹|无对应测点|215
壁厚中部相差 74 HV10。较高的硬度与弯制时发生局部加工硬化的解释相符，但硬度值不能直接换算成残余拉应力。如果多支管子反复在同一弯头损坏，建议核对弯曲几何尺寸、局部减薄和成形记录，并在破口之外取截面检查有无早期裂纹。[1]
!shell 1
研究人员还用能量色散 X 射线光谱（EDS）检测了损伤区的局部材料。A 区各测点的氯元素读数为 0.85% 至 2.67%，B 区为 0.52% 至 3.02%，B 区孔内另有两个测点，分别为 0.46% 和 0.60%。这些数值不能代表槽水的氯离子浓度。要确认介质条件，还需单独取水样并核查清洗剂及用水记录。[1]
!shell 2
# split|管壁鼓包、沿长度方向裂开，还要查什么？
另一项研究检查了蓄热水箱内的 316L 不锈钢电加热管。这支管子的管壁鼓起，裂口沿着管长方向延伸。Song 等人发现，拉拔加工留下的表面缺陷成了腐蚀起点。水进入管内后与氧化镁填料反应，生成氢氧化镁，填料膨胀，对已经受损的管壁施加了内压。[2]
= MgO + H₂O → Mg(OH)₂
遇到类似纵向裂口，取样时要把管壁和填料一起保留下来。可请实验室鉴定填料物相、检查断口，并寻找水进入护套的通道。仅凭一个鼓包还不能判定发生了水化膨胀。前面的 Incoloy 800 案例中，进水后的主要证据是应力腐蚀裂纹。
# diagnosis|按损伤位置查原因，确认后再处理
|现场现象|优先核对的证据|原因确认后的处理
|垢层下出现针孔|留取垢样，观察腐蚀坑截面，查水质和清洗记录|控制沉积物来源，按实际管壁温度复核{heater-sheath-materials|护套材质与介质的相容性}。
|破口靠近液位线或积气处|将露出液面的部分与发热段、最低运行液位对照，查补液和排气记录|确保发热段始终浸没，纠正积气问题，复验低液位联锁。
|局部厚垢或污泥包覆|标出沉积区与发热区的重叠位置，查循环、入口堵塞和流量记录|恢复循环，按许可方法清理沉积物，复核局部表面负荷。
|反复在弯头、焊缝或支撑处开裂|找裂纹起点，对比邻近截面，查摩擦、热膨胀受限或焊缝缺陷|针对已确认的成形、焊接或安装问题整改，检查同批次元件。
|改接线后多支管子陆续损坏|按接线图逐支核对额定电压、支路记录及实际负载|由合格电工纠正接线，确认各项保护功能。[3][4]
加热管完全浸在水里，仍可能因局部结垢或循环停滞而过热。反过来，破口附近有熔融痕迹，也可能是进水后发生电气故障留下的。判断过热是否先发生，关键是把损伤位置与液位、流量、保护动作的时间记录对应起来。[3][4]
# voltage|端电压高了 10%，能解释多少功率变化？
在电阻近似不变时，功率与单支元件两端电压的平方成正比。以额定 220 V、2,000 W 的加热管为例，假如运行记录显示端电压为 242 V，计算功率就是 2,420 W。多出的 420 W 会让相同发热面积上的平均{tubular-heater-watt-density|表面负荷}提高 21%。[6][7]
= P₂ ÷ P₁ = (U₂ ÷ U₁)²     ·     表面负荷 = 功率 ÷ 有效发热面积
三相系统要看元件实际承受的端电压，不能一律拿电源线电压代入。热态电阻变化、间歇通电和限流都会影响实际功率。用已有记录做复核即可，不要通过人为过压或干烧来验证猜测。
!shell 3
# restart|换管以后，恢复运行前还要确认什么？
更换已破损的元件，同时检查相邻管子。核对额定参数、{tubular-heater-cold-ends|非发热段长度}、固定方式、护套材质和有效发热面积。承压设备还要核实容器与连接件的压力等级。温度、外压、材料及支撑方式不同，不能单靠一个通用壁厚数值判断是否安全。
由合格人员按制造商要求和现场规程核验保护接地、对护套绝缘、供电接线、独立超温保护及适用的液位或流量联锁。按规定完成充液和排气后方可通电。保存初次运行电流、温度、流量以及绝缘测试条件，作为后续排查的基准。[4][5]
# faq|常见问题
? 爆管就说明表面负荷选高了吗？
额定负荷下也可能发生局部腐蚀或散热恶化。先看破损位置和当时工况。上一篇{tubular-heater-watt-density-vs-service-life|电加热管表面负荷与使用寿命}中的断路试验，记录的是电路中断，不能当作护套破裂试验。
? 换成 1 mm 厚的无缝管就能避免爆管吗？
没有适用于所有压力和温度的统一壁厚。浸没在液体中的护套通常承受介质外压，进水后内部填料膨胀则会产生另一种受力状态。需要依据实际设计条件和制造商的额定参数选型。
? 万用表测得两端导通，能继续用吗？
导通只能说明端子之间存在电流通路，无法证明绝缘层或承压边界完好。已确认护套破损的元件应退出使用，即使电阻丝仍然导通。[3][4]
# method|数据来源、计算口径与图片授权
CSV 共收录同一支失效加热管的 18 个实测值。两处壁厚来自论文图 8，七个维氏硬度值来自表 5，九个氯元素能谱读数来自表 2 至表 4。能谱百分数保留原文口径，各区柱形图使用相同刻度。测点编号不代表时间顺序。[1]
图 2、8、11、20、21 均为 Ibrahim 和 MacIntyre 于 2023 年发表的原图，按 CC BY 4.0 许可使用，图片未修改。交互图与比例为本站根据原始数值计算绘制。316L 纵向胀裂来自另一项研究。电压算例仅用于说明定阻关系，与两个失效件的实际供电记录无关。[1][2]`]
}
