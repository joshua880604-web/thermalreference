export const responseGuide={
 slug:'thermocouple-response-time',subject:0,kind:2,img:2,published:'2026-12-24',
 tool:'calculators#temperature-error',refs:['SABpdf','SABweb','TCDstep','DWOstep'],
 title:['Thermocouple response time and time constant','热电偶响应时间与时间常数'],
 tags:'thermocouple response time chart time constant calculator grounded vs ungrounded diameter sheath t50 t63 t90 delay thermal lag transient 热电偶 热响应时间 时间常数 计算器 热惯性 铠装 接壳 绝缘 外径 动态响应',
 intro:['How fast is a 3 mm thermocouple? In SAB’s water test the welded junction reached 90% of the temperature change in 0.75 s. The insulated junction took 2.90 s. In air, both took 80 s. The difference matters if you have one second to detect a change.','外径同为 3 mm，热电偶能在 1 秒内跟上温度变化吗？以完成温差的 90% 为准，SAB 的水中试验里，接壳式用了 0.75 秒，绝缘式用了 2.90 秒。换到空气中，两者都用了 80 秒。'],
 body:[`# measured|Compare seven sheath diameters
!response
For a one-second requirement in water, look at the 3 mm row first. Only the welded tip meets that target. Now select 1.5 mm. Even the insulated tip reaches 90% in 0.60 s. A smaller probe can be worth evaluating when electrical isolation matters. Check strength, vibration and corrosion limits before changing the diameter. [1]
A grounded junction gives heat a short path from the sheath to the weld. When heat transfer from the fluid to the sheath is slow, changing the junction may have little effect. At 0.5 mm in air the welded tip even took 0.5 s longer. SAB gives no repeatability data for that difference. See {thermocouple-junction-types|junction construction and ground loops} before choosing a tip. [1][2]
# meaning|What do t50, t63.2 and t90 mean?
Imagine moving a probe from 20 °C into a stable 80 °C bath. The temperature step is 60 °C. At t90 the probe has covered 54 °C of the step and reads 74 °C. The remaining 6 °C is dynamic lag. A calibration correction for a steady offset cannot remove this lag.
|Point|Fraction of step|Reading|Time for a first-order probe
|t50|50%|50 °C|0.693 τ
|t63.2|≈ 63.2%|57.93 °C|1.000 τ
|t90|90%|74 °C|2.303 τ
|t95|95%|77 °C|2.996 τ
Under a first-order model with no dead time, one time constant τ brings the sensor through 1 − exp(−1) of the change. Use the same fractions for cooling. A drop from 80 to 20 °C gives a t90 reading of 26 °C. [2][3]
# calculator|Response time calculator
!tau
For an ideal temperature step, Ti is the initial reading, Tf is the final equilibrium temperature, and t is elapsed time. The fraction f lies between 0 and 1.
= T(t) = Tf + (Ti − Tf) exp(−t / τ)
= t(f) = −τ ln(1 − f)
To estimate τ from a log, mark the instant the medium changed. Subtract that time from the time at which the reading crossed Ti + 0.63212 × (Tf − Ti). Record any logger filters and transport delays separately. When you only know t90, divide it by ln(10) for a first-order estimate. [2]
# check|Can one time constant fit both measurements?
For the 3 mm insulated probe in water, SAB reports t50 = 1.20 s and t90 = 2.90 s. Fitting the first-order curve to the halfway point gives τ ≈ 1.73 s. That curve predicts t90 ≈ 3.99 s, about 1.09 s later than the measured crossing. Fitting t90 instead gives τ ≈ 1.26 s. [1]
A quick check is t90 / t50. A single exponential gives about 3.32. This probe gives 2.42. For a 90% acceptance test, use the measured 2.90 s under matching conditions. The two reported times cannot reconstruct the complete transient or identify the cause of the mismatch. [2]
# log|Read response times from a test log
Paste two columns from a spreadsheet or open a CSV. Use seconds and °C, a decimal point and a comma, semicolon or tab between columns. Enter the step time on the logger clock and the two stable temperatures. The endpoint should come from a settled reading. A record cut short can make the probe look faster if you use the last sample as the endpoint.
!readlog
The demos are synthetic. In the heating example the step starts at 1 s. The reading crosses 92 °C, or 90% of the 80 °C change, at 5.33 s on the logger. Subtracting the start time gives t90 ≈ 4.33 s. The plot starts at elapsed time zero.
The tool uses the first crossing after the step, linearly interpolating between adjacent samples. It leaves a dash when no pair brackets the target. A brief noise spike can trigger an early crossing. The dashed curve uses the 63.2% crossing as τ with no added delay. Temperature samples stay in the browser.
# method|How to compare test reports
SAB publishes 56 time readings for mineral-insulated thermocouples. Both sources give the same values for forms A and B. The water speed is 0.2 m/s in both. For air the catalog says 2.0 m/s and the web table says 0.2 m/s. Until the manufacturer resolves that discrepancy, treat the air series as a separate comparison with uncertain velocity. The table does not specify a thermocouple letter type. [1][2]
TC Direct reports typical times to 63.2% for probes moved from air at 20 °C into boiling water. DwyerOmega gives calculated time constants for air at 65 ft/s (about 19.8 m/s). Neither series is mixed into the measured bars. [3][4]
For an installed probe, log the medium temperature alongside the probe reading, keep flow and immersion fixed, and repeat the same step. Report the sheath, junction, thermowell, sampling interval and filter settings. If the reference sensor is slow, its reading will also lag the actual step.
# faq|Common questions
? Does Type K specify response speed?
Type K specifies a thermoelectric relationship. Request a response test for the actual diameter, junction, medium and flow. Check the {thermocouple-protection-tubes#response|effect of a protection tube and end plug} on the complete assembly.
? Is an 80-second t90 the same as an 80-second time constant?
No. A first-order estimate from that t90 gives τ ≈ 34.74 s. The measured t90 stays 80 s. [1][2]
? Can I use a water rating for an air duct?
Use a test at a representative air speed. Also check for {thermocouple-measurement-errors#radiation|radiation from hot duct walls}, which can bias the final reading even after the probe settles.`,
`# measured|七种护套外径的实测对比
!response
假设水中测温要求在 1 秒内完成温差的 90%。先看 3 mm 这一行，只有接壳式达标。再选 1.5 mm，绝缘式只需 0.60 秒。如果现场需要电气隔离，可以先评估较细的绝缘式探头，再核对它能否承受振动、冲刷和腐蚀。[1]
接壳式（接地式）的焊点与护套直接接触，热量传到焊点的路径短。如果热量从介质传到护套这一步就很慢，改变焊点结构带来的改善可能很小。看空气中 0.5 mm 的一组，接壳式甚至慢了 0.5 秒。厂家没有给出重复试验的离散程度，凭这一点还不能认定哪种结构更快。选型时还应考虑{thermocouple-junction-types|测量端结构和地环路}。[1][2]
# meaning|t50、t63.2 和 t90 分别指什么？
把一支起始温度为 20 °C 的探头放入恒温 80 °C 的水浴，温差是 60 °C。到达 t90 时，探头已升温 54 °C，示值为 74 °C。此刻还差的 6 °C 来自响应滞后。即使静态校准完全准确，这个过程中仍会暂时读低。
|响应点|完成温差的比例|示值|一阶模型用时
|t50|50%|50 °C|0.693 τ
|t63.2|约 63.2%|57.93 °C|1.000 τ
|t90|90%|74 °C|2.303 τ
|t95|95%|77 °C|2.996 τ
在没有纯延迟的一阶模型里，经过一个时间常数 τ，示值完成温差的 1 − exp(−1)，约为 63.2%。降温也一样。从 80 °C 降到 20 °C 时，t90 对应的示值为 26 °C。[2][3]
# calculator|响应时间与时间常数计算器
!tau
假设介质温度瞬间改变，Ti 是初始示值，Tf 是最终平衡温度，t 是经过的时间，f 是已完成的温差比例，取值在 0 和 1 之间。
= T(t) = Tf + (Ti − Tf) exp(−t / τ)
= t(f) = −τ ln(1 − f)
从采集记录求 τ 时，先标出介质温度发生阶跃的时刻，再找示值到达 Ti + 0.63212 × (Tf − Ti) 的时刻。两个时刻之差就是按一阶模型估算的 τ。另行记录仪表滤波和传输延迟。若手头只有 t90，可用 t90 除以 ln(10) 估算 τ。[2]
# check|一个时间常数能还原两个测点吗？
看水中 3 mm 的绝缘式探头。SAB 给出的 t50 为 1.20 秒，t90 为 2.90 秒。用前者反推，τ 约为 1.73 秒。把它代入公式，预测的 t90 约为 3.99 秒，比实测晚了约 1.09 秒。如果改用实测 t90 反推，τ 又变成了约 1.26 秒。[1]
有个快速判断方法。单一指数曲线的 t90 / t50 约为 3.32，这支探头实测只有 2.42。若验收指标是达到 90% 的时间，在工况相符时应参考实测的 2.90 秒。仅凭两个时间点，无法还原完整升温曲线，也无法判断偏差究竟出在哪个传热环节。[2]
# log|从采集记录读取响应时间
可以直接从表格复制两列，也可以导入 CSV。第一列用秒，第二列用 °C，小数点用英文句点，列间用逗号、分号或制表符。按记录仪的时钟填写阶跃时刻，再填入变化前后的稳定温度。如果记录结束时温度还在上升，用最后一行代替稳定终温会让探头显得更快。
!readlog
升温和降温示例均为模拟数据。以升温为例，阶跃从第 1 秒开始，温度由 20 °C 升至 100 °C。达到 90% 温差对应 92 °C，记录仪时刻约为 5.33 秒。减去起点 1 秒，得到 t90 约为 4.33 秒。图中横轴从阶跃开始计时。
工具取阶跃后首次达到目标的时刻，在相邻两点间做线性插值。没有覆盖目标的相邻测点时显示横线。短暂的噪声尖峰可能使结果偏早。虚线用达到约 63.2% 的时间估算 τ，没有另加延迟。所有记录仅在浏览器本地处理。
# method|怎样核对试验条件？
图中 56 个时间读数来自 SAB 的铠装热电偶试验。产品目录和网页的 A、B 两组读数逐项相同，水流速均为 0.2 m/s。空气流速在目录中为 2.0 m/s，在网页中为 0.2 m/s，尚待厂家确认。因此空气组只做组内对比，不能据此推算同一流速下更换介质的影响。原表也未注明具体分度号。[1][2]
另两份常见资料采用不同条件。TC Direct 将探头从 20 °C 空气移入沸水，列出达到 63.2% 的典型时间。DwyerOmega 列出风速为 65 ft/s（约 19.8 m/s）时的计算时间常数。两者均未混入上方实测图表。[3][4]
复测现场探头时，同时记录介质温度和探头示值，固定流速与插深，重复同样的温度阶跃。记录护套尺寸、测量端结构、保护套管、采样间隔和滤波设置。参考传感器如果响应太慢，也会推迟记录中的阶跃起点。
# faq|常见问题
? 知道是 K 型，能确定响应速度吗？
K 型规定了热电势与温度的关系。要判断快慢，还需要查对应外径、测量端、介质和流速下的试验数据。加装套管后，可以参考{thermocouple-protection-tubes#response|保护管端部结构对响应时间的实测影响}，再复测整套组件。
? t90 为 80 秒，时间常数也是 80 秒吗？
按一阶模型反推，τ 约为 34.74 秒。80 秒仍是达到温差 90% 的实测时间。[1][2]
? 水浴里测得的响应时间能直接用于风道吗？
应优先取得接近实际风速的空气试验数据。还要留意{thermocouple-measurement-errors#radiation|风道壁的热辐射}，它会让已经稳定的示值仍然偏离气温。`]
}
