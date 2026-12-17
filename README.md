# thermalreference

ThermalIndex 是一个中英双语工业测温和电加热知识库。正式域名为 `thermalreference.com`。站内文章和分度表在构建时生成静态 HTML，计算器在浏览器运行。

## Cloudflare Workers 静态网站部署

打开 [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages)，依次选择 Create application → From Git repository → Continue with GitHub，选择 `joshua880604-web/thermalreference`。

| 设置项 | 值 |
| --- | --- |
| Project name | `thermalreference` |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |
| Root directory | 留空，使用仓库根目录 |

点击 Deploy。构建命令生成并检查 `dist/`，Wrangler 按照 `wrangler.jsonc` 只发布该目录中的静态文件。无需手动填写密钥。部署成功后，在 Cloudflare 提供的 `workers.dev` 地址检查首页、`/zh/` 和 `/calculators/`。连接完成后，每次更新 main 都会触发生产构建。

## 自定义域名

1. 在同一 Cloudflare 账号的 [Domains](https://dash.cloudflare.com/?to=/:account/domains/overview) 中添加域名。检查导入的 DNS 记录，保留邮件和其他服务所需的记录。若已启用 DNSSEC，按 Cloudflare 文档处理原有的 DS 记录。
2. 将注册商处的名称服务器更改为 Cloudflare 为该域名分配的两个名称服务器。等待域名状态变为 Active。
3. 在 Workers & Pages 中打开 thermalreference，依次选择 Settings → Domains & Routes → Add → Custom Domain。输入 `thermalreference.com`，确认冲突记录仅为原来的域名停放记录后再替换，等待 HTTPS 生效。需要 `www` 时单独添加该主机名。
4. 检查正式域名下的 `/robots.txt`、`/sitemap.xml` 和文章页面。若要允许 AI 搜索，请核对该域名的 Cloudflare AI 抓取策略中 Search 类别是否允许访问。

参考 [GitHub 连接](https://developers.cloudflare.com/workers/ci-cd/builds/) · [绑定域名](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) · [更换名称服务器](https://www.dynadot.com/zh/help/question/set-name-servers)。

## 维护

使用 Node.js 22，在仓库根目录执行 `npm run build`。构建会重新创建 `dist/` 并检查站点地图、内部链接、双语页面、引用和计算器的基准值。在 `library.mjs` 中维护文章与资料来源，在 `sensors.mjs` 中维护新增传感器文章，修改 `build.mjs` 中的页面模板。样式、客户端脚本、参考函数、字体与图片均在 `assets/`。可用环境变量 `SITE_ORIGIN` 覆盖默认 HTTPS 正式网址。

### 专题与计算器

在 `topics.mjs` 中按任务分组，每篇文章和每个独立工具都需要归入对应专题。保持专题顺序和已有路径稳定。`directories.mjs` 生成英文的 `/topics/`、`/topics/<slug>/`、`/calculators/<id>/` 和对应的 `/zh/` 页面。原有的 `/calculators/#<id>` 链接仍可在总览中定位工具。

在 `examples.mjs` 中维护公式、对比参数和双语说明。每对算例共用工具默认参数，仅改变一个输入。提交前执行 `npm test` 检查双语链接、结构化数据和计算结果。

### 双语文章

在 `library.mjs` 中新增条目时，保留已有文章的顺序和 `slug`，以免影响工具页的关联链接或读者收藏。

在 `build.mjs` 中用 `spotlight` 指定双语首页的精选指南和顺序，用 `homeTools` 指定计算器入口。最新指南按文章更新时间排列，跳过已精选的文章。站内搜索、全部指南和收藏仍覆盖完整文章库。修改首页推荐时，保留六个专题的普通 HTML 链接，方便读者直接进入完整目录。

运行 `npm test` 会检查站点地图内页面的标题和 H1 是否唯一，并验证无需脚本就能从各自语言的首页在两次点击内到达所有这些页面。

- 以 `# chart|小节标题` 定义目录链接。两种语言使用相同的小节 ID，方便切换语言后继续阅读。
- 以 `? 问题` 添加小标题，答案写在下一行。以 `@ range|图注` 插入 `diagrams.mjs` 定义的双语示意图。
- 在段落和图注里用 `[1]` 引用本篇 `refs` 数组里的第一个来源，用 `{type-k-thermocouple|K 型热电偶}` 链接到当前语言的另一篇文章。

- 在正文单独一行写 `! heat-up` 可嵌入对应计算器。工具定义、默认值与语言文字在 `toolbox.mjs`，计算逻辑在 `assets/engineering.mjs`。静态示例和交互结果采用同一算法。
- 热电偶的 T、E、N、R/S 型和诊断指南在 `thermocouple-guides.mjs`。`assets/math.mjs` 统一处理 ITS-90 正反算。`its90-7.csv` 含七种分度号的整摄氏度数据，`its90.csv` 保持 K/J/T 原格式。`check.mjs` 依据 NIST SRD 60 官方表的逐列校验和检查数据。
- 工业温控器指南在 `control-guides.mjs`。`assets/process.mjs` 中的 `rampTimes` 供程序时间、曲线和 CSV 共用。`mold-heat` 按出模温度减进模温度计算，正号代表流体吸热。
- 双支 Pt100、探头选型、测量电路、变送器和保护套管指南在 `rtd-guides.mjs`。电压比换算器 `rtd-ratio` 和 4–20 mA 换算器 `temperature-loop` 共用 `assets/platinum.mjs` 中的分度函数。五点核对表与 CSV 由 `loopPoints` 生成，支持反向量程。
- 铂电阻计算使用 `assets/platinum.mjs`。单独一行写 `!platinum-chart` 可插入分度表和 CSV 下载。构建时生成 `dist/assets/platinum.csv`，温度从 −200 到 850 °C，步长 1 °C。
- 热敏电阻组件、封装、电路符号、安装与阶跃响应指南在 `thermistor-guides.mjs`。工具 `thermistor-response` 用一阶模型绘制升降温曲线。下载的 CSV 提供时间（秒）、温度（°C）与完成比例（%），包含指定的目标点。
- 热敏电阻、保护套管与温控器指南在 `process-guides.mjs`，对应工具在 `assets/process.mjs`。构建时生成 `dist/assets/ntc-10k.csv`，列出 −40 至 100 °C 的两条固定 B 值估算曲线，步长 1 °C。具体元件请查厂家阻温表。
- `industrial-guides.mjs` 收录三相分级、螺旋电热丝、不锈钢护套和柔性加热片。`heater-stages` 按每级独立三相平衡的纯电阻负载计算，`coil-length` 沿丝材中心线展开，`scale-drop` 按圆筒垢层稳态径向导热计算，`flex-density` 同时列出按有效面积和外接矩形计算的平均面负荷。
- `furnace-guides.mjs` 收录电窑发热丝、高温材料、红外输送带与管道浸入加热指南。`kiln-power` 比较同温同压下的支路功率，`wire-growth` 用 20 °C 至所选终温的平均热膨胀系数，`ir-exposure` 采用工件平面实测辐照度，`inline-duty` 按单相液体的单程温升与稳态散热计算。
- `element-guides.mjs` 收录加热器 PID 控制、镍铬元件和陶瓷与石英红外元件资料。`heater-duty` 只适用于纯电阻负载的全通全断控制。`nichrome-power` 按 Kanthal 两种牌号的离散丝温数据计算，默认丝温 800 °C。`ir-array` 的面积包含面板间隙和边距，结果为装机电功率密度。
- `application-guides.mjs` 收录浸入式温控、实验室水浴、IBC 吨桶与公制加热棒的应用案例。`temperature-band` 计算极值对目标温度的最大绝对偏差。`bath-level` 按恒定自由液面面积估算放入工件后的空高。文章专用算例在 `toolbox.mjs` 的 `articlePreset` 中维护，重置后恢复工具默认参数。
- `heater-selection.mjs` 收录单头加热棒、化学槽与桶加热选型资料。`cartridge-fit` 用孔径和发热段棒径的上下限计算直径间隙，`drum-time` 按实际装液量与平均净功率计算升温时间。
- `selection-guides.mjs` 收录浸入加热器接口、定制元件与 K 型偶丝合金指南。`bundle-density` 输入整束 kW 和单支发热长度，假定各支均分功率且尺寸相同。`u-bend` 采用中心线半径，限于等长直段与整段发热的半圆弯。
- 电阻丝与加热器指南在 `heater-guides.mjs`，工具在 `assets/heaters.mjs`。用 `!wire-chart` 插入 20 °C 单位长度电阻表。构建时生成 `dist/assets/wire-20c.csv`，包括三种牌号的 Ω/m 和 Ω/ft 估算值。
- 文章可指定 `visual` 为 `diagrams.mjs` 中的图名，以生成英文和中文缩略图。

Inter 字体许可见 [inter-license.txt](assets/inter-license.txt)。
