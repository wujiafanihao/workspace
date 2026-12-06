/**
 * 健康快照解析：只测公开函数，不测页脚组件。
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { labelForHealth, snapshotFromPayload } from './healthStatus.ts'

test('合法 ok 快照给出系统正常', () => {
  const snap = snapshotFromPayload(
    { status: 'ok', service: 'baiduWiki-web' },
    'trace-ok',
  )
  assert.equal(snap.status, 'ok')
  assert.equal(snap.service, 'baiduWiki-web')
  assert.equal(snap.trace_id, 'trace-ok')
  assert.equal(labelForHealth(snap.status), '系统正常')
})

test('down 快照给出系统不可用', () => {
  const snap = snapshotFromPayload(
    { status: 'down', service: 'baiduWiki-web' },
    'trace-down',
  )
  assert.equal(snap.status, 'down')
  assert.equal(labelForHealth(snap.status), '系统不可用')
})

test('缺字段或非法 status 当作 down，仍保留传入的 trace_id', () => {
  const snap = snapshotFromPayload({ status: 'weird' }, 'trace-bad')
  assert.equal(snap.status, 'down')
  assert.equal(snap.trace_id, 'trace-bad')
  assert.equal(labelForHealth(snap.status), '系统不可用')
})
