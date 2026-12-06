# 决定

| 决定 | 选项 | 选了 | 理由 |
|---|---|---|---|
| 这次做什么 | 页脚健康 / 改搜索 / 改首页模块 | 页脚健康 | 一条竖切路径就能走完 1–9，不碰现有首页契约 |
| 对外行为 | 新增只读健康 / 改老接口 | 只新增 `GET /api/health` | 按 `rest-api.md` 兼容：老字段不删不改 |
| 怎么说话 | REST / RPC | REST | 现有首页、搜索已是 HTTP 资源（`home.ts:65`、`search.ts:47`） |
| 数据存哪 | 不落库 / 新建表 | 不落库 | 健康是进程快照，没有要持久化的状态 |
| 出错怎么办 | 页脚降级文案 / 重试两次 / 弹错 | 显示「系统不可用」，不重试 | 健康探测失败对浏览无阻塞；重试会拖慢首屏 |
| 怎么查 | `trace_id` 请求头 / 只打 console 字符串 | 每次探测生成 `trace_id`，放请求头和快照字段 | 按 `observability.md`：任意值能搜到这一次 |
| 怎么验 | node 单测+build / 只手点 | node 单测 + `npm run build` | 仓库没有 lint 脚本（`package.json` 只有 dev/build/preview） |
| 前后端落位 | 页脚直接 fetch / 经 API 客户端 | 经 `getHealth()` | 按 `architecture.md` §2：组件不拼后端路径 |
