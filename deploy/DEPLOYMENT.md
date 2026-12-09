# 2026-12-09 · 官网 1.1.2 发布记录

1.1.2 已正式部署到 `47.82.118.97`，继续使用现有 Docker / Caddy 与蓝紫静态官网。1.1.1 从未公开发布，私有暂存和源码检查点保持原样。历史部署：[1.1.0](DEPLOYMENT-1.1.0.md)、[1.0.2](DEPLOYMENT-1.0.2.md)、[1.0.1](DEPLOYMENT-1.0.1.md)、[1.0.0](DEPLOYMENT-1.0.0.md)。

## 当前生产版本

- 官网：[youtmd.com](https://youtmd.com/)；[youtmd.cn](https://youtmd.cn/) 经 HTTPS 308 跳转至 .com，保留路径和查询参数。
- 站点源提交：`ca85f54942d263076161d793581ed82ab56fda15`，已推送 dev。本次发布记录只改文档，不改已部署 dist。
- 软件资产源提交：`ac23fe5b05bfd1a5a0851eb941b1a23b20b62b0e`。后续 `d13f46f` 仅补 GIF 运动 / loop 测试；manifest 提交为 `5efc311f648b6b8f646ceb79250c6853de908628`。release.json 保持真实资产 source commit。
- releaseDate 为构建清单日期 2026-12-08；实际公网部署及生产快照日期为 2026-12-09。
- 不可变目录：`/opt/youtmd/releases/20261209-1.1.2-ca85f54/dist`。
- 提交 archive SHA：`9241f9fc2e68be86bb9e291b91d099574b7740085040ccb58782af1a96aced55`。
- 项目 / 容器：`youtmd-official` / `youtmd-official-web`。
- 容器 ID：`2d4a2075a9bd90ff99bdc9990a0bd43cb9c7b847b2af5290801f68741ba8917b`，running / healthy，重启 0。
- 镜像保持 `caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`。
- Compose / Caddy 内容保持不变，仅 .env 的 SITE_RELEASE 更新。站点与 downloads 分别只读挂载，TLS 命名卷保持不变。

页面补充原生 GIF 转换、贴图焦点缩放、直播二维码 / 悬浮球 / 双服务入口、本机独立网页控制与文件粘贴权限、默认 share_data 和七语错误。GIF 明确支持 1–50 FPS、64 / 128 / 256 色、抖动与循环、后台可取消，无需 FFmpeg。高帧率文案区分配置与实测：120 / 144 / 165 FPS 本次设备验证通过，240 FPS 明确拒绝，不承诺其稳定。

## 三份正式资产

| 资产 | 字节数 | SHA-256 |
| --- | ---: | --- |
| [轻量版](https://youtmd.com/downloads/youtmd-tool-1.1.2-windows-x64.zip) | 6,235,747 | `eb7ae61db77798494f2f6fe1d1b49bb60c403a3ac2313771d89b937be1a8015d` |
| [OCR 完整版](https://youtmd.com/downloads/youtmd-tool-1.1.2-windows-x64-ocr.zip) | 23,863,724 | `105f2323aca29eeb2c4b478bca42ab5f59bf685de39c56ca423a3d6152658788` |
| [量化模型](https://youtmd.com/downloads/ocr-int8-models-1.1.2.zip) | 3,755,499 | `43b51136236960f7a2da59f3cc93bab3d61916b48bb62daed418641ed5296857` |

[本版清单](https://youtmd.com/downloads/SHA256SUMS-1.1.2.txt) 三行；[聚合清单](https://youtmd.com/downloads/SHA256SUMS.txt) 保留旧九行并增加本版三行，共十二行。模型 URL / bytes / SHA 同时记录于 [release.json](https://youtmd.com/release.json) 的 components。

三文件在权限 0700 的 operations/20261208-1.1.2-staging 内按最终应用 manifest 重验 bytes / SHA，公开前核对站点元数据。完整文件经原子且不覆盖的 link 操作公开，旧资产未覆盖，聚合清单先生成再原子替换。已验证 archive 解压至新目录后才更新官网容器。ZIP 不入 Git。

## 已完成的验证

- 准备阶段 110 项静态、261 项 Edge 和 320px 下载卡目检通过；实际发布未改 dist，不重复本地设计测试。
- Windows 外部探针：双域可信 TLS、HTTP→HTTPS、.cn HTTPS 308 保留完整 URI；首页与已提交 HTML 一致（仅归一化行尾），release.json 与本地版本 / source / 三资产元数据一致。
- 13 个静态资源 / robots / sitemap 均 200；缺失 ZIP、.env、.git/config、operations 均 404。
- 三新 ZIP 外部 HEAD200，精确 Content-Length、application/zip、附件响应正确；Range bytes=0-1023 均206，Content-Range、1024字节及ZIP头正确。
- 旧九个文件外部 HEAD200，大小 / 类型未变；服务器十二个正式文件按聚合清单重算 SHA 全通过。没有公开任何 1.1.1 文件。
- 三新 ZIP 经真实 Caddy 可信 HTTPS 完整流重算 bytes / SHA 全匹配。使用 --resolve youtmd.com:443:127.0.0.1 并校验证书；这是服务器完整 HTTPS 流验证，不声称 Windows 外网整包 SHA 或测速通过。
- video-library、meshcentral、v2fly-core 的 ID、image ID、运行状态和启动时间，与12-08准备快照及12-09实际发布快照逐行一致，没有停止、重建或清理它们。

证据：本地 artifacts/live-verification-1.1.2.json；服务器 operations/release-1.1.2-ca85f54.*，其中 .https-stream.json 记录三完整流 SHA，.all-assets-verified.txt 记录十二文件磁盘 SHA。发布脚本保存在私有 staging，不向公网开放。

主任务在三资产完整 HTTPS SHA 验证后推送应用 v1.1.2，GitHub Actions 从官网获取资产并按应用 manifest 验 SHA，已成功创建 [GitHub Release v1.1.2](https://github.com/ohnobug/youtmd_tool/releases/tag/v1.1.2)。主任务另经公开 GitHub API 核实：它是 latest，非 draft / prerelease，tag 指向 `5efc311f648b6b8f646ceb79250c6853de908628`，发布时间 `2026-12-09T04:21:25Z`；四资产为三 ZIP 与 SHA256SUMS，ZIP 的 bytes / digest 逐项一致。[Windows 发布工作流 48227811358](https://github.com/ohnobug/youtmd_tool/actions/runs/48227811358) 成功（job 148043807420）。未公开 v1.1.1；Mac 检查工作流仅上传测试 artifact，不修改本次 Release。

## Git 检查点与源码恢复

- checkpoint-2026-12-08-before-1.1.2-site-release → `0daa4d82fb9069142e23128959979b757bf2e973`。
- checkpoint-2026-12-09-before-1.1.2-publish → `ca85f54942d263076161d793581ed82ab56fda15`。

两标签均已推送。内容实现、正式部署记录及 GitHub Release 确认保持本任务独立提交，最终交付提供完整提交号及按倒序撤销的精确 git revert 命令。Git revert 不会自动切换线上，不使用 reset --hard；恢复生产优先复用下述已验证目录。

## 精确恢复 1.1.0 官网

今日快照：`/opt/youtmd/operations/20261209-before-1.1.2/`。旧站点源 `8bdc63fa4875ffcaf2f46c0dc49de5274176e081`，目录 `/opt/youtmd/releases/20261208-1.1.0-8bdc63f/dist`，旧容器 `4c818f9620e951f376fcfea41fa7a79f0dce4438c1f3874cf40c1bc3704010ab`。当前容器健康，不需恢复。若需恢复且确认没有后续官网发布要保留，执行：

```sh
cd /opt/youtmd
cp operations/20261209-before-1.1.2/site.env .env
cp operations/20261209-before-1.1.2/compose.yaml compose.yaml
cp operations/20261209-before-1.1.2/Caddyfile Caddyfile
docker compose up -d --wait
```

只恢复旧页面、固定镜像与官网配置，保留本版及全部历史下载 / SHA、TLS、文章、图片、数据库、采集记录、应用配置及个人数据，不修改其它容器和 GitHub Release。

以后恢复当前已验证的1.1.2，可执行：

```sh
cd /opt/youtmd
cp operations/release-1.1.2-ca85f54.env .env
cp operations/release-1.1.2-ca85f54.compose.yaml compose.yaml
cp operations/release-1.1.2-ca85f54.Caddyfile Caddyfile
docker compose up -d --wait
```

不运行 down -v、prune 或下载 / 数据清理。数据回滚须用户明确要求。
