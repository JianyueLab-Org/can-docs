# 开发者：项目与维护分工

本页列出 Cerulean Aviation Network（CAN）的公开仓库、项目职责和维护者。

## 会员平台与开发者服务 {#platform}

| 项目 | 负责什么 | 维护者 |
|---|---|---|
| `can-dev` | 开发者中心：应用登记、API 参考和地面图预览。 | `@jhl-hk` |

## 连飞、管制与培训 {#network}

| 项目 | 负责什么 | 维护者 |
|---|---|---|
| `can-fsdopen` | 可独立运行的开源 FSD 服务端，不依赖 CAN 会员服务。 | `@jhl-hk` |
| `can-radar` | 网页实时雷达：查看机组、管制席位和飞行航路。 | `@jhl-hk` |
| `can-controller` | 管制员工作台：席位预约、分部规则和 ATIS 制作。 | `@jhl-hk` |
| `can-portal` | 教员与监督员工作台：培训、晋级、活动管理和 SweatBox 场景生成。 | `@jhl-hk` |
| `can-exam` | 考试中心：供学员参加考试、查阅培训资料，供授权人员编辑题库。 | `@jhl-hk` |

## 语音与通播 {#voice}

| 项目 | 负责什么 | 维护者 |
|---|---|---|
| `can-audio` | 连飞语音服务器、共享语音引擎和服务端 ATIS 播放。 | `@lpxlpx7` |
| `can-audio-client` | 管制员桌面语音客户端：收听、发话和管理频率。 | `@lpxlpx7` |
| `can-atis` | 桌面 ATIS 客户端：制作通播并向网络发送语音。 | `@lpxlpx7` |

## 航行资料与飞行准备 {#flight-planning}

| 项目 | 负责什么 | 维护者 |
|---|---|---|
| `can-database` | 航行资料查询网站。 | `@jhl-hk` |
| `can-efb` | 网页电子飞行包：导入 SimBrief 飞行计划、查看天气和航路、查阅飞行日志。 | `@jhl-hk` |

## 桌面与移动客户端 {#clients}

| 项目 | 负责什么 | 维护者 |
|---|---|---|
| `can-pilot-client` | 将飞行模拟器接入 CAN，供飞行员连飞。 | `@lpxlpx7` |
| `can-downloader` | 安装和更新 CAN 桌面客户端。 | `@lpxlpx7` |

## 虚拟航司 {#virtual-airlines}

| 项目 | 负责什么 | 维护者 |
|---|---|---|
| `can-va` | 虚拟航司网站：航司目录、航司成立申请、成员、职级和账本。 | `@jhl-hk` |

## 文档、设计与反馈 {#resources}

| 项目 | 负责什么 | 维护者 |
|---|---|---|
| `can-docs` | 发布平台总则、管制员指南和会员文档。 | `@jhl-hk` |
| `can-ui` | 维护 CAN 网站共用的设计系统、导航和界面组件。 | `@jhl-hk` |
| `can-issues` | 汇总公开的问题报告、数据勘误和功能建议。 | `@jhl-hk` |

要接入 CAN，请访问[开发者中心](https://platform.ceruleanavi.net/)。不确定问题属于哪个项目时，可以在[公开反馈区](https://github.com/JianyueLab-Org/can-issues/issues)提交问题，不必先联系个人维护者。
