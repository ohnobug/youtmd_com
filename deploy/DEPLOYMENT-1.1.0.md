# 2026-12-08 · 官网 1.1.0 发布记录

1.1.0 已发布到用户服务器 `47.82.118.97`，继续使用独立 Docker / Caddy 和蓝紫静态官网。历史记录：[1.0.2](DEPLOYMENT-1.0.2.md)、[1.0.1](DEPLOYMENT-1.0.1.md)、[1.0.0](DEPLOYMENT-1.0.0.md)。

本轮用户已明确授权 GitHub Release。官网保留直接下载与 GitHub 发行列表入口；主任务在本次官网三资产验收后，推送 `v1.1.0` 触发仓库 Actions，从官网下载资产、核对已提交 manifest 后创建 Release。GitHub Release 状态由该工作流独立验收，不把官网上线等同于 Release 已完成。

## 当前生产版本

- 官网：[https://youtmd.com/](https://youtmd.com/)；[https://youtmd.cn/](https://youtmd.cn/) 使用 HTTPS 308 跳转，保留完整 URI。
- 官网源提交：`8bdc63fa4875ffcaf2f46c0dc49de5274176e081`。
- 软件源提交：`b86eab53d6574179afaa6ed3caa5caefc2f3ced4`。
- 软件发行 manifest 提交：`ed139d21c453d224c06ff717a5da22d3cfa89a97`；仅补充三资产 SHA 清单，资产 sourceCommit 保持上述已验证代码提交。
- 站点目录：`/opt/youtmd/releases/20261208-1.1.0-8bdc63f/dist`。
- Docker 项目 / 容器：`youtmd-official` / `youtmd-official-web`。
- 容器 ID：`4c818f9620e951f376fcfea41fa7a79f0dce4438c1f3874cf40c1bc3704010ab`；发布后 `running / healthy`，重启次数 0。
- 镜像保持 `caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`。
- 静态站、下载目录仍分别只读挂载；TLS 命名卷保持不变。

本版说明同步原生 C++ OCR、INT8 权重与 FP32 激活、UPX 压缩及 CFG DLL 保留、Free Pascal 原生直播 HTTP、浏览器鼠标键盘反控、直播和 IM 的可编辑 / 随机访问密钥、直播网络接口与复制 / 工具栏调整、原生语言保存后即时切换。量化指标限定为 28 个验证样本，未写成全 INT8 或通用准确率保证。

Lite 保留主程序、QR、资源和原生 OCR 安装组件，不预装 ORT、SRS 或模型。OCR 安装时联网取微软官方 ORT 与官网量化模型；完整包离线包含全部运行组件与模型，无 Python、无 lighttpd。

## 三份正式资产

| 资产 | 字节数 | MiB | SHA-256 |
| --- | ---: | ---: | --- |
| [轻量版](https://youtmd.com/downloads/youtmd-tool-1.1.0-windows-x64.zip) | 6,132,885 | 5.85 | `3b79ea13f64ed9f2b865772412372f216e79e572e7e81e85d61ae5e70332c24d` |
| [OCR 完整版](https://youtmd.com/downloads/youtmd-tool-1.1.0-windows-x64-ocr.zip) | 23,760,858 | 22.66 | `d73903c3db1759bb5ebe3ff4a0b5b17ba0ff0eacd57729eb4888521113d07d38` |
| [量化模型](https://youtmd.com/downloads/ocr-int8-models-1.1.0.zip) | 3,755,499 | 3.58 | `43b51136236960f7a2da59f3cc93bab3d61916b48bb62daed418641ed5296857` |

模型为安装器依赖，固定 URL 与校验值同时记录在 [release.json](https://youtmd.com/release.json) 的 `components`；两个软件包仍在 `packages`。未将本地 raw 对照包上传官网。

[本版 SHA256SUMS](https://youtmd.com/downloads/SHA256SUMS-1.1.0.txt) 含三行；[聚合清单](https://youtmd.com/downloads/SHA256SUMS.txt) 保留旧六行及本版三行。此前三个版本的六个 ZIP 内容与 URL 未改变。所有新文件先上传到非公开 `operations/20261208-1.1.0-staging/`，核对字节数和 SHA 后才原子移入独立 `downloads/`。ZIP 不入 Git。

## 已完成的验收

- 最终元数据填入后，`npm run check` 105 项静态检查通过；`npm run test:browser` 261 项 Edge 检查通过，覆盖四种宽度、键盘操作、无 JS 与无第三方运行请求。
- 外部客户端验证双域受信任 TLS、HTTP→HTTPS、`.cn` 真实模型 URI 和查询参数的 308 保留跳转。
- 首页与提交的 HTML 一致；公开 release.json 与本地版本、源提交、三个 URL、字节数和 SHA 完全一致。
- 13 个静态资源 / robots / sitemap 返回 200；缺失文件、`.env`、`.git/config`、operations 返回 404。
- 三个新 ZIP 外部 HEAD 均为 200，类型 `application/zip`、附件响应和精确 Content-Length 正确。
- 三个新 ZIP 的外部 `Range: bytes=0-1023` 均为 206，Content-Range、1024 字节长度和 ZIP 头匹配。
- 旧六个 ZIP 的外部 HEAD 仍为 200，长度及类型未变；服务器九个文件 SHA 全部通过。
- 三个新 ZIP 经服务器真实 Caddy HTTPS 完整流读取，重新计算的字节数与 SHA 均匹配。该流通过 `--resolve youtmd.com:443:127.0.0.1` 校验证书，不等同于 Windows 外部整包下载或外部测速。
- `video-library`、`meshcentral`、`v2fly-core` 的 ID、镜像 ID、状态和启动时间与发布前快照逐行一致。没有停止、重建、清理或修改它们。

本地外部探针证据为 `artifacts/live-verification-1.1.0.json`；服务器证据与配置快照位于 `operations/release-1.1.0-8bdc63f.*`，不向公网提供下载。

## Git 检查点和代码回退

发布前标签 `checkpoint-2026-12-08-before-1.1.0-site-release` 已推送，对应 `dc19a04b2b14c527f8bbdcaad9ae681613b6c763`。仅撤销本版官网内容与元数据：

```sh
git revert --no-edit 8bdc63fa4875ffcaf2f46c0dc49de5274176e081
```

完整任务含发布记录的精确回退命令随最终交付提供。Git 回退不会自动修改线上容器，不使用 `reset --hard`。

## 精确恢复已验证的 1.0.2 官网

发布前保存了旧站点提交 `56847a877f0759470249d613cdf476237cb746fe`、路径 `/opt/youtmd/releases/20261207-1.0.2-56847a8/dist`、固定镜像及完整配置。确认没有后续官网发布需要保留后，执行：

```sh
cd /opt/youtmd
cp operations/20261208-before-1.1.0/site.env .env
cp operations/20261208-before-1.1.0/compose.yaml compose.yaml
cp operations/20261208-before-1.1.0/Caddyfile Caddyfile
docker compose up -d --wait
```

仅恢复官网代码和配置，保留旧六包、本版两包、模型 ZIP、全部校验文件、TLS、文章、图片、数据库、采集记录与个人数据；不触碰其他容器或 GitHub Release。

以后恢复当前 1.1.0 时使用：

```sh
cd /opt/youtmd
cp operations/release-1.1.0-8bdc63f.env .env
cp operations/release-1.1.0-8bdc63f.compose.yaml compose.yaml
cp operations/release-1.1.0-8bdc63f.Caddyfile Caddyfile
docker compose up -d --wait
```

不执行 `docker compose down -v`、`docker system prune` 或下载 / 数据删除。数据回滚须用户明确要求。
