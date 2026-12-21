<div align="center">
  <!-- Logo 内联 SVG: GitHub 上 master 仅 README.md 单文件, 引用仓库图片路径会裂图, 故直接嵌入 -->
  <svg width="88" height="100" viewBox="9 6 46 52" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Opstrata 标识">
    <g fill="#3978e8">
      <path d="M32 6 55 19v6H42L32 19.35 22 25H9v-6L32 6Z"/>
      <path d="M9 29h10v6H9zM45 29h10v6H45z"/>
      <path d="M9 39h13l10 5.65L42 39h13v6L32 58 9 45v-6Z"/>
    </g>
  </svg>
  <h1>Opstrata</h1>
  <p><strong>一体化运维与研发交付平台</strong></p>
  <p>连接基础设施、可观测性、自动化处置与研发交付，让运维工作形成闭环。</p>

  <p>
    <a href="https://xpriju.github.io/Opstrata/"><strong>🌐 官网</strong></a> ·
    <a href="#在线演示"><strong>⚡ 在线演示</strong></a> ·
    <a href="#快速开始"><strong>🚀 快速开始</strong></a> ·
    <a href="#能力地图"><strong>🗺️ 能力地图</strong></a> ·
    <a href="#架构概览"><strong>🧭 架构</strong></a>
  </p>

  <p>
    <img alt="License" src="https://img.shields.io/badge/license-AGPLv3-blue.svg">
    <img alt="Backend" src="https://img.shields.io/badge/backend-Go%20%2F%20Gin-00ADD8?logo=go&logoColor=white">
    <img alt="Frontend" src="https://img.shields.io/badge/frontend-React%20%2F%20Ant%20Design-61DAFB?logo=react&logoColor=white">
    <img alt="Storage" src="https://img.shields.io/badge/storage-MySQL%20%2F%20Redis-4479A1?logo=mysql&logoColor=white">
  </p>
</div>

---

## 在线演示

- **体验地址**：<https://xpriju.github.io/Opstrata/>（官网与部署文档）
- **演示环境**：<http://124.223.113.162:30593>
- **演示账号**：`demo`
- **演示密码**：`Opstrata`

> 演示环境仅用于功能体验，请勿存放生产数据或真实凭据。

## 为什么是 Opstrata

运维工作不应该止于收到一条告警。Opstrata 将发现异常、定位问题、执行处置、审批留痕和发布变更放进同一个控制台，减少在监控、终端、作业平台与 CI 系统之间切换。

```text
可观测链路   数据源 → 规则评估 → 告警通知 → 值班响应 → 处置与复盘
运维链路     资产纳管 → 集群 / 主机 / 中间件操作 → 执行审批 → 审计
研发交付     源码 → 流水线 → 构建 → 制品 → 发布与晋级
```

适合需要统一管理多集群、多主机、告警与交付流程的运维团队。AI 用于辅助理解告警、生成排查与修复建议；实际效果取决于配置的模型与数据源，不能替代人工判断和变更审批。

## 能力地图

| 领域 | 主要能力 | 典型用途 |
| --- | --- | --- |
| 可观测与告警 | 指标、日志、链路查询，告警规则、静默抑制、通知升级、故障中心 | 从异常发现到告警处置 |
| Kubernetes | 多集群总览，节点、Pod、工作负载、网络、存储、RBAC、事件、资源拓扑与终端，[常驻节点 Shell](./docs/DEPLOYMENT.md#5-常驻节点-shell)（需预先安装） | 集群巡检与故障排查 |
| 主机与中间件 | SSH 资产、凭据管理、批量操作，数据库与中间件管理 | 统一管理基础设施与组件 |
| 自动化处置 | Ansible 剧本、定时任务、自愈规则、执行审批 | 将重复作业转为可审核流程 |
| 研发交付 | 源码项目、流水线、构建机与构建池、制品、部署目标、晋级审批 | 从代码到发布的统一工作台 |
| 值班与协作 | 排班日历、交接、订阅、多渠道通知、值班大屏 | 匹配责任人并跟踪响应 |
| 平台治理 | 多租户、角色权限、API 密钥、审计、认证配置 | 隔离团队数据并记录操作 |

### 接入生态

| 类型 | 主要集成 |
| --- | --- |
| 指标 | Prometheus、VictoriaMetrics、AWS CloudWatch |
| 日志 | Loki、Elasticsearch、VictoriaLogs、ClickHouse、阿里云 SLS |
| 链路与 APM | Jaeger、SkyWalking |
| 数据库与中间件监控 | MySQL、PostgreSQL、SQL Server、MongoDB、Redis、Kafka、RabbitMQ、RocketMQ、Etcd |
| 运维管理 | Kubernetes、SSH 主机、MySQL、Redis、PostgreSQL、Oracle、MongoDB、Nacos、Kafka-ZK |
| 主动拨测 | HTTP、TCP、ICMP、SSL |
| 通知 | 钉钉、飞书、企业微信、邮件、自定义 Webhook 等 |

监控接入与运维管理是不同能力：前者用于采集或评估指标，后者用于操作资源。具体协议、认证方式和可用操作以对应模块为准。

## 快速开始

**最快上手的路径是官网[部署页](https://xpriju.github.io/Opstrata/deploy.html)的 Docker Compose 方式**：完整的 `docker-compose.yaml`、`.env` 模板与部署清单都可在页面上直接查看、复制，全部清单随仓库开源，amd64 / arm64 双架构。

**前置要求**：Docker 20.10+ 与 Compose v2 插件 · 主机 2C4G 起步、磁盘 20G+ · 放行 8080 端口 · 镜像默认走阿里云 ACR 公共仓库。

```bash
# 1) 准备目录: 从官网部署页复制 docker-compose.yaml 与 .env 模板
#    (也可从项目代码仓库的 docs/deploy/compose 目录获取)
mkdir -p opstrata-compose && cd opstrata-compose

# 2) 生成环境配置: 编辑 .env, 填入三个必填密钥
#    数据库口令:       openssl rand -hex 16
#    JWT 签名密钥:     openssl rand -hex 32
#    数据源加密密钥:   openssl rand -hex 32

# 3) 拉起全部服务(含可选 SkyWalking 自监控子栈)
docker compose up -d

# 4) 查看就绪状态, 全部 Up 后浏览器访问 http://<主机IP>:8080
docker compose ps

# 升级: 拉取新镜像后重建(数据在 volume 中保留)
docker compose pull && docker compose up -d
```

> `.env` 含敏感信息，不要提交到仓库。首次访问平台会引导设置 `admin` 登录密码；如需预置口令供自动化使用，取消 `.env` 中 `OPSTRATA_ADMIN_PASSWORD` 的注释（仅首次建号生效）。

## 部署

官网[部署页](https://xpriju.github.io/Opstrata/deploy.html)提供三种方式，每种都给出前置要求、完整命令与真实部署清单（可折叠查看、一键复制的 YAML）：

| 方式 | 定位 | 适用场景 |
| --- | --- | --- |
| [Docker Compose](https://xpriju.github.io/Opstrata/deploy.html) · **最快上手** | 后端、前端、MySQL、Redis 一条命令拉起，数据落盘本地 volume | 体验评估、演示环境和单机轻量生产 |
| [Kubernetes 一体化清单](https://xpriju.github.io/Opstrata/deploy.html) · **单清单全栈** | 一份 YAML 包含 Namespace、密钥、数据层、前后端与节点 Shell，`kubectl apply` 一条命令完成部署 | 已有标准集群、想要可重复落盘的场景 |
| [Helm Chart](https://xpriju.github.io/Opstrata/deploy.html) · **生产推荐** | 统一编排全部组件，values 分层覆盖环境差异，升级与回滚由 Helm 管理 | 生产环境长期运行与多环境交付 |

**不知道选哪个？** 试一下 → Compose；标准集群一次性落地 → K8s 一体化清单；生产长期运行 → Helm。

**生产前必须确认**：固定镜像版本、持久化存储、密钥备份、HTTPS、网络边界和数据库备份恢复。Helm 默认的 MySQL / Redis 持久化开关为关闭，不能直接将默认 values 当作生产配置。

节点 Shell（主机终端）为 `opstrata` namespace 内的常驻 `opstrata-nodeshell` DaemonSet，默认关闭，通过 Helm values 的 `nodeShell.enabled` 或清单内 DaemonSet 启用；详见官网部署页对应章节。

## 架构概览

```mermaid
flowchart LR
    Browser[浏览器] --> Web[React 控制台 / Nginx]
    Web -->|API / WebSocket| API[Go / Gin 后端]
    API --> MySQL[(MySQL 业务数据)]
    API --> Redis[(Redis 缓存与协调)]
    API --> Artifacts[(制品存储)]
    API --> Sources[监控与日志数据源]
    API --> Infrastructure[Kubernetes / 主机 / 中间件]
    API --> Terminal[终端 Agent]
    API --> Delivery[构建与发布执行端]
    API --> Channels[通知渠道 / AI 服务]
```

前端统一提供查询、可视化与操作入口；后端负责规则评估、通知调度、权限、审批、审计和业务编排。终端与交付执行端按场景连接目标基础设施，其网络权限和执行凭据需独立管理。

## 目录结构

```text
├── backend/            Go / Gin 后端(API、规则评估、通知调度、审批、审计)
│   ├── api/            HTTP 接口层
│   ├── internal/       业务服务与模型
│   ├── pkg/            平台许可、工具库等
│   └── deploy/         后端侧部署清单与文档
├── frontend/           React / Ant Design 控制台(集群/主机/告警/交付等全部菜单)
│   └── src/pages/      各功能模块页面
├── docs/               部署文档入口与部署资源
│   └── deploy/         Compose / Helm / 原生 K8s 清单
└── site/               官网静态站(GitHub Pages 发布)
```

## 相关链接

- **官网**：<https://xpriju.github.io/Opstrata/>
- **部署文档**：<https://xpriju.github.io/Opstrata/deploy.html>
- **关于我们**：<https://xpriju.github.io/Opstrata/about.html>
- **问题反馈**：[Issues](https://github.com/xpriju/Opstrata/issues)

## 许可证

仓库 [LICENSE](./LICENSE) 为 **GNU Affero General Public License v3.0（AGPLv3）**。使用、修改、分发及通过网络提供修改版服务时，请遵守许可证全文；平台授权相关说明不替代开源许可证。
