# thermalreference

ThermalIndex 是一个中英双语工业测温和电加热知识库。正式域名为 `thermalreference.com`。站内文章和分度表在构建时生成静态 HTML，计算器在浏览器运行。

## Cloudflare Pages 部署

打开 [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages)，在 Create application 页面下方进入 Pages，选择 Import an existing Git repository。让 Cloudflare 访问此仓库，然后选择 Begin setup。

| 设置项 | 值 |
| --- | --- |
| Project name | `thermalreference` |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | 留空，使用仓库根目录 |

点击 Save and Deploy。构建不需要密钥或第三方依赖。先在 Pages 生成的地址检查首页、`/zh/` 和 `/calculators/`。连接完成后，每次更新 main 都会触发生产构建。

## 自定义域名

1. 在同一 Cloudflare 账号的 [Domains](https://dash.cloudflare.com/?to=/:account/domains/overview) 中添加域名。检查导入的 DNS 记录，保留邮件和其他服务所需的记录。若已启用 DNSSEC，按 Cloudflare 文档处理原有的 DS 记录。
2. 将注册商处的名称服务器更改为 Cloudflare 为该域名分配的两个名称服务器。等待域名状态变为 Active。
3. 进入 Pages 项目的 Custom domains，选择 Set up a custom domain，输入 `thermalreference.com`。按提示替换原来的停放地址，等待 HTTPS 生效。需要 `www` 时单独添加该主机名。
4. 检查正式域名下的 `/robots.txt`、`/sitemap.xml` 和文章页面。若要允许 AI 搜索，请核对该域名的 Cloudflare AI 抓取策略中 Search 类别是否允许访问。

参考 [GitHub 连接](https://developers.cloudflare.com/pages/get-started/git-integration/) · [绑定域名](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [更换名称服务器](https://www.dynadot.com/zh/help/question/set-name-servers)。

## 维护

使用 Node.js 22，在仓库根目录执行 `npm run build`。构建会重新创建 `dist/` 并检查站点地图、内部链接、双语页面、引用和计算器的基准值。修改 `library.mjs` 中的文章和资料来源，修改 `build.mjs` 中的页面模板。样式、客户端脚本、参考函数、字体与图片均在 `assets/`。可用环境变量 `SITE_ORIGIN` 覆盖默认 HTTPS 正式网址。

Inter 字体许可见 [inter-license.txt](assets/inter-license.txt)。
