# 当前官网 1.1.7 · 2026-12-09

1.1.7 已公开，详见 [发布验证、检查点与精确恢复记录](RELEASE-1.1.7-20261209.md)。当前目录 `/opt/youtmd/releases/20261209-1.1.7-8128642/dist`；推广文案和简洁下载卡保留，录屏声音说明及下载身份同步更新。镜像、历史包和数据保留。恢复优先使用已验证的上一版下载区精简目录，仅替换 SITE_RELEASE。

# 历史官网文案 · 2026-12-09

该阶段完成推广文案和下载区精简，详见 [发布验证与精确恢复记录](HOMEPAGE-COPY-20261209.md)。线上不可变目录为 `/opt/youtmd/releases/20261209-download-cleanup-8a19114/dist`，应用正式下载仍为 1.1.6；镜像、下载包与数据保持不变。1.1.7 本地测试版尚未在官网发布。

# 历史官网 1.1.6 · 2026-12-09

1.1.6 已发布，详见 [本版部署、校验和恢复记录](RELEASE-1.1.6-20261209.md)。当前不可变目录 `/opt/youtmd/releases/20261209-1.1.6-661b6ea/dist`；恢复目标是下方已验证的 1.1.5，使用 `operations/20261209-before-1.1.6/` 快照。

# 历史官网 1.1.5 · 2026-12-09

1.1.5 已部署并通过可信 HTTPS 全流核验。网站使用 image-gen 生成的双窗口星芒图形与原创字样，广告语只在官网展示；两款包内 APP 使用横向图片标识和圆角托盘图标。

- 站点提交：`f70478ad4d698c5e3da88dc9f9b9c3cc24a6917c`。
- 应用构建提交：`45d4c7d9d42a8d174f8210b9321849a07fb51e8a`；清单 / v1.1.5：`fe88ee9ee574019b3d3f7f6fd6c3452686255716`。
- 不可变目录：`/opt/youtmd/releases/20261209-1.1.5-f70478a/dist`。
- 提交归档 SHA256：`12f9527216238d5b5d39a01db6158a55476bc0402a9da18edfbd14b9c0c1e2e8`。
- 容器：`b117262ee898d24a092250f303d6b4cafc4da1ce4ab33e647517655cdf7a14c0`，running / healthy，重启 0。
- 镜像仍为 `caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`；Compose / Caddy / TLS 卷未改变。

| 下载 | 字节数 | SHA256 |
| --- | ---: | --- |
| `youtmd-tool-1.1.5-windows-x64.zip` | 12111082 | `967d3114fdf6167c161401d1b65f581fbb07623e83527557eafbe8b4dd821ea0` |
| `youtmd-tool-1.1.5-windows-x64-ocr.zip` | 25321512 | `5d80120c7aca2ce107d8413d9c1eec43f4598bfd059278ebd8d9d0f943afbb53` |
| `ocr-int8-models-1.1.5.zip` | 3755499 | `43b51136236960f7a2da59f3cc93bab3d61916b48bb62daed418641ed5296857` |

116 项静态、261 项 Edge 浏览器检查及视觉检查通过；3 ZIP 服务器可信 HTTPS 完整流 SHA 通过，外部 16 项 TLS / 页面 / manifest / HEAD / Range / 重定向 / 旧版本保留检查通过。服务器保留所有旧下载及版本独立校验表，聚合 SHA 表共 21 行；video-library、meshcentral、v2fly-core 的 ID、镜像、状态与启动时间和发布前逐项相同。

GitHub [v1.1.5](https://github.com/ohnobug/youtmd_tool/releases/tag/v1.1.5) 已公开并成为 latest，非草稿 / 预发布；[发布工作流 48274254450](https://github.com/ohnobug/youtmd_tool/actions/runs/48274254450) 成功。公开 API 的三 ZIP 字节数与 SHA256 digest 与官网清单完全一致，第四附件为 SHA256SUMS.txt。

发布前快照 `operations/20261209-before-1.1.5/`；旧站点为 `/opt/youtmd/releases/20261209-1.1.4-9f21f76/dist`。Git 日期检查点 `checkpoint-2026-12-09-before-1.1.5-logo-fix` → `9f21f7608893f478ac73b868e2ac53a3a94d04c4`，已推送。恢复时先确认没有后续任务发布需要保留，再执行：

```sh
cd /opt/youtmd
cp operations/20261209-before-1.1.5/site.env .env
cp operations/20261209-before-1.1.5/compose.yaml compose.yaml
cp operations/20261209-before-1.1.5/Caddyfile Caddyfile
docker compose up -d --wait
```

仅撤销本次官网内容的代码命令为 `git revert --no-edit f70478ad4d698c5e3da88dc9f9b9c3cc24a6917c`；代码回退不自动切换线上。保留所有历史 ZIP、TLS、用户配置和媒体、文章、图片、数据库与采集记录，不恢复数据，不停止其它容器。

证据：本地 `artifacts/live-verification-1.1.5.json`、`browser-1.1.5.log`、服务器 `operations/release-1.1.5.https-stream.json`、`preserved-files-verified.txt`、`all-assets-verified.txt` 与容器快照。完整应用核验记录见应用仓库 `docs/RELEASE-1.1.5-20261209.md`。
