/**
 * can-docs 的门禁，即 `bun run lint`。CI 在两处跑它：check.yml（PR 上，以及部署
 * 之前由 deploy.yml 调用），和组织的 deploy-k8s.yml（docker build 之前）。下面每
 * 一条坏了都是**静默**的，`docs:build` 照样通过：
 *
 * 1. 两份 ui.json 的键漂了 —— 缺的那个键会在页面上渲染成 undefined。
 * 2. 导航或侧栏指向一个不存在的页面。VitePress 的死链检查只看 markdown 里的链
 *    接，`config.mts` 里的 `link` 一个都不查，所以删掉一篇文档之后侧栏照样构建
 *    通过，点进去才是 404。
 * 3. 新加了一篇文档却没挂进侧栏 —— 页面在，但没有入口。
 * 4. 根目录的语言分流页 index.md 不见了。
 * 5. 多出 zh_CN、en_US 以外的语言（配置里或目录里）。
 * 6. 顶栏缺入口，或者里面混进了下拉、站外链接 —— 全网切换归 can-ui。
 * 7. 标题后缀不是「<页面> · <站名>」，站名取 can-ui 的 siteLabel。
 * 8. 外壳的纯函数（.vitepress/theme/frame.ts）算错：locale 换算、另一种语言的
 *    首页、顶栏图标、按 activeMatch 换算交给 CanFrame 的当前地址。
 */
import { existsSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

import { siteLabel } from "@jianyuelab-org/can-ui/sites";

import config from "../.vitepress/config.mts";
import { canLocale, framePath, navItems, otherLocale } from "../.vitepress/theme/frame";
import zhCN from "../zh_CN/ui.json";
import enUS from "../en_US/ui.json";

const problems: string[] = [];

// ---------------------------------------------------------------- 词典键一致
function keyPaths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([k, v]) => keyPaths(v, prefix + k + "."));
}
const zhKeys = new Set(keyPaths(zhCN));
const enKeys = new Set(keyPaths(enUS));
for (const k of zhKeys) if (!enKeys.has(k)) problems.push(`en_US/ui.json 缺键：${k}`);
for (const k of enKeys) if (!zhKeys.has(k)) problems.push(`zh_CN/ui.json 缺键：${k}`);

// ------------------------------------------------------- 导航里的链接都能落地
function links(node: unknown): string[] {
  if (Array.isArray(node)) return node.flatMap(links);
  if (typeof node === "object" && node !== null) {
    const o = node as Record<string, unknown>;
    const own = typeof o.link === "string" ? [o.link] : [];
    return [...own, ...links(o.items ?? [])];
  }
  return [];
}

/** /zh_CN/regulation → zh_CN/regulation.md；/zh_CN/ → zh_CN/index.md */
function pageFor(link: string): string {
  const path = link.split("#")[0].split("?")[0].replace(/^\/+/, "");
  return path === "" || path.endsWith("/") ? `${path}index.md` : `${path}.md`;
}

const referenced = new Set<string>();
for (const [locale, entry] of Object.entries(config.locales ?? {})) {
  const theme = (entry as { themeConfig?: Record<string, unknown> }).themeConfig ?? {};
  for (const link of [...links(theme.nav), ...links(theme.sidebar)]) {
    if (!link.startsWith("/")) continue; // 站外链接不归这里管
    const page = pageFor(link);
    referenced.add(page);
    if (!existsSync(page)) problems.push(`${locale} 的导航指向不存在的页面：${link} → ${page}`);
  }
}

// --------------------------------------------------------- 没有页面是孤立的
function markdownUnder(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return markdownUnder(p);
    return e.name.endsWith(".md") ? [relative(".", p)] : [];
  });
}
for (const locale of Object.keys(config.locales ?? {})) {
  for (const page of markdownUnder(locale)) {
    // 各语言首页由 locales[].link 指着，不必出现在侧栏里。
    if (page.endsWith("index.md")) continue;
    if (!referenced.has(page)) problems.push(`${page} 没挂在任何导航上，读者找不到它`);
  }
}

// ------------------------------------------------------------------ 分流页在
if (!existsSync("index.md")) problems.push("根目录缺 index.md（语言分流页）");

// ------------------------------------------------------------ 只有两种语言
const LOCALES = ["zh_CN", "en_US"];
const configured = Object.keys(config.locales ?? {}).sort();
if (configured.join() !== [...LOCALES].sort().join())
  problems.push(`locales 应该只有 ${LOCALES.join("、")}，现在是 ${configured.join("、")}`);
for (const dir of readdirSync(".", { withFileTypes: true })) {
  if (dir.isDirectory() && /^[a-z]{2}_[A-Z]{2}$/.test(dir.name) && !LOCALES.includes(dir.name))
    problems.push(`多出一个语言目录：${dir.name}/`);
}

// ------------------------------------------------------------ 顶栏入口
for (const [locale, entry] of Object.entries(config.locales ?? {})) {
  const nav = ((entry as { themeConfig?: { nav?: { link?: string; items?: unknown }[] } }).themeConfig?.nav) ?? [];
  if (nav.length !== 5 || !nav.some((item) => item.link === "/zh_CN/developers"))
    problems.push(`${locale} 的顶栏应该有五项，且包含开发者入口`);
  for (const item of nav) {
    if (item.items) problems.push(`${locale} 的顶栏里不该有下拉：全网切换在 can-ui 的 NetworkMenu 里`);
    if (item.link && !item.link.startsWith("/")) problems.push(`${locale} 的顶栏里有站外链接：${item.link}`);
  }
}

// ------------------------------------------------------------ 标题后缀
// <页面> · <站名>，站名取 can-ui 的 siteLabel(locale, "docs").name。
const SITE_LOCALE: Record<string, string> = { zh_CN: "zh-cn", en_US: "en-us" };
for (const [locale, entry] of Object.entries(config.locales ?? {})) {
  const e = entry as { title?: string; titleTemplate?: string };
  const name = siteLabel(SITE_LOCALE[locale], "docs").name;
  if (e.title !== name) problems.push(`${locale} 的 title 应该是「${name}」，现在是「${e.title}」`);
  if (e.titleTemplate !== `:title · ${name}`) problems.push(`${locale} 的 titleTemplate 应该是「:title · ${name}」`);
}

// ------------------------------------------------------------ 外壳的纯函数
if (canLocale("zh-CN") !== "zh-cn" || canLocale("en-US") !== "en-us")
  problems.push("canLocale 没把 VitePress 的 lang 换成 can-ui 的 locale");
if (otherLocale("zh-CN").href !== "/en_US/" || otherLocale("en-US").href !== "/zh_CN/")
  problems.push("otherLocale 指错了语言首页");
const sample = navItems([
  { text: "a", link: "/zh_CN/" }, { text: "b", link: "/zh_CN/regulation" },
  { text: "c", link: "/zh_CN/atc" }, { text: "d", link: "/zh_CN/history" },
]);
if (sample.map((i) => i.icon).join() !== "home,scale,signal,bookOpen" || sample[1].href !== "/zh_CN/regulation")
  problems.push("navItems 的图标或地址不对");
const activeNav = [
  { link: "/zh_CN/", activeMatch: undefined },
  { link: "/zh_CN/regulation", activeMatch: "/regulation" },
];
if (
  framePath(activeNav, "/zh_CN/archive/regulation_2nd") !== "/zh_CN/regulation" ||
  framePath(activeNav, "/zh_CN/atc") !== "/zh_CN/atc" ||
  framePath(activeNav, "/zh_CN/") !== "/zh_CN/"
)
  problems.push("framePath 没按 activeMatch 把归档页算到「规章」上");

const unique = [...new Set(problems)]; // 同一个链接会在 nav 和 sidebar 各出现一次
if (unique.length) {
  console.error("门禁没过：");
  for (const p of unique) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log(
  `✓ 两份词典键一致（${zhKeys.size} 个）；导航里 ${referenced.size} 个页面全部存在；` +
    `没有孤立页面；只有两种语言；顶栏入口齐全；标题后缀成立；外壳函数成立`,
);
