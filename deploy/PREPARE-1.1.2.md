# 1.1.2 私有发布准备 · 2026-12-08

> 历史阶段记录：2026-12-09 已收到最终 GO 并完成正式发布。当前生产信息、实际发布前快照与回退命令见 [正式部署记录](DEPLOYMENT.md)。以下内容保留准备阶段当时的事实。

当前仅私有 staging，**尚未切换生产或公开 1.1.2 资产**。线上保持已验证的 1.1.0，等待主任务明确上线 GO。1.1.1 从未公开，其检查点、源码和私有暂存保持原样，不执行该版发布脚本。

## 已保存的基线

- 网站准备前提交：`0daa4d82fb9069142e23128959979b757bf2e973`。
- 已推送检查点：`checkpoint-2026-12-08-before-1.1.2-site-release`。
- 生产官网源提交：`8bdc63fa4875ffcaf2f46c0dc49de5274176e081`，软件版本 1.1.0。
- 生产目录：`/opt/youtmd/releases/20261208-1.1.0-8bdc63f/dist`。
- 固定镜像：`caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`。
- 官网容器：`4c818f9620e951f376fcfea41fa7a79f0dce4438c1f3874cf40c1bc3704010ab`，`running / healthy`，重启 0。
- 生产快照：`/opt/youtmd/operations/20261208-before-1.1.2/`，包含原 `.env`、Compose / Caddy 配置、release.json、校验清单、官网及三个其它容器的 ID / image / startedAt。旧九个资产的 SHA 全部通过。

## 1.1.2 正式产物的私有副本

软件已验收源码为 `ac23fe5b05bfd1a5a0851eb941b1a23b20b62b0e`；其后 `d13f46f` 仅补真实 GIF 运动 / loop 验证，发行 manifest 提交为 `5efc311`。网站 `release.json.source.commit` 使用资产实际代码提交 `ac23fe5…`，不改为仅含测试或 manifest 的提交。

暂存目录为 `/opt/youtmd/operations/20261208-1.1.2-staging/`，权限 0700。新 ZIP 以 `.uploading` 后缀保存，不在 Caddy 的站点 / downloads 挂载内。以下每个文件本地及服务器的字节数与 SHA 均匹配：

| 文件（暂存另加 `.uploading`） | 字节数 | SHA-256 |
| --- | ---: | --- |
| `youtmd-tool-1.1.2-windows-x64.zip` | 6,235,747 | `eb7ae61db77798494f2f6fe1d1b49bb60c403a3ac2313771d89b937be1a8015d` |
| `youtmd-tool-1.1.2-windows-x64-ocr.zip` | 23,863,724 | `105f2323aca29eeb2c4b478bca42ab5f59bf685de39c56ca423a3d6152658788` |
| `ocr-int8-models-1.1.2.zip` | 3,755,499 | `43b51136236960f7a2da59f3cc93bab3d61916b48bb62daed418641ed5296857` |

`SHA256SUMS-1.1.2.txt` 为本次三行清单；正式发布时才与现有九行聚合。模型内容与 1.1.0 相同，但安装器已使用新的固定 1.1.2 文件名。不存在任何公开 1.1.1 / 1.1.2 文件；`.env`、Compose、Caddy、聚合 SHA 清单的哈希与准备前完全相同，公网 release.json 仍为 1.1.0。

页面保持蓝紫样式和原真实截图，补充原生 GIF 转换、贴图焦点缩放、直播二维码 / 悬浮球 / 双服务入口、本机独立控制与文件粘贴权限、`share_data` 及七语错误。GIF 范围明确为 1–50 FPS；录屏 / 直播 1–240 FPS 仅为可配置范围，本次 120 / 144 / 165 FPS 通过、本机 240 FPS 明确拒绝，不承诺其稳定。

## 本地检查

- `npm run check`：110 项通过，包含公开版本、下载 / 元数据一致、GIF 范围、权限边界及高帧率验证范围。
- `PREVIEW_URL=http://127.0.0.1:18852 npm run test:browser`：261 项 Edge 检查通过，含 320 / 390 / 768 / 1440 宽度、真实下载入口、六组界面交互、无 JS、无第三方运行请求。
- 320 像素下载卡截图目检通过；最终 SHA 与字节数可以正常换行，没有水平溢出。
- 上述浏览器仅访问本地预览，不等同于公网 1.1.2 发布成功。

## 最终 GO 后的范围

重新确认生产仍为本基线，再将三份核验过的独立新资产原子移入 downloads；不覆盖旧版本或同名不同内容文件。先生成新聚合清单再原子替换。把已提交 `dist` archive 解压到新的不可变 release 目录，只改变官网 `.env` 的 `SITE_RELEASE`，沿用原镜像、Compose、Caddy 与 TLS 卷。仅 `docker compose up -d --wait` 更新官网。最后验证双域 TLS / 跳转、首页 / source、各新 ZIP HEAD / Range / 完整 HTTPS SHA，以及所有旧文件和其它容器保持不变。GitHub Release 由主任务在资产公开验证后推 tag 触发 Actions，准备阶段不创建 Release。

## 精确恢复当前已验证的 1.1.0 官网

当前未部署，不需要执行恢复。将来如本次部署需要恢复，且确认没有后续官网发布需保留，执行：

```sh
cd /opt/youtmd
cp operations/20261208-before-1.1.2/site.env .env
cp operations/20261208-before-1.1.2/compose.yaml compose.yaml
cp operations/20261208-before-1.1.2/Caddyfile Caddyfile
docker compose up -d --wait
```

该命令只复用已验证的 1.1.0 镜像与站点目录，保留所有版本的 ZIP / SHA 清单、TLS、文章、图片、数据库、采集记录及用户数据；不回滚 downloads 或其它三个容器。不运行 `down -v`、prune 或目录清理。网站独立内容提交的完整 SHA 与精确 `git revert --no-edit` 命令随阶段交付给出；Git revert 不会自动切换生产。
