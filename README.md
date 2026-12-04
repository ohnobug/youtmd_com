# 妮挺萌哒 · 官方网站源码

- 官网域名：**https://youtmd.com**
- 软件源码：[ohnobug/youtmd_tool](https://github.com/ohnobug/youtmd_tool)
- 官网源码：[ohnobug/youtmd_com](https://github.com/ohnobug/youtmd_com)
- 作者：**ohnobug**

中文静态产品官网，介绍原生 Windows 便携桌面工具：截屏与贴图、MP4 录屏、桌面直播、局域网 IM 文件共享、桌面时钟与鼠标样式。

当前软件新版仅在 `dev` 分支测试，尚无新版 Release。页面中的“查看发布状态”指向真实的新软件仓库 Releases 页，不提供不存在的安装包，也不把旧仓库版本当作新版下载。Mac 基础源码与当前 Windows 功能不同，页面已明确说明。

**本轮仅提交静态源码至 `dev`，没有部署、修改 DNS 或创建 GitHub Release。** `canonical`、Open Graph 和 sitemap 中的域名仅是目标地址声明，不代表已部署。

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

没有外部字体、CDN、分析脚本、框架或 WebView。六个界面页签切换真实截图；点击图片开启原生 HTML dialog，支持 Esc 关闭、左右键切图和焦点返回。手机菜单支持展开、链接后收起和 Esc 返回。FAQ 使用原生 details，关闭 JavaScript 后正文、导航和真实源码／发布入口仍可用。

修改社交预览 SVG 后，可执行 `node tools/render-social.mjs` 重新生成 PNG。素材来源和许可边界见 [ASSETS.md](ASSETS.md)。截图更新时保留原始内容，不通过修图替换软件品牌。

## 静态部署准备

若后续明确要求部署，可将 `dist/` 原样上传至已有静态服务器，并将站点文档根目录指向此目录。没有 SPA 路由回退或后端接口要求；不存在的文件应返回 404。服务器应正确发送 HTML/CSS/JS/SVG/PNG MIME 类型，并通过 HTTPS 提供目标域名。

本仓库没有自动发布工作流、Sites 注册信息、域名绑定、证书或 DNS 配置。开发预览端口不是官网公网服务。上线前需另行确认托管位置、HTTPS、已有线上版本和回退目标，再按用户授权部署。

## Git 检查点与回退

所有开发在 `dev` 分支进行。空仓库开发前已建立并推送：

- 基线提交：`5f4e4e9539aa93707ed7091cf73203f8b33b3ecb`
- 基线标签：`checkpoint-2026-12-04-before-official-site`

视觉精修前另保留已验证的首版提交 `68eaadbdccd2addb7d174d0542cb031366ecd06b`，并已推送标签 `checkpoint-2026-12-04-before-official-site-polish`。该绿色中间设计已被新的蓝紫 Studio 方向覆盖；新视觉层保存在 `studio.css`，不增加框架或第三方运行请求。切换风格前已推送 `checkpoint-2026-12-04-before-blue-studio`，对应提交 `b1b4c00cb04bcfb49bc898979d1e0033e4047919`。

官网实现保持独立提交，精确实现提交和 `git revert --no-edit <完整提交号>` 命令随交付报告给出。回退代码时保留 Git 历史；不使用 `reset --hard`，不涉及软件数据、截图目录、聊天或其他仓库。

## 协议

官网自有源码与原创矢量标志采用 [MIT](LICENSE)。第三方素材保留其各自许可，见 [ASSETS.md](ASSETS.md)。
