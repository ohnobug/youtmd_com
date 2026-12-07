# 2026-12-04 官网首次部署记录

本次官网已部署至用户自己的服务器 `47.82.118.97`，使用独立 Docker / Caddy，不使用 Sites 托管或 GitHub Release。两款 1.0.0 ZIP 已公开，源码仍在 `dev`。

- Git 分支：`dev`
- 部署前检查点：`checkpoint-2026-12-04-before-docker-deploy`
- 检查点提交：`5fc5c97459685f4f13033efc72d21d1130f849d0`
- 固定镜像：`caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`
- 项目 / 容器：`youtmd-official` / `youtmd-official-web`
- 当前站点源提交：`a1db13e3844cd1c32882b13df20f8a9e7941b451`
- 软件源提交：`24a2f4df2bea280eda343c2a34780e6b42595175`
- 软件标签：`youtmd-v1.0.0`、`checkpoint-2026-12-04-youtmd-tool-1.0.0`
- 不可变站点目录：`/opt/youtmd/releases/20261204T1102-a1db13e/dist`
- 当前容器 ID：`b1e54d402f9e9f8e23a5fac1ffd16df987acf4d44a9a67f6700373f056165c45`
- 部署后容器 `running` / `healthy`，重启计数为 0；站点及下载均只读挂载。
- 首次上线前无旧官网，80 / 443 空闲；已有应用基线保存在服务器 `/opt/youtmd/operations/first-deploy-baseline.txt`。
- `video-library`、`meshcentral`、`v2fly-core` 属于其他应用，不停止、不重建、不清理其镜像或数据。

## 公网入口与文件

- 官网：[https://youtmd.com/](https://youtmd.com/)
- 备用域名：[https://youtmd.cn/](https://youtmd.cn/)，308 跳转至 `.com` 并保留 URI。
- 下载元数据：[release.json](https://youtmd.com/release.json)
- 校验文件：[SHA256SUMS.txt](https://youtmd.com/downloads/SHA256SUMS.txt)

| 文件 | 精确大小 | SHA-256 |
| --- | --- | --- |
| [轻量版](https://youtmd.com/downloads/youtmd-tool-1.0.0-windows-x64.zip) | 12,060,285 字节 / 11.50 MiB | `9547e6dc2e662749796fd8fee41daaeb509b1604bbb5289aa0f7385460ff1a94` |
| [OCR 完整版](https://youtmd.com/downloads/youtmd-tool-1.0.0-windows-x64-ocr.zip) | 124,106,903 字节 / 118.36 MiB | `659246d062ebfd94621044983a23fea5179e2991b0df99a84eb7b7a652b28008` |

先上传至不公开的 `/opt/youtmd/operations/*.uploading`，服务器比较字节数和 SHA-256 后原子移动至独立 `/opt/youtmd/downloads/`，没有将 ZIP 放入 Git。此目录独立于 release，代码或样式回退保留下载文件。

## 已验证

- `npm run check`：101 项静态检查通过，含页面 / manifest 大小、SHA、URL、默认包和软件源提交的一致性。
- `npm run test:browser`：261 项 Edge 检查通过；新增的完整 SHA 和字节数在四种宽度均无溢出。
- 两域受信任 TLS 链通过客户端验证，CA 为 Let's Encrypt YE1，有效期至 2027-03-04；Caddy 持久卷负责续期。
- HTTP 到 HTTPS 为 308；`.cn` 的实际下载 URI 和查询参数跳转至 `.com` 后保持完整。
- 首页与源文件内容一致；13 个本地资源 / robots / sitemap 返回 200。缺失下载、`.env`、`.git/config`、operations 均返回 404。
- 两款 ZIP 的公网 HEAD 均为 200，`Content-Type: application/zip`，`Content-Disposition: attachment`，长度与表格一致。
- 两款 ZIP 均通过外部客户端 `Range: bytes=0-1023` 的 206、Content-Range、1024 字节长度与 ZIP 头检查；轻量版另通过外部 1 MiB Range。
- 两包均已通过服务器文件 SHA-256，以及经过真实 Caddy HTTPS / 受信任证书的完整流 SHA-256。该完整流使用 `--resolve youtmd.com:443:127.0.0.1`，不把服务器本机网络校验等同于外部链路吞吐量测试。
- Windows 公网轻量包完整下载因链路较慢，在 24.7% 时主动停止，未将其记为失败或完整下载通过；不声称已完成 Windows 外部整包 SHA 复核。外部 1 MiB Range 与两包 HEAD / 1 KiB Range 已通过；完整字节内容由服务器文件和服务器 HTTPS 全流双重 SHA 校验覆盖。
- 部署前后其他三容器的 ID、镜像 ID、状态和启动时间逐行比较完全一致。未修改其端口、服务、镜像或数据。

本地详细审计 JSON 位于被忽略的 `artifacts/live-verification.json`；服务器配置快照与发布记录位于 `/opt/youtmd/operations/release-a1db13e.*`，不向公网暴露。

## 精确恢复范围

首次发布回退命令：

```sh
cd /opt/youtmd && docker compose stop web
```

此命令仅停止官网，保留下载文件、TLS 卷和 release 目录。站点及软件数据没有回滚授权。

当前版本已验证的配置、镜像摘要和站点路径已保存。以后如需恢复此版本，先确认不会覆盖其他任务已发布的修改，然后执行：

```sh
cd /opt/youtmd
cp operations/release-a1db13e.env .env
cp operations/release-a1db13e.compose.yaml compose.yaml
cp operations/release-a1db13e.Caddyfile Caddyfile
docker compose up -d --wait
```

仅回退本次发布元数据 / 下载卡 / HTTP 配置的 Git 命令：

```sh
git revert --no-edit a1db13e3844cd1c32882b13df20f8a9e7941b451
```

独立 Docker 配置提交为 `3e678a7eb84d3b802550cd9603bbd1925175d06d`。完整任务的回退还应先撤销后续发布记录提交，再撤销上述两次实现提交；完整提交号及按顺序的精确命令随最终交付给出，避免用动态 `HEAD` 范围回退其他工作。Git 回退不会自动修改线上容器。
