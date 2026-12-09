# 2026-12-09 · 官网 1.1.3 发布记录

1.1.3 最终候选已正式部署到 `47.82.118.97`，继续使用独立 Docker / Caddy 和原蓝紫静态页面。此前 ffde1c1 的 1.1.3 候选仅私有暂存、从未公开，文件保留；1.1.1 也从未公开。历史部署：[1.1.2](DEPLOYMENT-1.1.2.md)、[1.1.0](DEPLOYMENT-1.1.0.md)、[1.0.2](DEPLOYMENT-1.0.2.md)、[1.0.1](DEPLOYMENT-1.0.1.md)、[1.0.0](DEPLOYMENT-1.0.0.md)。

## 当前生产版本

- 官网：[youtmd.com](https://youtmd.com/)；[youtmd.cn](https://youtmd.cn/) 以 HTTPS 308 跳转至 .com，保留路径和查询参数。
- 站点内容源提交：`d5380697906d9852a56eece84571c5814fc4f324`，已推送 dev；发布记录仅修改文档，不修改已部署 dist。
- 软件资产源提交：`efc0cb467ccd2a45cb653f93c970e91c7acb262c`。
- 最终应用 manifest 提交：`f2b379727ad4b561d63350cb292f8e183ff4253d`。release.json 使用真实资产代码提交，而非仅含 manifest 的提交。
- 不可变目录：`/opt/youtmd/releases/20261209-1.1.3-d538069/dist`。
- 提交 archive SHA：`c2f9226c93ed338e520bdf4f356bdbbb6d0816532ca896cc273cb020ac60b1de`。
- Docker 项目 / 容器：`youtmd-official` / `youtmd-official-web`。
- 新容器 ID：`59e571b1130b60876ac7a6344e16105006bdd1c9fd948ef0be2fdbfbcf9e2ebd`，running / healthy，重启 0；启动于 `2026-12-09T05:52:40.616027458Z`。
- 固定镜像仍为 `caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`。
- Compose / Caddy 内容未变，仅 .env 的 SITE_RELEASE 指向新目录；站点 / downloads 仍只读挂载，TLS 命名卷不变。

1.1.3 修复 F1 首次截图黑屏 / 花屏的透明度误判，轻量版内置 SRS 和许可，可离线直播，仅 OCR 按需联网安装。直播密钥可留空，只有手动随机才生成。录屏刷新不抢焦点，密钥可编辑 / 清空、设置可独立收起；复制成功或失败均显示不抢焦点的提示，截图复制失败保留编辑状态。原有 GIF、贴图、反控、文件粘贴和七语提示保持。没有额外客户端兼容性或 240 FPS 稳定性声明。

## 三份正式资产

| 资产 | 字节数 | SHA-256 |
| --- | ---: | --- |
| [轻量版](https://youtmd.com/downloads/youtmd-tool-1.1.3-windows-x64.zip) | 10,672,948 | `299e1880dad998e0a1a7c0a152f7b2aa0ac964bc1ec7ece3fb77bc4248139dd6` |
| [OCR 完整版](https://youtmd.com/downloads/youtmd-tool-1.1.3-windows-x64-ocr.zip) | 23,883,380 | `fbf3752f083fb37981ddd436dbfdbdda449ce3fdc102abf15b2b2d4485f50237` |
| [量化模型](https://youtmd.com/downloads/ocr-int8-models-1.1.3.zip) | 3,755,499 | `43b51136236960f7a2da59f3cc93bab3d61916b48bb62daed418641ed5296857` |

[本版清单](https://youtmd.com/downloads/SHA256SUMS-1.1.3.txt) 包含三行；[聚合清单](https://youtmd.com/downloads/SHA256SUMS.txt) 保留旧十二行并追加本版三行，共十五行。固定模型 URL / bytes / SHA 同时记录于 [release.json](https://youtmd.com/release.json) 的 components。

最终资产放在独立私有目录 `operations/20261209-1.1.3-staging/candidate-efc0cb4/`，与此前未发布候选分开保留。三 ZIP、应用 manifest、网站 JSON、提交 archive 校验完全一致后，使用原子且不覆盖的 link 操作公开，聚合清单先生成再原子替换。旧十二资产及全部旧版独立校验文件未改变。ZIP 不入 Git。

## 验证证据

- 最终候选页面通过 114 项静态检查、34 项聚焦 Edge 检查，覆盖 320 / 1440px 下载入口、精确大小 / SHA、SRS、F1、空密钥、焦点与复制反馈说明；沿用既有交互和样式，不重复整套设计测试。预览和自有浏览器已退出。
- Windows 外部探针：双域可信 TLS、HTTP→HTTPS、.cn 首页 / release.json / 实际模型 URL 与 query 的 308 保留跳转通过。
- 首页与已提交 HTML 一致（仅归一化行尾）；公开 release.json 与本地版本、资产源提交、三个 URL / bytes / SHA 完全一致。
- 13 个静态资源 / robots / sitemap 均 200；不存在的 ZIP、.env、.git/config、operations 均 404。
- 三新 ZIP 外部 HEAD200，Content-Length / application/zip / 附件响应正确；Range bytes=0-1023 均206，Content-Range、1024字节与 ZIP 头正确。
- 旧十二 ZIP 的外部 HEAD200，长度 / 类型未变；十五个正式资产服务器 SHA 全通过。发布前记录的旧十二资产及旧独立校验文件逐文件 SHA 保留检查全部通过。
- 三新 ZIP 经实际 Caddy 可信 HTTPS 完整流重算 bytes / SHA，全部匹配；使用 --resolve youtmd.com:443:127.0.0.1 并校验证书。这是服务器 HTTPS 全流验证，不声称 Windows 外网整包 SHA 或测速通过。
- video-library、meshcentral、v2fly-core 的 ID、image ID、状态、启动时间与本轮两个发布前快照逐行一致，未停止、重建、清理或修改其它容器。

证据：本地 artifacts/live-verification-1.1.3.json、artifacts/final-redirect-checksums-1.1.3.json；服务器 operations/release-1.1.3-d538069.*。其中 .https-stream.json 记录三完整流 SHA，.all-assets-verified.txt 记录十五资产磁盘 SHA，.preserved-files-verified.txt 记录所有旧资产 / 独立校验文件保留检查。

主任务已在官网验证后推送应用 v1.1.3，成功公开 [GitHub Release v1.1.3](https://github.com/ohnobug/youtmd_tool/releases/tag/v1.1.3)。公开 API 核验它是 latest、非 draft / prerelease；exact tag 指向 `f2b379727ad4b561d63350cb292f8e183ff4253d`，三 ZIP 的 size / digest 与最终 manifest 逐项一致，四附件包含 SHA256SUMS。[Windows 发布工作流 48239591248](https://github.com/ohnobug/youtmd_tool/actions/runs/48239591248) / job 148083082608 成功。主任务从用户电脑另行验证官网 release.json 为 1.1.3、三包 HEAD200 / 精确长度及 Range206 通过。本任务没有自行推送应用 tag。

## Git 检查点

- checkpoint-2026-12-09-before-1.1.3-site-release → `85652738fbf6637197f115db56dfcbecd92abd8d`，保存完整已发布 1.1.2 仓库。
- checkpoint-2026-12-09-before-1.1.3-final-publish → `3aad8d2376907f911f0ad03445d5707eedcf170f`，保存未发布的前候选。

两标签均已推送。本任务准备记录、前候选、最终候选及发布记录均为独立提交，完整提交号和按倒序撤销本任务的精确 git revert 命令随交付给出；Git revert 不自动切换生产，不使用 reset --hard。

## 精确恢复已验证的 1.1.2 官网

实际发布前快照：`/opt/youtmd/operations/20261209-before-1.1.3-final/`。目标旧站点为 `ca85f54942d263076161d793581ed82ab56fda15`，目录 `/opt/youtmd/releases/20261209-1.1.2-ca85f54/dist`，旧容器 `2d4a2075a9bd90ff99bdc9990a0bd43cb9c7b847b2af5290801f68741ba8917b`。当前容器健康，无需恢复；如确需恢复，先确认无后续官网发布需保留，再执行：

```sh
cd /opt/youtmd
cp operations/20261209-before-1.1.3-final/site.env .env
cp operations/20261209-before-1.1.3-final/compose.yaml compose.yaml
cp operations/20261209-before-1.1.3-final/Caddyfile Caddyfile
docker compose up -d --wait
```

仅复用已验证的 1.1.2 站点、原镜像和配置。保留本版三资产、全部历史下载 / SHA、TLS、文章、图片、数据库、采集记录、应用配置和个人数据，不影响其它容器或 GitHub Release；不误恢复至 1.1.0。

以后恢复当前已验证的 1.1.3，可执行：

```sh
cd /opt/youtmd
cp operations/release-1.1.3-d538069.env .env
cp operations/release-1.1.3-d538069.compose.yaml compose.yaml
cp operations/release-1.1.3-d538069.Caddyfile Caddyfile
docker compose up -d --wait
```

不执行 down -v、prune、数据回滚或下载清理。数据回滚须用户明确要求。
