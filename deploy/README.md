# 官网 Docker 部署

本配置只管理 `youtmd-official` 项目和 `youtmd-official-web` 容器。静态文件不需要 Node、构建服务、CDN 或 GitHub Release。Caddy 通过 ACME 自动签发并续期 `youtmd.com`、`youtmd.cn` 证书，`.cn` 以 308 跳转至 `.com` 并保留完整 URI。

## 服务器目录

```text
/opt/youtmd/
  compose.yaml / Caddyfile       本仓库 deploy/ 中的配置
  .env                          当前不可变站点路径和镜像摘要
  releases/<date>-<commit>/dist/ 每次独立上传，发布后不覆盖
  downloads/                    正式 ZIP 和 SHA256SUMS.txt，独立持久目录
  operations/                   发布、容器基线与验收记录，不公开
```

`downloads/` 与 `dist/` 分别只读挂载；Git、源码与 operations 不会公开。TLS 数据位于命名卷 `youtmd-official-caddy-data`、`youtmd-official-caddy-config`，不随站点切换删除。只发布 80/tcp、443/tcp；容器内部 8080 是健康检查，不映射到公网。

## 发布

1. 在 `dev` 确认任务相关文件已提交并推送；大改前创建并推送日期检查点。记录当前官网的 `docker inspect` 镜像 ID、Compose 配置、站点路径、源提交和其他容器状态。
2. 用 `git archive <已提交commit> dist` 导出静态文件，上传到新的 release 目录。同步该提交的 `deploy/compose.yaml` 和 `deploy/Caddyfile` 到 `/opt/youtmd/`。不要上传 `.git`、node_modules 或凭据。
3. 将最终 ZIP 先上传至不公开的 `operations/` 暂存目录并命名为 `.uploading`，比较本地和服务器字节数及 SHA-256 后原子移入 `downloads/`。只对新版本文件操作，不覆盖已发布的同名不同内容包。各版本和独立组件的校验文件使用 `sha256  filename` 格式，保存为 `SHA256SUMS-<版本>.txt`；公开的 `SHA256SUMS.txt` 聚合保留已发布各版的校验行，先在私有目录生成，再原子替换。
4. 设置 `/opt/youtmd/.env`：

   ```dotenv
   SITE_RELEASE=/opt/youtmd/releases/<date>-<commit>/dist
   DOWNLOADS_DIR=/opt/youtmd/downloads
   CADDY_IMAGE=caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0
   ```

5. 在 `/opt/youtmd` 运行：

   ```sh
   docker compose config --quiet
   docker compose run --rm --no-deps web caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
   docker compose up -d --wait
   ```

6. 公网核验两域证书、HTTP→HTTPS、`.cn` 含路径/查询参数的跳转、首页和全部本地素材、缺失 ZIP 返回 404、所有新增包及组件的 HEAD 类型/大小、Range 206，以及 HTTPS 完整流后的 SHA-256。确认其他容器 ID、镜像和启动时间未变化。

## 回退边界

代码回退使用 `git revert --no-edit <该独立任务提交完整SHA>`，不重置共享工作区。部署检查点为 `checkpoint-2026-12-04-before-docker-deploy`，对应 `5fc5c97459685f4f13033efc72d21d1130f849d0`。

线上回退优先恢复已经验收的前一个 `.env`、Compose/Caddy 配置和不可变 release 目录，再运行 `docker compose up -d --wait`。发布记录必须包含这些明确路径和对应命令，不能只写“回到上一版”。重新部署前核对目标版本没有覆盖其他任务已发布的改动。

首次上线没有旧官网可以恢复；首次发布回退可仅停止官网：

```sh
cd /opt/youtmd && docker compose stop web
```

该操作保留下载、TLS 卷及全部 release 目录，也不会停止其他项目。不要运行 `docker compose down -v`、`docker system prune`，不要删除下载、证书、文章、图片、数据库、采集记录或软件用户数据。数据回滚需要用户明确要求。

实际发布信息见 [发布记录](DEPLOYMENT.md)。
