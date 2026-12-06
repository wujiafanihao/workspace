# 页脚健康状态

结论：页脚展示百科 Wiki 是否可用。新增只读 `GET /api/health`。不改首页、不改搜索。

## 改动范围

- `baiduWiki/web/src/api/`：健康快照解析、客户端
- `baiduWiki/web/src/mock/`：mock 健康数据
- `baiduWiki/web/src/components/AppFooter.vue`：展示文案
- `baiduWiki/web/package.json`：测试脚本

## 对外行为

- `GET /api/health` 成功：`200`，body 为 `{ status, service, trace_id }`。`status` 只允许 `ok` / `down`。
- 失败：HTTP 非 2xx 或 body 不合法时，页脚显示「系统不可用」，不弹窗、不重试。
- mock 模式不打网，固定返回 `ok`。
- 每次探测生成 `trace_id`，请求头 `x-trace-id`，成功响应带回同一值。
- 首页、搜索接口与现有文案不变。

## 实现思路

1. 纯函数把 payload 收成健康快照，并给出页脚文案。
2. `getHealth()`：mock 读本地 JSON；api 模式 `fetch` `/api/health`。
3. 页脚挂载时拉一次健康，渲染「系统正常」或「系统不可用」。

```text
AppFooter
 └─ getHealth()
     ├─ mock: mock/health.json
     └─ api: GET {API_BASE}/api/health  + header x-trace-id
```

## 怎么验

- `cd baiduWiki/web && node --experimental-strip-types --test src/api/healthStatus.test.ts`
- `cd baiduWiki/web && npm run build`
- 场景：合法 `ok` → 文案「系统正常」；非法/`down`/抛错 → 「系统不可用」

## 依赖与前提

无。本仓没有健康后端；api 模式只约定契约，联调对象不在本次范围。

## 按哪条规则定了什么

- `architecture.md`：健康数据归 API 客户端；页脚只展示，不拼 URL。
- `rest-api.md`：资源 `GET /api/health`，成功 200；失败用状态码，不套 `success: false`。
- `observability.md`：每次探测一条 `trace_id`，可搜。
- `coding.md`：解析与展示拆开，页脚不直接 `fetch`。
- `lint.md`：本包没有 lint 脚本，验 `node:test` + `npm run build`。
