# 官网 1.1.6 · 2026-12-09

1.1.6 已部署并通过可信 HTTPS 全流校验。本版提供独立置顶的录屏框、基于窗口句柄的选区、GIF 输出文件夹与连续编号导出、贴图双击复制成功后关闭。

- 网站内容 `661b6ea8c72bf2f415ffd13d8ee8c01e5c0d479b`；归档 SHA256 `9a92f6cd44ad3add6b9abd299020aa660fdc09bbe2db3f518ac88c5dc323b5b3`。
- 应用构建 `440a67fe0bf5636829806d634f315d2254744a2b`；清单和 v1.1.6 `42f0c225a885d180b14300b70fd9d4228914b8b0`。
- 不可变目录 `/opt/youtmd/releases/20261209-1.1.6-661b6ea/dist`。
- 容器 `5841048f47f79f66eb24381529710c91167f0fa39b72bbc6e711704f12a180ad`，healthy，重启 0。
- 镜像 `caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`；Compose、Caddy 配置及 TLS 卷保持原状。

| 下载 | 字节 | SHA256 |
| --- | ---: | --- |
| `youtmd-tool-1.1.6-windows-x64.zip` | 12117497 | `58cb5ab9099706272a5f9237757ef022bc880aa68f7ba2b64328ec7adba78da4` |
| `youtmd-tool-1.1.6-windows-x64-ocr.zip` | 25327933 | `ae00b01059561a0cb3e46437d3f2e9799cdd4465187fe0a0e6aac01a2b461740` |
| `ocr-int8-models-1.1.6.zip` | 3755499 | `43b51136236960f7a2da59f3cc93bab3d61916b48bb62daed418641ed5296857` |

116 项静态、261 项浏览器检查和三资产 HTTPS 全流 SHA256 通过。外部 16 项 TLS、页面、清单、HEAD、Range、重定向、独立 SHA 表、旧 1.1.5 下载及缺失 404 检查通过。所有旧文件校验仍一致，video-library、meshcentral、v2fly-core 的 ID、镜像、状态和启动时间与发布前相同。

GitHub [v1.1.6](https://github.com/ohnobug/youtmd_tool/releases/tag/v1.1.6) 已公开且为 latest，非草稿 / 预发布，Release ID `475007795`；[Windows 发布工作流 48280874697](https://github.com/ohnobug/youtmd_tool/actions/runs/48280874697) 成功。三 ZIP 的 API digest 和字节数与上表一致，另有校验表，共四附件。

网站日期检查点 `checkpoint-2026-12-09-before-1.1.6` → `0a4e534` 已推送；服务器发布前快照 `operations/20261209-before-1.1.6/`。恢复前确认没有需保留的后续发布，优先复用已验证的 1.1.5：

```sh
cd /opt/youtmd
cp operations/20261209-before-1.1.6/site.env .env
cp operations/20261209-before-1.1.6/compose.yaml compose.yaml
cp operations/20261209-before-1.1.6/Caddyfile Caddyfile
docker compose up -d --wait
```

仅撤销本版网站内容的命令 `git revert --no-edit 661b6ea8c72bf2f415ffd13d8ee8c01e5c0d479b`；不自动切换线上。不回滚数据，保留用户配置和媒体、文章、图片、数据库、采集记录、TLS 和全部历史 ZIP，不停止其它容器。

证据：本地 `artifacts/live-verification-1.1.6.json`、`server-https-stream-1.1.6.json`、`github-1.1.6.json`、`browser-1.1.6.log` 与服务器 `operations/release-1.1.6.*`。
