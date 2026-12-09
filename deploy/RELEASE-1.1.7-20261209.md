# 官网 1.1.7 · 2026-12-09

1.1.7 已发布到官网与 GitHub Release。推广页面保留“截图说重点，录屏讲明白。”及简洁的双版本卡片，只更新发行身份、下载入口和真实的录屏声音说明；不把修复细节放入首页推广区。

## 发布与校验

- 最终站点内容：81286428d4ebf3e2e25f570485a3a8e710cd5e13。
- 应用构建：caaec6bab1f7b5b66cb4fa9314436616ac20c295；清单/标签 v1.1.7：8e4ef5b433c29384e061c8ca48534cdc665e4a33。
- 站点归档 SHA256：fcc4c0bb7d481f8968e7277b8f75eceebf1ec3e2524d028b59fa395d38d615b2。
- 当前目录：/opt/youtmd/releases/20261209-1.1.7-8128642/dist。
- HTML SHA256：cf2d3ffc2b3290e030cab25f4656ea1084d327ccecc98650235ceabc8bc00b77。
- 容器：b36d21f1a73cb9d133ebf12107cebf8c40367eae7ad74212628c42d245bad9bb，running / healthy，重启 0。
- 镜像：caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0，与发布前相同；Compose、Caddyfile 与 TLS 卷保留。

| 下载 | 字节 | SHA256 |
| --- | ---: | --- |
| youtmd-tool-1.1.7-windows-x64.zip | 12134137 | 92fb2440924deb3a639a43dc2ab233206e721e1125ae7ca891055ec1f3cfb2e6 |
| youtmd-tool-1.1.7-windows-x64-ocr.zip | 25344568 | 119bbf90765084d852ec3b48d4a85f920d9c1eca21c4dca36be88095b58953da |
| ocr-int8-models-1.1.7.zip | 3755499 | 43b51136236960f7a2da59f3cc93bab3d61916b48bb62daed418641ed5296857 |

108 项静态、261 项浏览器检查以及移动/桌面视觉检查通过。最终更换的自由框选修复仅改变包大小/哈希与构建提交，页面布局不变，清单再通过静态检查。三个 ZIP 在上传暂存区校验后作为新不可变文件发布；服务器使用可信 HTTPS 完整下载重算哈希，外部 17 项 HTTPS、manifest、HEAD/Range、版本 SHA 表、聚合 SHA 表、旧 1.1.6 下载、HTTP 跳转、缺失 404 核验通过。历史不可变文件校验一致；video-library、meshcentral、v2fly-core 的 ID、镜像、状态与启动时间保持一致。

GitHub [v1.1.7](https://github.com/ohnobug/youtmd_tool/releases/tag/v1.1.7) 为 latest，非草稿/预发布，Release ID 475210004；北京时间 2026-12-09 21:10:57 公开。[Windows 发布工作流 48309383501](https://github.com/ohnobug/youtmd_tool/actions/runs/48309383501) 成功。公开 API 的三个 ZIP 字节与 digest 和本表一致，第四附件为 SHA256SUMS.txt，296 字节、SHA256 8e899b48d5480849a248208571da84b5d5e619bf725d3fabef25f7472759b159。

## 仅恢复本轮网站发布

网站检查点 checkpoint-2026-12-09-before-1.1.7-release → b8c3c073bd26b5966c7d8022b598b596e3ed1089，已推送。服务器发布前快照 operations/20261209-before-1.1.7/；原目录 /opt/youtmd/releases/20261209-download-cleanup-8a19114/dist，是已验证的 1.1.6 页面及下载。

代码仅撤销本次发行页面与清单的命令：`git revert --no-edit 81286428d4ebf3e2e25f570485a3a8e710cd5e13 9206a35ea50f90da1f5f62de0b9e7d9d689879bd`。这保留此前官网文案与下载区精简；代码回退不自动切换线上。

线上恢复前确认没有后续任务发布需要保留；重用原不可变目录，仅修改 SITE_RELEASE。以下命令保留当前镜像、Compose、Caddy、下载和数据，且遇到不同线上版本时停止：

```sh
cd /opt/youtmd
python3 - <<'PY'
from pathlib import Path
p=Path('.env');text=p.read_text()
old='SITE_RELEASE=/opt/youtmd/releases/20261209-1.1.7-8128642/dist'
new='SITE_RELEASE=/opt/youtmd/releases/20261209-download-cleanup-8a19114/dist'
assert text.count(old)==1, '先核对后续发布范围'
Path('operations/before-1.1.7-manual-rollback.env').write_text(text)
p.write_text(text.replace(old,new))
PY
docker compose up -d --wait web
```

恢复后重新核对 /release.json 为 1.1.6，以及旧包大小与 SHA。所有 1.1.7 和历史 ZIP、版本校验表及聚合 SHA 表继续保留。需要调整 GitHub latest 时执行 `gh release edit v1.1.6 --latest`，保留 1.1.7 附件。不回滚用户配置、截图、录像、文章、图片、数据库与采集记录，不停止其他服务。

证据：artifacts/live-verification-1.1.7.json、server-https-stream-1.1.7.json、github-1.1.7.json、browser-1.1.7.log、site-meta-1.1.7.json 与服务器 operations/release-1.1.7.*。发布中发现的首次框选回归在切线上前修复，经原生消息测试和用户确认后重新打包；早期候选未对外发布。
