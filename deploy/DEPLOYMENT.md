# 2026-12-07 · 官网 1.0.1 发布记录

1.0.1 已通过独立 Docker / Caddy 发布到用户服务器 `47.82.118.97`。延续蓝紫官网设计，源码仍在 `dev`，没有创建 GitHub Release。[1.0.0 历史记录](DEPLOYMENT-1.0.0.md) 保留可复核。

## 发布版本

- 官网：[https://youtmd.com/](https://youtmd.com/)；[https://youtmd.cn/](https://youtmd.cn/) 308 跳转至 `.com`，保留路径和查询参数。
- 官网源提交：`56a9b5e7759b8ed88aad63b16adfa26a562e70a3`。
- 软件源提交：`bbf14acf065b65294c527895a9636fc1dc3283bd`，软件标签 `youtmd-v1.0.1`。
- 站点目录：`/opt/youtmd/releases/20261207-1.0.1-56a9b5e/dist`。
- Docker 项目 / 容器：`youtmd-official` / `youtmd-official-web`。
- 容器 ID：`b7b3328888046541f1fac54229abe01ea22006c335b1a1418bcf238080b01bd3`；发布后 `running / healthy`，重启次数 0。
- 镜像保持 `caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`。
- 静态站和 `/opt/youtmd/downloads/` 继续分别只读挂载；TLS 命名卷保留。

本次软件修复包括截图编辑拖动和画笔显示、编辑中重复截图限制、截图与录像列表右键“打开文件目录”、共享网页上传后列表自动同步、录屏框恢复、直播地址复制与反馈。官网仅同步正式版本和下载元数据。

## 下载与校验

| 下载 | 字节数 | 大小 | SHA-256 |
| --- | --- | --- | --- |
| [轻量版](https://youtmd.com/downloads/youtmd-tool-1.0.1-windows-x64.zip) | 12,067,478 | 11.51 MiB | `19901c217b211588ccef81d8c7712b3f70881ed33e8e310f08d6451019a2ed3b` |
| [OCR 完整版](https://youtmd.com/downloads/youtmd-tool-1.0.1-windows-x64-ocr.zip) | 124,114,096 | 118.36 MiB | `74764c9bef4df3a10bb9d43c50494ff746f4559b77a19a44785c0d3b75192b64` |

- [release.json](https://youtmd.com/release.json) 与页面版本、URL、字节数、SHA、软件源提交一致。
- [1.0.1 校验文件](https://youtmd.com/downloads/SHA256SUMS-1.0.1.txt)、[1.0.0 校验文件](https://youtmd.com/downloads/SHA256SUMS-1.0.0.txt) 分别提供两行标准校验值。
- [SHA256SUMS.txt](https://youtmd.com/downloads/SHA256SUMS.txt) 聚合保留两版共四行。
- 1.0.0 的两个原下载 URL、字节与 SHA 均保持不变，没有覆盖旧包。

正式 ZIP 从最终打包清单核验后，先上传到非公开 `operations/20261207-1.0.1-staging/`。服务器再次核对 SHA 与字节数，通过后才原子移动到独立下载目录。ZIP 不入 Git。

## 验收与边界

- 最终元数据填入后，`npm run check` 101 项通过；`npm run test:browser` 261 项通过，四种宽度无溢出。
- 外部客户端验证双域受信任 TLS、HTTP→HTTPS、`.cn` 实际 1.0.1 包路径和查询参数的 308 跳转。
- 首页与提交的 HTML 一致；13 个静态资源、robots 和 sitemap 返回 200；缺失 ZIP、`.env`、`.git/config`、operations 返回 404。
- 新包外部 HEAD 均为 200，类型 `application/zip`，下载附件响应和精确长度正确。
- 新包外部 `Range: bytes=0-1023` 均为 206，Content-Range、1024 字节长度和 ZIP 头正确。
- 旧版两个 ZIP 的外部 HEAD 仍为 200，字节数和类型未变；服务器四包文件 SHA 全部通过。
- 1.0.1 两包在服务器经真实 Caddy HTTPS 完整流输出，重新计算的字节数与 SHA 均匹配。该流通过 `--resolve youtmd.com:443:127.0.0.1` 使用受信任证书，不声称完成了 Windows 外部整包下载或外部吞吐量测试。
- `video-library`、`meshcentral`、`v2fly-core` 的 ID、镜像、状态、启动时间与发布前快照逐行一致。没有停止、重建、清理它们或修改其数据。

证据位于服务器 `operations/release-1.0.1-56a9b5e.*`，包括容器、配置、其他容器比较、外部探针和 HTTPS 完整流 JSON；这些目录不对外提供下载。

## Git 检查点与源码回退

发布前标签 `checkpoint-2026-12-07-before-1.0.1-site-release` 已推送，对应 `72c455b098d0d9798ff1b64c7a78f24b0d62e7a6`。实现为独立提交，代码回退命令：

```sh
git revert --no-edit 56a9b5e7759b8ed88aad63b16adfa26a562e70a3
```

Git 回退不自动变更线上容器；完整任务含发布记录的回退命令随最终交付提供。没有使用 `reset --hard`。

## 精确恢复旧官网 1.0.0

发布前已记录旧站点提交 `a1db13e3844cd1c32882b13df20f8a9e7941b451`、路径 `/opt/youtmd/releases/20261204T1102-a1db13e/dist`、固定镜像和配置。确认之后没有需要保留的其他官网任务发布，再执行：

```sh
cd /opt/youtmd
cp operations/20261207-before-1.0.1/site.env .env
cp operations/20261207-before-1.0.1/compose.yaml compose.yaml
cp operations/20261207-before-1.0.1/Caddyfile Caddyfile
docker compose up -d --wait
```

只恢复官网代码和配置，保留 1.0.0 / 1.0.1 全部 ZIP、聚合校验文件、TLS 数据、文章、图片、数据库、采集记录和软件用户数据，不回退其他容器。

以后如需恢复当前已验证的 1.0.1，使用对应快照：

```sh
cd /opt/youtmd
cp operations/release-1.0.1-56a9b5e.env .env
cp operations/release-1.0.1-56a9b5e.compose.yaml compose.yaml
cp operations/release-1.0.1-56a9b5e.Caddyfile Caddyfile
docker compose up -d --wait
```

不执行 `docker compose down -v`、`docker system prune` 或下载 / 数据删除。数据回滚需用户明确要求。
