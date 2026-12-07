# 2026-12-07 · 官网 1.0.2 发布记录

1.0.2 已发布至 `youtmd.com`；`youtmd.cn` 使用 HTTPS 308 跳转，保留路径和查询参数。两个源码仓库均使用 `dev`，没有创建 GitHub Release。[1.0.1](DEPLOYMENT-1.0.1.md) 和 [1.0.0](DEPLOYMENT-1.0.0.md) 记录保留。

## 当前版本

- 官网内容：`56847a877f0759470249d613cdf476237cb746fe`。
- 软件源码：`fdcceddb819a3a84111140adb78a46f11e997a68`；最终标签 `youtmd-v1.0.2-stable`。较早的 1.0.2 标签为准备快照，以 stable 和本版下载校验值为准。
- 站点：`/opt/youtmd/releases/20261207-1.0.2-56847a8/dist`。
- 容器 `youtmd-official-web`：`9f5983ce2817aca18beb3a7c255ab96f3bc1b2ac06c86cb84a54c3893ce4d99b`；`running / healthy`，重启次数 0。
- 镜像保持 `caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`。站点、下载只读挂载，TLS 命名卷保留。

包含七种原生语言、外语 YOUTMD 品牌、窗口恢复与最小化修复、关于页右对齐、时钟工具栏多余字母及半透明时钟黑底修复。最后两项已由用户确认实际显示正常。

## 下载

| 文件 | 字节数 | MiB | SHA-256 |
| --- | ---: | ---: | --- |
| [轻量版](https://youtmd.com/downloads/youtmd-tool-1.0.2-windows-x64.zip) | 12,605,384 | 12.02 | `4f2b679805b803a26d063b3cb67002729ba9a1c70236f72bb86c2dc74535b683` |
| [OCR 完整版](https://youtmd.com/downloads/youtmd-tool-1.0.2-windows-x64-ocr.zip) | 124,652,002 | 118.88 | `2706d2fbd1806ce4c773f8939d3d65d3f7bb6b60b750f5ad9842a1742f9bcdd6` |

[本版清单](https://youtmd.com/downloads/SHA256SUMS-1.0.2.txt) 为两行；[聚合清单](https://youtmd.com/downloads/SHA256SUMS.txt) 保留三版六行。旧四款 ZIP 内容与 URL 不变。文件先上传至非公开暂存目录，核对实际字节数和 SHA 后原子移入 downloads。

## 验收

- 101 项静态检查、261 项浏览器检查通过，覆盖桌面和手机。
- 两包 6179 项归档检查通过，含 OCR 包执行真实离线推理。
- 外部验证双域受信任 TLS、跳转、13 个资源、首页与 release.json、六包 HEAD、两个新包 Range 206、缺失文件 404。
- `.cn` 对真实 ZIP 路径及查询参数的 308 保留跳转通过。
- 服务器通过真实 Caddy HTTPS 完整读取两包，重新计算字节数和 SHA，均匹配；这不等同于外部整包测速。
- `video-library`、`meshcentral`、`v2fly-core` 的容器 ID、镜像、状态及启动时间与发布前相同。

本地证据为 `artifacts/live-verification-1.0.2.json`，远端证据为 `operations/release-1.0.2-56847a8.*`。

## 回退

发布前 Git 标签 `checkpoint-2026-12-07-before-1.0.2-site-release` 指向 `06ce8dc263c56ec2e152fcd2faec033104847207`。旧容器、镜像、挂载路径及配置保存在 `operations/20261207-before-1.0.2/`。

确认没有后续官网发布需要保留后，恢复已验收的 1.0.1 页面：

```sh
cd /opt/youtmd
cp operations/20261207-before-1.0.2/site.env .env
cp operations/20261207-before-1.0.2/compose.yaml compose.yaml
cp operations/20261207-before-1.0.2/Caddyfile Caddyfile
docker compose up -d --wait
```

恢复当前 1.0.2 时使用 `operations/release-1.0.2-56847a8.env`、`.compose.yaml` 和 `.Caddyfile` 三份已验证配置。

仅回退本轮官网内容及下载元数据的代码：

```sh
git revert --no-edit 56847a877f0759470249d613cdf476237cb746fe
```

Git 回退不自动改变线上服务。上述操作保留三版下载、校验、TLS 卷、图片、文章、数据库、采集记录及个人数据，不修改其他容器；不执行 `docker compose down -v` 或清理下载目录。
