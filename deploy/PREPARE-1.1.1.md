# 1.1.1 未发布准备记录 · 2026-12-08

本版仅保留本地、源码和服务器私有暂存检查点，**没有上线或公开下载**。用户新增直播状态双列卡片与手机观看二维码需求，下一正式发布等待 1.1.2；不推送 1.1.1 正式 release tag。

## 已保存

- 网站准备前标签：`checkpoint-2026-12-08-before-1.1.1-site-release`，指向 `7257819c687085a0504e58cdd2add7e7d212b822`，已推送。
- 软件代码：`03eabb0ab498a576216f9bf0f0d833246511efac`。
- 本地验证：105 项静态检查、261 项 Edge 检查通过。
- 私有暂存：`/opt/youtmd/operations/20261208-1.1.1-staging/`，三个 `.uploading` 文件的实际大小和 SHA 均匹配。
- 模型与 1.1.0 字节相同，服务器只读复制旧模型到新私有文件名后重新校验，未改旧文件。

| 暂存文件 | 字节数 | SHA-256 |
| --- | ---: | --- |
| `youtmd-tool-1.1.1-windows-x64.zip.uploading` | 6,132,384 | `a84e0ae4b8e957102f81b8809f7f8b61a68a8095e62f778120d33c19622f0ed9` |
| `youtmd-tool-1.1.1-windows-x64-ocr.zip.uploading` | 23,760,364 | `e2ff46948a454cb767a069c94b154e7f202239800943a1c2fef38c981e1551ef` |
| `ocr-int8-models-1.1.1.zip.uploading` | 3,755,499 | `43b51136236960f7a2da59f3cc93bab3d61916b48bb62daed418641ed5296857` |

## 生产边界

生产仍为 [1.1.0](DEPLOYMENT.md)，站点目录 `/opt/youtmd/releases/20261208-1.1.0-8bdc63f/dist`，镜像保持 `caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0`。

没有切换首页、release.json、聚合 SHA 清单或容器配置。旧九份资产及其他应用均保留。发布前快照另存 `/opt/youtmd/operations/20261208-before-1.1.1/`，但本版没有部署，因此不需要执行线上回退。

下一轮 1.1.2 需要使用自己的最终清单和检查点，不执行此目录中的 1.1.1 发布脚本，不覆盖或清理 1.1.1 暂存与任何旧版本数据。源码准备提交的精确 `git revert --no-edit <完整SHA>` 命令随交付给出。
