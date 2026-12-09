# 1.1.3 修复版准备 · 2026-12-09

> 历史准备记录：最终 efc0cb4 候选已于 2026-12-09 正式上线，当前状态与精确恢复命令见 [部署记录](DEPLOYMENT.md)。以下保留准备阶段记录，早期 ffde1c1 候选从未公开。

本阶段仅准备说明和私有 staging，**生产仍为已验证的 1.1.2**。没有切换首页、release.json、容器或任何公开下载；最终软件产物已收到并核验，网站元数据已更新；F1 已确认修复，后续焦点 / 密钥 / 复制反馈修复完成，已收到主任务最终上线 GO，将在预检后发布。1.1.1 仍从未公开，全部历史文件保持原样。

## 可恢复基线

- 网站仓库基线：`85652738fbf6637197f115db56dfcbecd92abd8d`，dev 干净。
- 已推送检查点：`checkpoint-2026-12-09-before-1.1.3-site-release`。
- 当前生产版本：1.1.2，站点内容源 `ca85f54942d263076161d793581ed82ab56fda15`。
- 生产站点：`/opt/youtmd/releases/20261209-1.1.2-ca85f54/dist`。
- 生产镜像：`caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`。
- 容器：`2d4a2075a9bd90ff99bdc9990a0bd43cb9c7b847b2af5290801f68741ba8917b`，running / healthy，重启 0。
- 本轮生产快照：`/opt/youtmd/operations/20261209-before-1.1.3/`，包括 .env、Compose / Caddy、release.json、十二行校验清单、官网及其它三个容器的安全状态字段。
- 私有 staging：`/opt/youtmd/operations/20261209-1.1.3-staging/`，权限 0700，不在 Caddy 挂载目录内。三份最终 ZIP 已按清单上传并核验；不使用此前中间候选包。

## 最终候选替换

此前 ffde1c1 候选及 site-3aad8d2 未发布，保留在原私有目录。最终 efc0cb4 候选使用独立目录 `/opt/youtmd/operations/20261209-1.1.3-staging/candidate-efc0cb4/`，不覆盖此前候选或任何公开文件。最终发布从该子目录取包。

新增说明：录屏刷新不抢输入焦点；密钥可编辑 / 清空，设置独立收起；各复制操作均给出不抢焦点的成功 / 失败提示，失败保留截图编辑状态。

## 准备采用的用户文案

发布摘要：**1.1.3 修复 F1 截图预览的透明度误判，避免刚按下截图快捷键时出现全黑或花屏；轻量版现已内置 SRS，完整解压即可离线使用直播，OCR 仍可按需联网安装。直播访问密钥可留空，仅手动点击“随机生成”才生成，开播、预览、复制和重启不会自动生成。**

不做设计改版，保留现有六组真实截图与蓝紫风格。原生 GIF、贴图焦点缩放、浏览器反控 / 文件粘贴独立授权、七语提示与其它既有功能继续保留。实现中的 BitBlt / 像素高位细节不放入大众下载流程。

已按最终清单同步以下位置（仅本地 / 私有 staging，未部署）：

- `dist/index.html`：默认 / 底部下载入口、版本号、两卡字节数 / MiB / SHA、发布摘要、轻量版和组件 FAQ；替换“轻量版不含 SRS / 直播另备组件”的旧说明，明确两包均含 SRS、仅 OCR 为轻量版按需安装。
- `dist/release.json`：1.1.3、实际日期、软件 source.commit、两包及模型组件的文件名 / bytes / SHA / URL。
- `package.json` / lock、`tools/check.mjs`、`tests/browser.mjs`：版本一致，保留原验证范围，增加轻量版内置直播组件文案约束。
- README 下载表与说明：同最终清单；当前正式部署记录在实际上线后才归档和更新。

以下正式资产已完成本地与服务器 bytes / SHA 核验，**仍不是公开下载**。软件 source commit 为 `efc0cb467ccd2a45cb653f93c970e91c7acb262c`，manifest 提交 `f2b379727ad4b561d63350cb292f8e183ff4253d`：

| 文件名 | bytes | SHA-256 |
| --- | --- | --- |
| `youtmd-tool-1.1.3-windows-x64.zip` | 10,672,948 | `299e1880dad998e0a1a7c0a152f7b2aa0ac964bc1ec7ece3fb77bc4248139dd6` |
| `youtmd-tool-1.1.3-windows-x64-ocr.zip` | 23,883,380 | `fbf3752f083fb37981ddd436dbfdbdda449ce3fdc102abf15b2b2d4485f50237` |
| `ocr-int8-models-1.1.3.zip` | 3,755,499 | `43b51136236960f7a2da59f3cc93bab3d61916b48bb62daed418641ed5296857` |

三资产以 `.uploading` 上传私有 staging，已核对实际 bytes / SHA 与应用 manifest 一致；三行 SHA256SUMS-1.1.3.txt 与 expected-final.json 已暂存。本地 dist 已准备准确 1.1.3 版本 / 日期 / source / bytes / SHA，未修改生产挂载。已获最终正式 GO，预检通过后公开发布。

最小检查：最终候选 114 项静态检查、34 项聚焦 Edge 检查通过（320 / 1440px，默认入口、两包精确大小 / SHA、轻量 SRS、F1 修复、空密钥及手动随机文案、无横向溢出和 JS 错误）。320px 下载卡目检通过。本次沿用原交互和样式，没有重复整套设计检查；自有预览 / 浏览器已关闭。服务器 .env / Compose / Caddy / 聚合 SHA 与快照哈希完全相同，其它三个容器 ID / image / status / startedAt 不变；公网 release.json 仍 1.1.2，旧十二资产均保持原样。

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
