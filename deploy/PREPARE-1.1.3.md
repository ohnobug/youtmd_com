# 1.1.3 修复版准备 · 2026-12-09

本阶段仅准备说明和私有 staging，**生产仍为已验证的 1.1.2**。没有切换首页、release.json、容器或任何公开下载；最终软件产物、精确元数据与上线 GO 均等待主任务。1.1.1 仍从未公开，全部历史文件保持原样。

## 可恢复基线

- 网站仓库基线：`85652738fbf6637197f115db56dfcbecd92abd8d`，dev 干净。
- 已推送检查点：`checkpoint-2026-12-09-before-1.1.3-site-release`。
- 当前生产版本：1.1.2，站点内容源 `ca85f54942d263076161d793581ed82ab56fda15`。
- 生产站点：`/opt/youtmd/releases/20261209-1.1.2-ca85f54/dist`。
- 生产镜像：`caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`。
- 容器：`2d4a2075a9bd90ff99bdc9990a0bd43cb9c7b847b2af5290801f68741ba8917b`，running / healthy，重启 0。
- 本轮生产快照：`/opt/youtmd/operations/20261209-before-1.1.3/`，包括 .env、Compose / Caddy、release.json、十二行校验清单、官网及其它三个容器的安全状态字段。
- 私有 staging：`/opt/youtmd/operations/20261209-1.1.3-staging/`，权限 0700，不在 Caddy 挂载目录内。此阶段尚未收到正式 ZIP，不上传旧版或中间候选包。

## 准备采用的用户文案

发布摘要：**1.1.3 修复 F1 截图预览的透明度误判，避免刚按下截图快捷键时出现全黑或花屏；轻量版现已内置 SRS，完整解压即可离线使用直播，OCR 仍可按需联网安装。**

不做设计改版，保留现有六组真实截图与蓝紫风格。原生 GIF、贴图焦点缩放、浏览器反控 / 文件粘贴独立授权、七语提示与其它既有功能继续保留。实现中的 BitBlt / 像素高位细节不放入大众下载流程。

收到最终产物后需同步以下位置：

- `dist/index.html`：默认 / 底部下载入口、版本号、两卡字节数 / MiB / SHA、发布摘要、轻量版和组件 FAQ；替换“轻量版不含 SRS / 直播另备组件”的旧说明，明确两包均含 SRS、仅 OCR 为轻量版按需安装。
- `dist/release.json`：1.1.3、实际日期、软件 source.commit、两包及模型组件的文件名 / bytes / SHA / URL。
- `package.json` / lock、`tools/check.mjs`、`tests/browser.mjs`：版本一致，保留原验证范围，增加轻量版内置直播组件文案约束。
- README 下载表与说明：同最终清单；当前正式部署记录在实际上线后才归档和更新。

以下为预定文件名，**不是当前公开下载**。字节数、SHA 和软件源提交待最终清单，不使用近似大小或复制 1.1.2 的值：

| 文件名 | bytes | SHA-256 |
| --- | --- | --- |
| `youtmd-tool-1.1.3-windows-x64.zip` | 待定 | 待定 |
| `youtmd-tool-1.1.3-windows-x64-ocr.zip` | 待定 | 待定 |
| `ocr-int8-models-1.1.3.zip` | 待定 | 待定 |

最终三资产先以 `.uploading` 上传私有 staging，核对实际 bytes / SHA 与应用 manifest 后才准备公开。本阶段 dist 保持 1.1.2 的真实且自洽元数据，不生成带旧 SHA 的伪 1.1.3 清单。公开发布还需要主任务明确 GO。

## 精确恢复目标：已验证的 1.1.2

当前尚未部署，无需恢复。后续如本次 1.1.3 部署需要恢复，并确认没有后来官网发布要保留，执行：

```sh
cd /opt/youtmd
cp operations/20261209-before-1.1.3/site.env .env
cp operations/20261209-before-1.1.3/compose.yaml compose.yaml
cp operations/20261209-before-1.1.3/Caddyfile Caddyfile
docker compose up -d --wait
```

目标目录为 `/opt/youtmd/releases/20261209-1.1.2-ca85f54/dist`，使用原固定 Caddy 镜像。该恢复不回到 1.1.0，不回滚 downloads / 校验清单 / TLS / 用户数据，不影响 video-library、meshcentral、v2fly-core。所有旧资产保持 URL 和内容不变。
