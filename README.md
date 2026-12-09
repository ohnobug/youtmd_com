# Youtmd · 官方网站源码

- 官网域名：**https://youtmd.com**
- 软件源码：[ohnobug/youtmd_tool](https://github.com/ohnobug/youtmd_tool)
- 官网源码：[ohnobug/youtmd_com](https://github.com/ohnobug/youtmd_com)
- 作者：**ohnobug**

中文静态产品官网，介绍原生 Windows 便携桌面工具：截屏与贴图、MP4 录屏、桌面直播、局域网 IM 文件共享、桌面时钟与鼠标样式。

官网已于 **2026-12-09 正式发布 1.1.6**，三份最终资产通过公网 HEAD / Range 和服务器完整 HTTPS SHA 核验。1.1.1 从未公开发布，其检查点与私有文件保持原样。软件面向 Windows 10 / 11 x64；官网提供轻量版和 OCR 完整版两款便携 ZIP、官网直链与 GitHub Release 入口，源码开发仍在 `dev`。Mac 基础源码与当前 Windows 功能不同，页面已明确说明。以下下载信息对应当前正式版本。

用户已授权 Docker 部署至 `youtmd.com` 与 `youtmd.cn`。此仓库负责静态网站和下载入口，服务器部署、镜像、证书与上线验收由部署任务维护；本仓库不会在 push 时自动发布。具体公网状态以部署任务的实际验证记录为准，不把本地浏览器测试视作部署成功。

## 软件下载

| 文件 | 用途 | 官方地址 |
| --- | --- | --- |
| `youtmd-tool-1.1.6-windows-x64.zip` | 默认轻量版，含 SRS、原生 QR 和 OCR 安装组件；仅 OCR 按需安装，不预装 ORT 或 OCR 模型 | <https://youtmd.com/downloads/youtmd-tool-1.1.6-windows-x64.zip> |
| `youtmd-tool-1.1.6-windows-x64-ocr.zip` | 完整版，含原生 C++ OCR、ORT、量化模型与 SRS；无需 Python，可离线使用 | <https://youtmd.com/downloads/youtmd-tool-1.1.6-windows-x64-ocr.zip> |
| `ocr-int8-models-1.1.6.zip` | 按需 OCR 安装器使用的量化模型组件 | <https://youtmd.com/downloads/ocr-int8-models-1.1.6.zip> |
| `SHA256SUMS.txt` | 软件包与模型组件的 SHA-256 校验值 | <https://youtmd.com/downloads/SHA256SUMS.txt> |

下载卡显示的大小和校验值应来自本次实际打包输出。ZIP 作为服务器独立的只读下载文件维护，不将大体积安装包提交至官网 Git。上传并核对实际文件后，才进行公网下载验收。不会通过前端脚本合成下载或跳到旧软件仓库。

此前所有版本的软件 ZIP 与模型文件保持原 URL 和内容不变。`SHA256SUMS.txt` 保留各已发布版本的校验行，另提供各已发布版本的独立清单。1.1.6 已新增三行及 `SHA256SUMS-1.1.6.txt`，不会发布 1.1.1。

1.1.0 OCR 采用原生 C++，不再需要 Python。轻量版在设置中安装 OCR 时，联网从微软官方获取 ONNX Runtime，并下载官网量化模型 `https://youtmd.com/downloads/ocr-int8-models-1.1.6.zip`；该独立组件也纳入 SHA 清单与 `release.json.components`，最终产物已核验，正式公开状态见部署记录。完整版附带全部运行组件和模型。

量化采用 INT8 权重与 FP32 激活，模型由 15.4 MiB 缩至 4.3 MiB，28 个验证样本的 CER 未增加，并非全 INT8 计算。可压缩的程序组件使用 UPX，带 CFG 的 DLL 保留原样。直播 HTTP 使用 Free Pascal 原生实现，移除 lighttpd，推流仍使用 SRS；浏览器鼠标键盘反控默认关闭，单个控制端，支持中文输入。直播与 IM 均支持编辑或随机生成访问密钥；直播网络接口可选，运行中即时更新链接，直播框工具栏自动隐藏，操作居中、复制靠右。原生界面语言保存后即时切换，无需重启。

1.1.2 的显示修复继续保留：F1 空尺寸与 F3 零宽工具栏；直播描框持续置顶、不可最小化，自动 / 手动隐藏仅隐藏工具栏；绘图立即显示，Esc 只退出绘图不结束直播；F1 编辑期间暂停绘图输入；空字段不再显示内部控件名称。

1.1.2 起提供原生 GIF 转换：预览、时段、尺寸、1–50 FPS、64 / 128 / 256 色、抖动和循环设置，后台可取消，无需 FFmpeg。贴图支持焦点缩放；直播有预生成二维码、可拖动悬浮球与 IM 双向服务入口。网页控制与粘贴文件分别由本机授权且默认关闭；粘贴仅面向当前活动 Explorer 物理文件夹或桌面，不删除来源、不覆盖同名文件。新默认共享目录为 `share_data`，错误提示支持七语。录屏与直播 1–240 FPS 为配置范围，本次设备实测 120 / 144 / 165 FPS 通过，240 FPS 明确拒绝，不承诺其稳定。

1.1.6 修复 F1 截图预览的透明度误判，避免刚按下截图快捷键时全黑或花屏。两款包均内置 SRS，可离线直播；轻量版仅 OCR 按需联网安装。直播访问密钥可留空，仅手动点击“随机生成”才生成；开播、预览、复制与重启不会自动生成密钥。

Windows N 版可能需安装 Media Feature Pack 才能录屏。当前录屏与直播只包含画面；两种便携包完整解压后运行，保留 `data` 与媒体目录。

1.1.6 最终修复补充：录屏定时刷新不再抢输入焦点，直播密钥可以正常编辑 / 清空，设置窗口可独立收起而录屏继续。复制成功或失败均显示不抢焦点的短提示；截图复制失败保留编辑状态以便重试。软件 source commit `efc0cb467ccd2a45cb653f93c970e91c7acb262c`，发行 manifest 提交 `f2b379727ad4b561d63350cb292f8e183ff4253d`。

## 本地预览

正式站点没有构建步骤和运行依赖。把 `dist/` 作为静态站点根目录即可，也可直接打开 `dist/index.html`。本地 HTTP 预览需要 Node.js 22 或更新版本：

```powershell
npm run dev
# http://127.0.0.1:18847
```

指定端口：

```powershell
npm run dev -- --port 18848
```

预览服务仅监听本机回环地址，退出时按 Ctrl+C。它是开发用服务器，不作为正式生产服务。

## 检查与浏览器验证

```powershell
npm ci
npm run check
npm run test:browser
```

`npm run check` 使用 Node 内置模块检查本地素材、锚点、品牌、GitHub 链接、语义与外链隔离。浏览器测试使用本机已安装的 Microsoft Edge；不会安装或控制用户当前浏览器，也不会访问用户桌面。

测试前先启动预览服务；默认连接 `http://127.0.0.1:18847`，可通过 `PREVIEW_URL` 指向其他本地预览地址。Playwright 仅为开发依赖，不会放进正式网页。

验证包括 320、390、768、1440 像素布局、无横向溢出、首屏主要操作、移动导航、六组界面切换、键盘页签、图片预览与焦点返回、FAQ、无第三方运行请求、无 JS 时的正文和入口。PNG 截图与测试结果保存到被 Git 忽略的 `artifacts/`。

## 文件结构

```text
dist/
  index.html                 中文官网
  robots.txt / sitemap.xml   目标域名索引声明
  assets/
    site.css / studio.css    基础布局与产品视觉层
    site.js                  少量原生交互 JS
    brand.svg                官网标志
    social-card.svg / .png   社交分享预览
    screenshots/             软件真实界面与合成演示数据
tools/                       本地预览、检查与分享图生成
tests/browser.mjs            Edge 交互和响应式检查
```

没有外部字体、CDN、分析脚本、框架或 WebView。六个界面页签切换真实截图；点击图片开启原生 HTML dialog，支持 Esc 关闭、左右键切图和焦点返回。手机菜单支持展开、链接后收起和 Esc 返回。FAQ 使用原生 details，关闭 JavaScript 后正文、导航、源码和直接下载入口仍可用。

修改社交预览 SVG 后，可执行 `node tools/render-social.mjs` 重新生成 PNG。素材来源和许可边界见 [ASSETS.md](ASSETS.md)。截图更新时保留原始内容，不通过修图替换软件品牌。

## Docker 静态部署交接

网站文档根目录为 `dist/`，没有构建步骤、SPA 路由回退或后端接口要求。独立 Docker / Caddy 配置及操作步骤见 [deploy/README.md](deploy/README.md)，实际线上版本和验收见 [deploy/DEPLOYMENT.md](deploy/DEPLOYMENT.md)。开发预览端口 18847 仅供本机检查，不用作公网服务。

- 主域名为 `https://youtmd.com`，canonical、Open Graph 与 sitemap 均使用 `.com`。
- `youtmd.cn` 应通过 HTTPS 重定向到 `https://youtmd.com{uri}`，保留路径和查询参数；`.cn/downloads/...` 仍能得到对应文件。
- 将两款真实 ZIP 与 `SHA256SUMS.txt` 放在服务器只读 `/downloads/` 映射中；不要把 ZIP 请求重写成 HTML。不存在的文件应返回 404。
- 站点应正确发送 HTML/CSS/JS/SVG/PNG/ZIP/TXT 类型，校验文件采用标准的 `sha256  filename` 格式。
- 先记录当前线上镜像、版本与挂载路径，再部署新静态版本；已有其他容器和端口不属于此官网的修改范围。
- 上线验收由部署任务检查两域 HTTPS、路径重定向、两包 HTTP 下载及远端 SHA-256；本地网页检查不伪称已验证远端文件。

本仓库没有自动发布工作流、第三方 CDN、Sites 注册信息或服务器凭据。不要把任何口令、私钥或临时访问令牌写进文档和 Git。官网文件回退与软件下载文件分别保留版本，避免回退页面时误删已发布的下载文件。

## Git 检查点与回退

所有开发在 `dev` 分支进行。空仓库开发前已建立并推送：

- 基线提交：`5f4e4e9539aa93707ed7091cf73203f8b33b3ecb`
- 基线标签：`checkpoint-2026-12-04-before-official-site`

视觉精修前另保留已验证的首版提交 `68eaadbdccd2addb7d174d0542cb031366ecd06b`，并已推送标签 `checkpoint-2026-12-04-before-official-site-polish`。该绿色中间设计已被新的蓝紫 Studio 方向覆盖；新视觉层保存在 `studio.css`，不增加框架或第三方运行请求。切换风格前已推送 `checkpoint-2026-12-04-before-blue-studio`，对应提交 `b1b4c00cb04bcfb49bc898979d1e0033e4047919`。

1.0.0 下载与部署前基线为 `9efc33f422207efc0148debfc675820fda8ba731`，已推送标签 `checkpoint-2026-12-04-before-1.0.0-download-deploy`。

1.0.1 官网发布前基线为 `72c455b098d0d9798ff1b64c7a78f24b0d62e7a6`，已推送标签 `checkpoint-2026-12-07-before-1.0.1-site-release`。旧官网配置与容器记录另存于服务器 `/opt/youtmd/operations/20261207-before-1.0.1/`，回退只切换官网，保留两版下载与 TLS 数据。

官网实现保持独立提交，精确实现提交和 `git revert --no-edit <完整提交号>` 命令随交付报告给出。回退代码时保留 Git 历史；不使用 `reset --hard`，不涉及软件数据、截图目录、聊天或其他仓库。

1.0.2 发布前基线为 `06ce8dc263c56ec2e152fcd2faec033104847207`，标签 `checkpoint-2026-12-07-before-1.0.2-site-release` 已推送。当前正式版本、下载 SHA、线上配置和恢复命令见 [部署记录](deploy/DEPLOYMENT.md)。各已发布版本的下载均保留。

1.1.0 官网发布前基线为 `dc19a04b2b14c527f8bbdcaad9ae681613b6c763`，已推送标签 `checkpoint-2026-12-08-before-1.1.0-site-release`。线上 1.0.2 镜像、站点路径和其他容器基线另存于 `/opt/youtmd/operations/20261208-before-1.1.0/`。恢复网站时保留所有历史下载和数据。

1.1.1 未发布准备前基线为 `7257819c687085a0504e58cdd2add7e7d212b822`，已推送标签 `checkpoint-2026-12-08-before-1.1.1-site-release`。服务器 1.1.0 配置与历史资产清单保存于 `/opt/youtmd/operations/20261208-before-1.1.1/`，官网切换另等最终上线 GO。

1.1.2 官网准备前基线为 `0daa4d82fb9069142e23128959979b757bf2e973`，标签 `checkpoint-2026-12-08-before-1.1.2-site-release` 已推送。生产 1.1.0 快照位于 `/opt/youtmd/operations/20261208-before-1.1.2/`；私有准备见 [1.1.2 准备记录](deploy/PREPARE-1.1.2.md)。2026-12-09 已再次保存实际发布前快照 `/opt/youtmd/operations/20261209-before-1.1.2/`，已推送 `checkpoint-2026-12-09-before-1.1.2-publish`（`ca85f54942d263076161d793581ed82ab56fda15`）；正式上线验证与精确恢复命令见 [部署记录](deploy/DEPLOYMENT.md)。

1.1.6 前基线为 `85652738fbf6637197f115db56dfcbecd92abd8d`，已推送标签 `checkpoint-2026-12-09-before-1.1.6-site-release`。私有准备历史见 [1.1.6 准备记录](deploy/PREPARE-1.1.6.md)；最终 efc0cb4 候选部署到 `/opt/youtmd/releases/20261209-1.1.6-d538069/dist`，实际发布前快照 `/opt/youtmd/operations/20261209-before-1.1.6-final/` 可精确恢复已验证 1.1.2。最终验证和恢复命令见 [部署记录](deploy/DEPLOYMENT.md)。

## 协议



官网自有源码与原创矢量标志采用 [MIT](LICENSE)。第三方素材保留其各自许可，见 [ASSETS.md](ASSETS.md)。
