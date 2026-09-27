# 微信云托管

本项目是静态网页，使用 Nginx 提供 HTTP 服务，不需要数据库或业务密钥。

## 生成部署包

在项目根目录运行：

```sh
python3 scripts/package_wechat_cloud.py
```

命令在 `build/wechat-cloud/<时间戳>/` 下生成可上传的 ZIP、展开后的 `source/` 和 SHA-256 清单。
部署包只包含 `site/`、Dockerfile 和 Nginx 配置，不包含研究原件、备份、开发环境或本地证书。
打包会检查 Three.js 核心文件、地图数据和六张民宿照片是否齐全。

## 控制台部署参数

在 [微信云托管控制台](https://cloud.weixin.qq.com/cloudrun) 选择目标小程序/公众号及环境。
新增独立服务，建议名称 `jiuhuashan-map`，代码来源选“本地上传”，上传生成的 ZIP。

| 参数 | 值 |
| --- | --- |
| 构建目录 | 项目根目录 `.` |
| Dockerfile | `Dockerfile` |
| 容器监听端口 | `8080` |
| HTTP 健康检查 | `/healthz`，成功状态码 `200` |
| 公网访问 | 开启，用于普通浏览器和微信内置浏览器 |
| 环境变量 / 数据库 | 无需配置 |

实例规格先选平台允许的最小规格；扩缩容及计费按目标环境的设置核对。
如出现开通、协议或付费确认，由账号所有者完成。
构建完成后检查版本运行状态，再将流量发布到该版本。

## CLI 部署

官方工具是 `@wxcloud/cli`。先由账号所有者完成 CLI 登录，再查看环境和服务：

```sh
npx --yes --package=@wxcloud/cli@2.3.3 wxcloud env:list
npx --yes --package=@wxcloud/cli@2.3.3 wxcloud service:list --envId '<环境ID>'
```

确认目标环境及服务后，部署本次生成的 `source/` 目录：

```sh
npx --yes --package=@wxcloud/cli@2.3.3 wxcloud run:deploy '<生成的 source 绝对路径>' \
  --envId '<环境ID>' --serviceName jiuhuashan-map \
  --containerPort 8080 --dockerfile Dockerfile
```

CLI 2.3.3 声明 Node.js 16；本机 Node.js 24 已能显示帮助，实际认证和部署兼容性需在登录后验证。
不要把 CLI 私钥写入仓库、部署包或聊天记录。

## 验证与回滚

上线须同时确认：版本运行正常、流量已发布、公网 HTTPS 首页及 `/healthz` 返回 200；
`/vendor/build/three.module.js` 和地图 JSON 均可访问且内容与打包清单一致；
在桌面和手机浏览器检查地图、搜索、地点卡片与民宿照片。
本地打包成功不代表云端构建、发布或公网访问已成功。

后续更新如需回滚，在云托管版本列表把流量切回上一正常版本；保留旧版本直至新版本验收。
本次改动前的网页及配置备份位于项目 `backup/wechat-cloud-*`。

参考：[官方 CLI](https://www.npmjs.com/package/@wxcloud/cli)、[Nginx 官方镜像](https://hub.docker.com/_/nginx)。
