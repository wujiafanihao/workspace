# 发布检查

结论：可以提 PR 合入 `main`。没有生产环境和部署脚本，不执行上线。

## 依赖就绪表

| 依赖 | 现在什么状态 | 怎么确认 | 谁负责 |
|---|---|---|---|
| 数据库结构 / 迁移 | 无。健康快照不落库 | `plan.md`「数据存哪」 | — |
| 配置项与开关取值 | 沿用 `VITE_DATA_MODE`，默认 mock | `baiduWiki/web/src/api/mode.ts` | 本次不改 |
| 下游服务版本 | 无健康后端。api 模式只约定 `GET /api/health` | 仓库内无对应服务目录 | 本次不联调 |
| 对外接口兼容 | 只新增，未改 `/api/home`、`/api/search` | `git diff origin/main...HEAD -- baiduWiki/web/src/api/home.ts src/api/search.ts` 为空 | 本次 |
| 观测 | 每次探测有 `trace_id`；无线上日志台 | `health.ts` 的 `logProbe` | 本地 console |

## 发布动作预览（未执行）

不部署。只推 `feat/20261206-footer-health` 并开 PR，target `main`。回退：关闭 PR 或 `git revert` 合入后的 merge commit。

## 发布后观测

没有生产指标和日志。看了：本地 `npm test` 3 条绿、`npm run build` 通过。时间范围：本会话。结论：没有线上窗口可看，不能用「一切正常」代替。

## 止损

1. 关掉功能：本次无开关，回退 PR。
2. 回退命令：合入后 `git revert <merge-sha>`。
3. 保留现场：本地失败看 console 里的 `trace_id`。
