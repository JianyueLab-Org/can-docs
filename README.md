# can-docs

Cerulean Aviation Network 的会员文档站，VitePress。地址是
`docs.ceruleanavi.net`。

## 目录结构

按标准 locale 代码分目录，每种语言的正文和壳文案都在自己的文件夹里，URL 就是目
录名：

```
index.md               语言分流页（/，不属于任何语言）
zh_CN/
  ui.json              该语言的壳文案（导航、侧栏、搜索、404、frame 外壳文案…）
  index.md             /zh_CN/
  regulation.md        /zh_CN/regulation              平台总则（现行，第四版）
  revisions.md         /zh_CN/revisions               修订历史与公示信息
  atc.md               /zh_CN/atc                     管制员准则
  instructor-ratings.md        /zh_CN/instructor-ratings        教员管理制度：等级定义（未施行）
  instructor-qualification.md  /zh_CN/instructor-qualification  教员管理制度：教员资格认定办法（未施行）
  instructor-management.md     /zh_CN/instructor-management     教员管理制度：教员管理条例（未施行）
  instructor-training.md       /zh_CN/instructor-training       教员管理制度：教员培训与考核实施细则（未施行）
  developers.md        /zh_CN/developers              项目与维护分工
  architecture.md      /zh_CN/architecture            系统架构
  history.md           /zh_CN/history                 平台的历史
  privacy.md           /zh_CN/privacy                 隐私说明
  how-to-become-a-atc.md  /zh_CN/how-to-become-a-atc   怎么成为管制员
  training-observer.md    /zh_CN/training-observer     见习观察员
  archive/
    regulation_3rd.md  /zh_CN/archive/regulation_3rd  规章制度 第三版（已归档）
    regulation_2nd.md  /zh_CN/archive/regulation_2nd  规章制度 第二版（已归档）
    regulation.md      /zh_CN/archive/regulation      规章制度 第一版（已归档）
en_US/
  ui.json
  index.md             /en_US/
  regulation.md        /en_US/regulation         《平台总则》英文译本
  privacy.md           /en_US/privacy            隐私说明英文版，和中文版同时修改
```

`ui.json` 里 `docs.sections.*` 是侧栏的分组名，`frame.docs.*` 是侧栏条目名和本页
目录的标题。`frame` 块的其余部分是外壳（`CanFrame`）用的文案：跳转到主内容、菜单、
快速跳转、外观、语言切换。没有 `theme.network`：网络站点
列表不在这里。`.vitepress/config.mts` 只从这两份文件里取字，导航结构本身
写成一份共用的 `themeConfigFor()`，免得各语言各自漂移。两份词典的键必须一一对
应，链接地址集中在 `config.mts` 顶部的 `DOC` 和 `docsFor()` 里。

## 内容从哪来

`atc.md`、`history.md` 和归档的第一版、第二版规章来自 can-web 的 `/docs` 版块
（`src/content/docs/*.mdx`，can-web 里已删除）。`atc.md` 和 `history.md` 迁入后在
本站修订过。归档的第三版是在本站写的，没有 can-web 原文件：

| 本站路径                          | 原路径                   | 原文件                                  |
| --------------------------------- | ------------------------ | --------------------------------------- |
| `/zh_CN/atc`                    | `/docs/atc`            | `src/content/docs/atc.mdx`            |
| `/zh_CN/history`                | `/docs/history`        | `src/content/docs/history.mdx`        |
| `/zh_CN/archive/regulation`     | `/docs/regulation_1st` | `src/content/docs/regulation_1st.mdx` |
| `/zh_CN/archive/regulation_2nd` | `/docs/regulation_2nd` | `src/content/docs/regulation_2nd.mdx` |
| `/zh_CN/archive/regulation_3rd` | 无                       | 无                                      |

迁移时只改了两处**呈现**，没有改任何规章文字：

1. 规章末尾的管理组名单原本是一段 JSX（`<div className="overflow-x-auto">` 加一
   堆 Tailwind class）。`className` 和那些 class 在 VitePress 里都不存在，所以换
   成原生 markdown 表格 —— VitePress 自己会把表格渲染成 `<table tabindex="0">`，
   横向滚动和 can-web 的 `rehypeScrollableTables` 是一回事。
2. 名单里有两格把两个邮箱塞进了同一个 `mailto:` 链接（`href` 只指向第一个，第二
   个是纯文本却看着像链接）。拆成了两个各自正确的 `mailto:`。

`zh_CN/regulation.md` 不是迁移来的，是管理组自己修订的文本。它现在是**第四版**，
标题《Cerulean Aviation Network 平台总则》，按章—条—款—项写成法条体：九章五十一
条。

**换版换的是文本，不是地址。** 现行文本永远写在 `zh_CN/regulation.md`，被它取代的
那一版移进 `archive/`：第四版发布时，第三版从这里移到了
`archive/regulation_3rd.md`。`/zh_CN/regulation` 这个地址被验证邮件和 Discord 置顶
引用着，删不掉也通知不到，所以新版本不能另开一个 `zh_CN/regulation/` 目录了事 ——
那样地址会变成 `/zh_CN/regulation/`（多一条斜杠），而 `deploy/nginx.conf` 的
`try_files $uri $uri.html $uri/index.html` 会先命中 `regulation.html`，结果是新文本
躺在一个没人走得到的地址上，所有入口仍然指着旧文本，而且构建和 `bun run lint` 都
不会有任何抱怨（门禁不检查 `index.md` 是否孤立）。

第二版原本也不在本站，只在 can-web 的 `/docs/regulation_2nd`；那一段撤掉时它搬了过
来，现在是 `archive/regulation_2nd.md`。

## 没有迁过来的

- **`can-web/docs/*.md`**（`apis.md`、`database.md`、`oauth.md`、
  `roster-promotion-api.md`）是写给开发者的文档，留在 can-web。
- **分部管制规则和分部培训材料**不在这里，也不在 can-web。规则在 can-controller
  的 `/rules`（`controller.ceruleanavi.net`，要登录）；培训材料在 can-exam 的
  `/training`（`exam.ceruleanavi.net`，公开）。

## 外壳与 can-ui

主题把 VitePress 包在 can-ui 的 `CanFrame` 里（`.vitepress/theme/Layout.vue`）。

- VitePress 自带导航条隐藏，顶栏是 `CanFrame` 的。
- 导航来自 `themeConfig.nav`。
- 站点列表和网络切换来自 can-ui 的 `sites.ts`，本仓库不留副本。
- 不显示 can-ui 的站点页脚（含 ICP 备案）：`style.css` 把 `#main-content ~ footer` 设为 `display: none`。
- ⌘K 是 can-ui 的快速跳转。全文搜索是 VitePress 的搜索按钮，或按 `/`。
- 外观由 can-ui 管，存在 `theme` cookie 里；`<head>` 里内联同一段判断，避免闪烁。
- 语言切换是 `LocaleLink.vue`，直接跳到另一种语言的首页。
- 不放登录按钮和账号菜单：这是静态站，读不到会话。
- 颜色、圆角、阴影、字体在 `style.css` 里全部指向 can-ui 的变量，没有本地取值。
- 页面满宽，边距和顶栏相同；`style.css` 末尾放开 VitePress 的 1440px 等上限。只有文章正文保留 `.content-container` 的行宽。
- 404 是 can-ui 的 `NotFound`，经 `Layout.vue` 的 `not-found` 插槽。

## 安装

can-ui 在 GitHub Packages 上，公开包也要令牌。`.npmrc` 只写 registry，令牌从
`GITHUB_TOKEN` 读。

```bash
GITHUB_TOKEN=$(gh auth token) bun install   # 令牌需要 read:packages
```

- CI：工作流的 `secrets.GITHUB_TOKEN`。
- Docker：BuildKit secret `github_token`，见 `Dockerfile`。

## 命令

```bash
bun install
bun run docs:dev       # 本地预览
bun run docs:build     # 构建到 .vitepress/dist
bun run docs:preview   # 预览构建产物
```

搜索是 VitePress 自带的本地搜索，按语言分别建索引。中文要额外配一个分词器：
minisearch 默认按空白切词，一整段中文会变成一个词，搜什么都搜不到。
`.vitepress/config.mts` 里按字建索引（每个汉字一个词，拉丁字母数字仍按连续片
段），这个函数会被序列化进客户端包、在浏览器里 `new Function` 出来，所以写成了
不带后行断言的形式，旧一点的 Safari 也能解析。

## 页脚：最后更新时间和「在 GitHub 上编辑此页」

每篇文档的页脚有两行：这一页最后改动的日期，和一条指回 GitHub 编辑界面的链接。
规章是有处分效力的文本，「我看到的是不是现行版本」是读者第一个要问的问题，所以日
期比在别处更要紧 —— 也正因如此，**错的日期比没有日期更糟**。

**日期不是写在文件里的，是 VitePress 拿 `git log` 逐个文件问出来的。** 这就把一
个页面元素变成了对构建环境的要求，而且三处都在这个文件之外，缺一样就不成立：

| 在哪                             | 要什么                                              | 缺了会怎样                                                      |
| -------------------------------- | --------------------------------------------------- | --------------------------------------------------------------- |
| `.github/workflows/deploy.yml` | 给组织那份 `deploy-k8s.yml` 传 `fetch-depth: 0` | checkout 默认只给一个提交，**每一页都显示本次部署的时间** |
| `Dockerfile`                   | 构建阶段 `apt-get install git`                    | `oven/bun` 里没有 git，`git log` 一律失败                   |
| `.dockerignore`                | **不要**排除 `.git`                         | 容器里没有仓库可问，同上                                        |

`fetch-depth` 是 `JianyueLab-Org/actions` 那份复用工作流上的一个输入，默认仍是
`1`：整个网络里只有文档站需要完整历史，别的仓库不必为它多付一次全量 fetch。

三处任何一处退回去，`config.mts` 里的 `hasFullGitHistory()` 会**把 lastUpdated 整
个关掉**，并在构建日志里写一行原因。宁可整站不显示日期，也不显示错的 —— 所以开关
没有写死成 `true`，而是让构建自己去看历史在不在。页脚那行会整条消失，不会留下半
句话。

编辑链接指向 `main` 分支上的**源文件**（`:path` 取的是 `page.filePath`），所以两
种语言都指着 `zh_CN/` 下的中文原文时，点过去落在真正被读的那一篇上。归档页用
frontmatter 里的 `editLink: false` 单独关掉了：它是被现行规章取代的旧版本，是份记
录，不该被「订正」。

两行的文案都在 `ui.json` 的 `theme.lastUpdatedText` / `theme.editLinkText` 里。注
意 **VitePress 2 删掉了 `themeConfig.lastUpdatedText`**，文案改从
`themeConfig.lastUpdated.text` 走；旧键留着不报错也不生效，只会一直显示内置的英文
`Last updated`。中文那句是「最后更新」而不是「最后更新于」，因为主题在文案后面硬
编码了一个冒号。

## 语言

只有两种：`zh_CN`（简体中文）和 `en_US`（English）。
`/zh_TW/*` 在 `deploy/nginx.conf` 里 301 到 `/zh_CN/*`。
`/health` 由 `deploy/nginx.conf` 直接返回 200 `{"status":"ok","checks":{"nginx":"ok"}}`，给外部可用性监控用。

**壳翻译了，正文基本没有。** 规章是有处分效力的文本，非官方译本不该由这里直接发布，
所以英文侧只有首页、《平台总则》的正式译本 `en_US/regulation.md` 和隐私说明
`en_US/privacy.md`，其余导航和侧栏
指向 `zh_CN/` 下的中文页面，`/en_US/` 首页上写明了这一点。`themeConfig.i18nRouting`
因此设成 `false` —— 打开后切换语言会把 `/zh_CN/atc` 换成 `/en_US/atc`，那个文件不
存在，会 404；关掉之后切换语言落在该语言的首页。

一篇译文落地时，在 `config.mts` 的 `docsFor()` 里把它的英文地址指到
`/en_US/<slug>`，并更新英文首页上的语言说明。全部译完后再打开 `i18nRouting`。

### 按浏览器语言自动选择

`/` 不属于任何一种语言，是一张分流页；`config.mts` 里的 `AUTO_LOCALE_SCRIPT` 放
在 `<head>` 同步执行，在首屏之前决定去 `/zh_CN/` 还是 `/en_US/`。静态站没有服务
端，所以这件事只能在客户端做。几条克制的规则：

- **只在 `/` 和两个语言首页上判断。** 文档页一律不跳 —— 大部分正文只有中文，把点进
  `/zh_CN/regulation` 的人送去 `/en_US/` 是让他丢掉正要读的东西。
- **自动检测只发生在 `/`。** 直接打开 `/zh_CN/` 或 `/en_US/` 是明确的意思，不
  改，所以在英文首页上切回简体中文不会被脚本弹回去。
- **`?lang=zh` / `?lang=en` 是显式覆盖**，会记进 `localStorage`，之后一直按它
  来；自动检测的结果**不记**，免得猜出来的偏好变成甩不掉的。分流页上那两条链接
  就带着这个参数。
- `navigator.languages` 里有任何 `zh*` 就去中文；一个语言都没报（少见）落回中
  文，因为这个网络的默认语言是中文。
- 脚本没跑起来时，分流页上那两条链接就是退路。
