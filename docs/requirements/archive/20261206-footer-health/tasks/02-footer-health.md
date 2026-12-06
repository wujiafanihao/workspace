# 02 页脚读取健康并展示

状态: done

## 备注

- 测试：`npm test` 3 条绿；`npm run build` 退出码 0
- 页脚绑定 `data-testid="footer-health"`，失败路径打带 `trace_id` 的 warn 日志
- 扫描：提交后按 azyasaxi-code-review 扫本次 diff

## 做什么

页脚挂载时拉一次健康。mock 读本地 JSON；api 模式请求 `GET /api/health` 并带 `x-trace-id`。成功显示「系统正常」，失败或 down 显示「系统不可用」。

## 改哪些文件

- `baiduWiki/web/src/api/health.ts`
- `baiduWiki/web/src/mock/health.json`
- `baiduWiki/web/src/components/AppFooter.vue`

## 测试接缝

`getHealth()` 在 mock 模式返回 `status=ok` 的快照（不打网）。页脚文案绑定 `labelForHealth(snapshot.status)`。请求失败时函数抛错，页脚改显示「系统不可用」。

本张单不新开浏览器 E2E；行为由 mock 返回值 + 第 01 张单的文案函数覆盖。构建 `npm run build` 要通过。

## 什么算做完

```bash
cd baiduWiki/web && npm test && npm run build
```

页脚模板里能看到健康文案绑定，不再是写死的两行说明独占。

## 依赖

01
