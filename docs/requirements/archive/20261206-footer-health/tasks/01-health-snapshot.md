# 01 健康快照能解析、能给出页脚文案

状态: done

## 备注

- 测试：`合法 ok 快照给出系统正常`、`down 快照给出系统不可用`、`缺字段或非法 status 当作 down，仍保留传入的 trace_id` 全绿
- 检查：`cd baiduWiki/web && npm test` 退出码 0
- 扫描：提交后按 azyasaxi-code-review 扫本次 diff

## 做什么

把健康接口的 JSON 收成一份快照：`status`、`service`、`trace_id`。`ok` 对应「系统正常」，其它都是「系统不可用」。

## 改哪些文件

- `baiduWiki/web/src/api/healthStatus.ts`
- `baiduWiki/web/src/api/healthStatus.test.ts`
- `baiduWiki/web/package.json`（加 `test` 脚本）

## 测试接缝

公开函数 `snapshotFromPayload`、`labelForHealth`。

- 合法 `{status:"ok", service:"baiduWiki-web"}` + 给定 trace → status=ok，文案「系统正常」
- `status:"down"` → 文案「系统不可用」
- 缺字段或非法 status → 当作 down，trace_id 仍用传入值

## 什么算做完

```bash
cd baiduWiki/web && npm test
```

上述三条都绿。

## 依赖

无
