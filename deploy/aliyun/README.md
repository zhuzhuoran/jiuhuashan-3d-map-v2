# 阿里云地图自动发布

本仓库不附带线上站点。要部署到自己的服务器：把 `deploy_server.py` 里的 `DOMAIN` 和工作流里的 `deploy@server.example` 改成自己的，再设置仓库变量 `MAP_DOMAIN`（只填域名）和下面两项 secrets。没有设置 `MAP_DOMAIN` 时，工作流只检查，不发布。只部署 `main` 分支；PR 仅检查，不发布。

## 自动流程

1. GitHub Actions 检查部署安全边界、定位和搜索逻辑。
2. 运行 `scripts/build_web.sh` 重新生成 bundle 和入口版本号；无需人工提交生成后的 bundle 才能发布。
3. 在隔离 Chromium 中检查桌面和手机尺寸的实际三维渲染、视角切换、资源错误。
4. 打包 `site/`，附提交 SHA 和逐文件 SHA256 清单。
5. 专用受限 SSH 账号 `deploy` 只接受 `deploy <40位SHA> <64位包校验值>`，不能打开 shell、传任意命令或转发端口。
6. 服务器校验包、拒绝路径穿越/符号链接/额外文件，使用服务器上 root 持有的固定 Dockerfile 构建。CI 上传不能替换构建指令或获得通用 Docker 权限。
7. 先在随机的本机回环端口启动候选容器，检查健康状态和全部资源哈希；通过后替换地图容器，再校验 HTTPS 虚拟主机。失败恢复原容器。
8. GitHub 再从公网核对 `__deployment.json` 与本次提交 SHA。

网站更新不会改动 同机其他服务 的配置、原 API、证书或续期任务。地图仍仅绑定 `127.0.0.1:8080`，由已有 Nginx 转发。

## 凭据与维护

- 仓库 Actions secrets：`ALIYUN_MAP_DEPLOY_KEY`、`ALIYUN_MAP_KNOWN_HOSTS`。
- Secrets 不存在源码中；known_hosts 来自现有可信管理 SSH 会话，而非 CI 临时无条件信任扫描。
- 服务器接收器：`/opt/jiuhuashan-map/auto/`；root 所有、发布账号不可写。
- 状态：`/opt/jiuhuashan-map/auto-current.json`，保存生效 SHA、容器、上次容器和资源数。
- 新流程保留最近两个自动发布备份容器和三个源文件发布目录；以前的手动备份不删除。
- 修改 `deploy/aliyun/deploy_server.py`、`release.py`、`ssh_gate.py` 或固定 Dockerfile 不会自动提升权限覆盖服务器安装。此类基础设施升级必须经管理员审核安装；网站 JS/CSS/数据/照片照常自动发布。
- GitHub Actions 页面可查看每次结果，也可通过 “Run workflow” 在 main 手动触发。
- GitHub 私有仓库 Actions 受账户额度和运行时限制；超额、网络故障或被禁用时不能保证触发成功，应查看该次日志。

## 回滚边界

构建/候选验收失败时不碰线上；切换或服务器验收失败时恢复原容器。公网最终复核遇到外部网络故障会使工作流报错，但不会仅因外部网络波动自动替换已通过服务器验收的版本。主机断电、Docker 故障、管理员同时操作不在自动回滚的保证范围内。

需要人工回滚时先读取 `auto-current.json` 和 Docker 实际状态，由管理员核实目标备份后恢复，不要盲目复制历史容器名。

## 本地验证

```sh
python3 -m unittest discover -s deploy/aliyun -p 'test_*.py' -v
node --test scripts/test_geolocation.mjs scripts/test_place_search.mjs
sh scripts/build_web.sh
```

浏览器检查采用项目原有的 Playwright 1.56.0。`smoke.cjs` 可用 `BASE_URL` 指向测试页面，用 `CHROMIUM_PATH` 指定现有 Chrome；手机视口不替代 iPhone/安卓微信真机确认。
