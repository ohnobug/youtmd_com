# 官网文案与下载区精简发布记录 · 2026-12-09

本次只调整推广页面。应用正式下载版本仍为 1.1.6；release.json、历史下载包与 SHA256 文件保持原有内容。APP 的 1.1.7 本地测试版未在官网发布。

## 版本与验证

| 阶段 | 站点提交 | 不可变目录 |
| --- | --- | --- |
| 文案前基线 | a95fe74a333b0e231bffacfc4bdf9f60c9eb7d7d | /opt/youtmd/releases/20261209-1.1.6-661b6ea/dist |
| 推广文案 | e86313dfb7b1b75f56d5fcc206c8987106af57c6 | /opt/youtmd/releases/20261209-homepage-copy-e86313d/dist |
| 下载区精简（当前线上） | 8a19114605eb68c7768511e21c7abd0973ecd441 | /opt/youtmd/releases/20261209-download-cleanup-8a19114/dist |

文案改为“截图说重点，录屏讲明白。”，按使用收益说明产品，不在推广区堆放开发问题或技术修复记录。下载卡保留版本、约计大小、OCR 选择与下载入口，移除精确字节、压缩包文件名、长 SHA256 和安装脚注。

大改前日期标签 `checkpoint-2026-12-09-before-homepage-copy` 指向 a95fe74a333b0e231bffacfc4bdf9f60c9eb7d7d，已推送。两个内容阶段独立提交。

- 推广阶段：107 项静态与 261 项浏览器检查；下载区精简阶段：104 项静态与 261 项浏览器检查，通过移动端/桌面视觉检查。
- 推广阶段：16 项外部 TLS、页面、manifest、下载 HEAD/Range、重定向、历史包与 404 核验通过。
- 精简阶段核对线上 HTML 与归档相同，release.json 和下载聚合校验表未改变；video-library、meshcentral、v2fly-core 的身份、镜像和运行状态未改变。
- 当前 HTML SHA256：53af8b612c5bc7ce5cd9fe5b85ab82846fbda674cd9c50fc1b8b0ce5f7d701c2。
- 当前容器：604438d8a51b38eb28ffa1816ea6c8c3d4c6c10ea0a4dd27f7293ec586aeb42a。记录时再次远程核对为 running / healthy，HTML 哈希一致。
- 镜像：caddy@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0，两个阶段未变。
- 推广前操作快照：operations/20261209-before-homepage-copy/；精简前操作快照：operations/20261209-before-download-cleanup/。

## 精确恢复范围

仅撤销下载区精简代码：`git revert --no-edit 8a19114605eb68c7768511e21c7abd0973ecd441`。

同时撤销两个推广内容提交：`git revert --no-edit 8a19114605eb68c7768511e21c7abd0973ecd441 e86313dfb7b1b75f56d5fcc206c8987106af57c6`。

代码回退不自动切换线上。线上恢复优先重用已验证的不可变目录。下面命令仅撤销下载区精简：先确认线上仍是此记录中的版本，且没有需要保留的后续任务发布；只替换 SITE_RELEASE，保留现有镜像、Compose、Caddyfile、下载目录和 TLS 卷。

```sh
cd /opt/youtmd
python3 - <<'PY'
from pathlib import Path
p = Path('.env')
text = p.read_text()
old = 'SITE_RELEASE=/opt/youtmd/releases/20261209-download-cleanup-8a19114/dist'
new = 'SITE_RELEASE=/opt/youtmd/releases/20261209-homepage-copy-e86313d/dist'
assert text.count(old) == 1, '线上版本已改变，先核对后续任务'
Path('operations/before-manual-rollback-site.env').write_text(text)
p.write_text(text.replace(old, new))
PY
docker compose up -d --wait web
```

若需同时撤销推广文案，确认上述恢复范围后，将目标 SITE_RELEASE 改为 `/opt/youtmd/releases/20261209-1.1.6-661b6ea/dist`。不删除当前或历史站点目录、下载 ZIP、校验表、TLS、文章、图片、数据库、采集记录或用户数据。不停止其他服务。更新此记录没有执行恢复或再次部署。
