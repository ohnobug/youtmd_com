# 2026-12-04 官网首次部署记录

本次官网使用用户自己的服务器 `47.82.118.97`，不使用 Sites 托管或 GitHub Release。正式验收结果将在最终 1.0.0 两款 ZIP 上传后补充。

- Git 分支：`dev`
- 部署前检查点：`checkpoint-2026-12-04-before-docker-deploy`
- 检查点提交：`5fc5c97459685f4f13033efc72d21d1130f849d0`
- 固定镜像：`caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`
- 项目 / 容器：`youtmd-official` / `youtmd-official-web`
- 首次上线前无旧官网，80 / 443 空闲；已有应用基线保存在服务器 `/opt/youtmd/operations/first-deploy-baseline.txt`。
- `video-library`、`meshcentral`、`v2fly-core` 属于其他应用，不停止、不重建、不清理其镜像或数据。

首次发布回退命令：

```sh
cd /opt/youtmd && docker compose stop web
```

此命令仅停止官网，保留下载文件、TLS 卷和 release 目录。站点及软件数据没有回滚授权。
