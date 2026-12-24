export const noiseSources={
 ADnoise:['Analog Devices','CN-0384 Rev. A · Thermocouple Measurements and Results, Figures 6 and 8','https://www.analog.com/media/en/reference-design-documentation/reference-designs/cn0384.pdf'],
 ORnoise:['Electronics Cooling','Alfonso Ortega · Effects of electrical noise on thermocouple measurements','https://www.electronics-cooling.com/2002/08/effects-of-electrical-noise-on-thermocouple-measurements/'],
 TIinput:['Texas Instruments','Joseph Wu · A Basic Guide to Thermocouple Measurements, junctions and sensor diagnostics','https://www.ti.com/lit/an/sbaa274a/sbaa274a.pdf']
}
export const noiseGuide={
 slug:'thermocouple-noise',subject:0,kind:2,img:2,published:'2026-12-24',
 tool:'calculators#tc-sensitivity',refs:['N','ADnoise','ORnoise','TIinput'],
 title:['Thermocouple noise: why readings jump and how to fix them','热电偶信号干扰与温度读数跳动的原因及解决方法'],
 tags:'thermocouple noise erratic readings fluctuations EMI shield grounding 50 60 Hz VFD signal filtering jump calculator 热电偶 干扰 跳动 变频器 屏蔽 接地 工频 滤波 噪声',
 intro:['The motor starts and a Type K display jumps from 99 to 101 °C. Did the process really heat up? Around 100 °C, just 80 µV peak to peak across the input can produce a 1.93 °C swing. Check the timing of the jump against the motor log and an independent probe before changing the filter.','电机一启动，K 型热电偶的显示值就从 99 °C 跳到 101 °C。介质真的升温了吗？在 100 °C 附近，输入两端只要叠加 80 µV 的峰峰值干扰，读数就能相差约 1.93 °C。先对齐电机启停记录和独立测点的温度曲线，再决定是否调整滤波。'],
 body:[`# diagnosis|What else changed at the same instant?
Save the original samples, channel status and event times. Compare a nearby, independently logged probe of similar response speed. A pump start can change both flow and electrical load. A spike on the same sample across unrelated zones points toward a shared measurement path. A change that travels downstream with the fluid supports a real process event.
|Pattern|First check|What to do next
|Spikes when a drive starts|Compare unrelated channels and drive events|Inspect parallel runs of sensor and motor cables. Check the module’s common-mode limits.
|One channel drops out with vibration|Look for open-sensor flags and strain at the plug|Have the terminals, connector and extension wire inspected under safe isolation.
|Several channels drift together as the cabinet warms|Compare raw millivolts and terminal temperature|Check {cold-junction-compensation|cold-junction compensation} and uneven terminal heating.
|A slow beat appears at a new logging rate|Compare conversion rate with display refresh|Check input filtering and aliasing before adjusting the controller.
|A steady error grows as temperature rises|Check the input type and extension alloy|Verify {type-k-thermocouple-wiring|wire type and polarity} end to end.
Treat a sudden high reading as a possible real overtemperature until independently checked. Keep trips and protective earth in service. Before touching conductors, have qualified personnel put the process in a safe state, isolate energy sources, lock out and verify absence of hazardous voltage.
# bench|How much noise did a real input measure?
Analog Devices measured a Type T thermocouple at ambient temperature on inputs AIN2 and AIN3 of an AD7124 design. For each configuration, compare the connected reading with the typical shorted-input noise quoted alongside it. The bars show RMS voltage, a measure of fluctuation around the mean. [2]
!nchart
In the 50 samples/s configuration the connected value was 70 nV RMS. At 25 samples/s it was 220 nV RMS. The second configuration provides simultaneous 50 and 60 Hz rejection. Power mode, output rate and filter all changed together, so the difference cannot be assigned to the filter alone. [2]
The report gives typical noise levels. It does not provide a motor-start trace or a shielding trial. A shorted input represents the electronics baseline under those conditions. Subtracting the two bars cannot isolate cable pickup. These RMS values also cannot predict the largest spike in a shift.
# model|How many degrees can 80 µV produce?
The opening example assumes constant junction temperatures and a sinusoidal differential voltage. With correct cold-junction compensation, add and subtract half the peak-to-peak voltage from the reference EMF at the hot junction, then convert both limits back to temperature using NIST functions. At 100 °C for Type K the limits are 99.03 and 100.97 °C. The span uses unrounded values. [1]
!nmodel
Try 20 ms at 50 Hz. A trailing average over one complete cycle cancels the ideal sine. Keep the window and switch to 60 Hz. The same interval now spans 1.2 cycles and passes about 15.6% of the amplitude. A 100 ms window spans five and six cycles respectively, but also delays a slowly varying signal by about 50 ms.
= Aout / Ain = |sin(π f T) / (π f T)|
Here f is in hertz and T in seconds. The curve uses a continuous rectangular average in voltage before temperature conversion. A controller’s digital filter can behave differently. A burst from a drive or a clipped input will not follow this single-frequency prediction.
# fixes|Trace the path from the probe to the input
First check the cable route. A long run parallel to a motor feeder increases the opportunity for pickup. Separate signal and power routes according to the equipment instructions, keep the correct pair together and minimize loop area. A twisted pair helps reduce magnetic pickup. Terminate shields according to the input and drive manufacturers’ grounding design. [3]
Then check the return path. A {thermocouple-junction-types#loop|grounded tip} on a metal vessel can complete a loop through an earth-referenced input. A voltage shared by both leads is common mode. Unequal impedances can turn some of it into differential voltage. Check allowable common mode and isolation between channels as well as to earth. Never lift protective earth to test this idea. [2][4]
To narrow down one channel, a qualified technician can use a compatible isolated thermocouple simulator on a safely isolated test setup. Compare injection at the module with injection through the existing extension pair under matched conditions and the correct reference-junction settings. If only the remote test is noisy, inspect the run and its terminals. A simulator may remove the original ground path, so a quiet test cannot clear the installed probe.
Finally, check the acquisition rate. Without adequate filtering, a 49 Hz component sampled at 10 samples/s can appear as a 1 Hz oscillation. Slowing the screen refresh cannot undo aliasing. Verify the input filter and settling time, then test the total delay against the required {thermocouple-response-time|temperature response time}.
# compare|Did the fix work?
Compare two steady periods with the same sample interval, load sequence and filter settings. Change one item, such as routing. Keep the mean in view. A quieter trace can still hide a bias. Review fault flags separately and retain spikes in both records.
!nlog
Repeat over several normal switching cycles. Check the largest excursion against the process limit and the mean against an independent reference. Confirm that a real change is still detected in time using an approved test. There is no universal acceptable swing.
# faq|Common questions
? Should I replace the probe with an ungrounded one?
It may interrupt a conductive path through the sheath. It cannot remove pickup along the cable. Confirm isolation ratings and response time before specifying a replacement. [4]
? Can I convert every 50 Hz disturbance into degrees?
Only the differential component reaching a linear input belongs in this calculation. A lead-to-earth reading alone does not tell you what the amplifier sees across the pair.
? Why does a single reading suddenly hit the scale limit?
An intermittent open circuit may trigger a configured burnout indication. Check status bits, timestamps and the instrument manual, then follow the {thermocouple-failure-symptoms|probe fault checks}. Do not average fault codes into a temperature. [4]`,
`# diagnosis|跳动那一刻，还有什么发生了变化？
先保留原始采样值、通道状态和事件时间，再找一个位置相近、响应速度相当、独立采集的温度测点作对照。以水泵启动为例，流量和电气负载会同时变化。几个互不相干的温区在同一个采样点出现尖峰，优先查共用的采集回路。如果温度变化沿流向先后到达不同测点，则要考虑真实的工艺变化。
|读数特征|先核对什么|下一步怎么查
|变频器启动时出现尖峰|其他温区是否同步跳动|检查信号线与电机线平行走线的长度，核对输入模块的共模范围。
|振动时单路掉数|有无断偶报警，插头是否受拉|安全隔离后检查端子、接插件和补偿导线。
|机柜升温，多路一起缓慢偏移|原始毫伏值和端子温度|检查{cold-junction-compensation|冷端补偿}及端子排受热是否均匀。
|改了记录频率后出现慢周期波动|实际转换速率和显示刷新率|先查输入滤波和混叠，再考虑调整控制参数。
|温度越高，稳定偏差越大|仪表分度号和补偿导线型号|逐段核对{type-k-thermocouple-wiring|导线材质与极性}。
突然出现高温读数时，在独立核实前按可能真实超温处理。保留保护接地和超温联锁。接触导线前，由合格人员将工艺置于安全状态，隔离能源、上锁挂牌并验电。
# bench|实测对比：接上热电偶后，噪声有多大？
Analog Devices（ADI）在环境温度下，把 T 型热电偶接到 AD7124 方案的 AIN2 和 AIN3 输入端。下面把两组实测结果与报告在相应配置下给出的输入短接典型值放在一起。柱长表示噪声有效值（RMS），反映信号围绕均值的波动大小。[2]
!nchart
接入热电偶时，每秒 50 次采样的配置测得典型噪声为 70 nV RMS，每秒 25 次的配置为 220 nV RMS。后者能同时抑制 50 Hz 和 60 Hz 工频干扰。两次试验同时改变了功耗模式、输出速率和滤波器，因此无法把差异单独归因于滤波器。[2]
报告提供的是典型噪声水平，未记录电机启停波形，也没有比较加装屏蔽层前后的效果。输入短接值可用来了解采集电路本身的噪声水平。直接把两根柱子的数值相减，无法分离出线缆引入的干扰。这些有效值也无法预测一个班次内最大的尖峰。
# model|80 µV 的干扰会让温度跳几度？
开头的算例假定冷热端温度稳定，输入两端叠加正弦差模干扰。冷端补偿正确时，在热端对应的标准热电势上分别加、减一半的干扰峰峰值，再用 NIST 参考函数反算温度。K 型在 100 °C 时，两个端点约为 99.03 °C 和 100.97 °C。温差由未取整的端点计算。[1]
!nmodel
把平均窗口调到 20 ms，50 Hz 的一个完整周期恰好落在窗口内，理想正弦波的正负部分相互抵消。保持窗口不变，切换到 60 Hz，窗口只覆盖 1.2 个周期，仍会留下约 15.6% 的振幅。若选 100 ms，可分别覆盖 5 个和 6 个周期，但缓慢变化的信号也会延迟约 50 ms。
= Aout / Ain = |sin(π f T) / (π f T)|
式中 f 的单位是 Hz，T 的单位是秒。图中先对电压做连续矩形窗平均，再换算温度。实际控制器的数字滤波特性可能不同。变频器产生的脉冲串或输入过载削顶，都超出了这个单频模型的适用范围。
# fixes|沿着探头、线缆和仪表逐段排查
先看走线。热电偶线与电机动力线长距离平行敷设，更容易耦合干扰。按设备要求分开走线，让配对导线紧靠，减小回路面积。选用匹配分度号的双绞线有助于减小磁场感应。屏蔽层接在哪里，要结合输入模块与变频器厂家的接地设计确定。[3]
再看回流路径。金属容器上的{thermocouple-junction-types#loop|接壳式热电偶}可能通过对地有通路的仪表输入形成地环路。两根引线相对于地同时出现的电压变化属于共模干扰，两侧阻抗不平衡时，一部分会转为差模电压。核对允许共模范围、通道间隔离和对地隔离。严禁断开保护接地来试验。[2][4]
如果只有一路异常，合格人员可在安全隔离的测试条件下，用匹配的隔离式热电偶模拟器做两次对照。一次从模块端输入，另一次从现场端经原有补偿线输入。两次保持工况一致，并核对冷端补偿设置。只有远端输入时跳动，优先查这段线路和端子。模拟器可能改变原来的接地通路，两次都稳定也不能排除现场探头的问题。
最后看采集速度。若前端滤波不足，每秒采样 10 次时，49 Hz 的干扰可能显示为每秒波动一次。降低屏幕刷新率无法消除已经发生的混叠。核对输入滤波和建立时间后，还应结合{thermocouple-response-time|探头响应时间}验证整条测量链的延迟。
# compare|整改后怎样判断有没有改善？
取两段稳定工况下的记录，保持采样间隔、负载启停顺序和滤波设置一致。一次只改变一个条件，例如线缆路径。除了看曲线是否平稳，还要比较平均值，避免忽略新增的偏差。单独核对故障标志，两段数据都要保留尖峰。
!nlog
覆盖多个正常启停周期，核对最大偏离量是否满足工艺要求，再用独立参考测点检查平均偏差。按批准的试验方案确认真实温度变化仍能被及时检测。可接受的波动幅度取决于工艺要求。
# faq|常见问题
? 换成绝缘式热电偶就能解决跳动吗？
如果干扰通过护套形成的导电回路进入，绝缘式测量端可能有帮助。沿线缆耦合进来的干扰仍然存在。换型前要核对隔离等级和响应速度。[4]
? 测到对地有 50 Hz 电压，可以直接换算成温差吗？
计算器只适用于输入在线性范围内、两根信号线之间的差模电压。仅凭一根线对地的电压，无法确定放大器实际收到的差模干扰。
? 为什么有时一个采样点突然冲到量程上限？
接触不良造成的瞬间开路，可能触发仪表设定的断偶指示。先对照状态位、事件时间和仪表手册，再按{thermocouple-failure-symptoms|热电偶故障特征}检查。故障码应单独处理，不能当成温度参与平均。[4]`]
}
