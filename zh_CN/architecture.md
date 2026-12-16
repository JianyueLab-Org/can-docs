# 系统架构

CAN 将连飞连接、实时数据、语音和会员服务分开。下图展示公开可见的服务边界。仓库和维护分工见[项目与维护分工](./developers.md)。

## 系统总览

```mermaid
flowchart LR
    Client[飞行员与管制客户端] -->|FSD 协议| FSD[连飞服务]
    Client -->|Mumble| Voice[语音服务]
    FSD --> Feed[公开实时数据流]
    Feed --> Radar[网页雷达]
    Radar -->|航路与气象| Member[会员与开放 API]
    Sites[考试、管制与教员网站] --> Member
    Apps[第三方应用] -->|OAuth / OIDC 与授权 API| Member
    AeroSite[航行资料查询网站] --> Aero[航行资料服务]
    VA[虚拟航司网站] --> VAService[虚拟航司服务]
    Voice -->|校验会员登录凭据| Member
```

- **连飞服务**处理机组与管制员的在线连接；公开数据流提供在线状态和位置，不需要用 FSD 客户端登录就能读取。
- **会员与开放 API**提供身份、会员数据及气象等接口。第三方访问受保护的会员数据时，需要注册应用并取得相应授权。
- **航行资料服务**提供机场、跑道、航路点、航路和飞行程序；**虚拟航司服务**管理航司成员、权限和账本。两者不负责实时连飞连接。

## 从客户端到雷达和语音

```mermaid
sequenceDiagram
    participant P as 飞行员客户端
    participant F as 连飞服务
    participant D as 公开实时数据流
    participant R as 网页雷达
    participant V as 语音服务
    participant C as 管制语音客户端
    P->>F: 通过 FSD 发送位置更新
    F->>D: 发布在线位置
    D-->>R: 提供 SSE 更新或 JSON 快照
    Note over R: 更新地图上的在线机组
    P->>V: 在所用频率上发送语音
    V-->>C: 向收听该频率的管制员转发语音
```

网页雷达优先使用 SSE，连接不可用时轮询 JSON 快照。无线电音频不经过 FSD 或公开数据流；能在雷达上看到机组，不代表语音也已连通。

要接入公开接口或登记 OAuth 应用，请访问[开发者中心](https://platform.ceruleanavi.net/)。
