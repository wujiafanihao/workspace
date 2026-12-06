/**
 * 健康探测：mock 读本地 JSON，api 模式 GET /api/health。
 * 只返回快照，不渲染页脚。
 */
import { getApiBase, isMockMode } from './mode'
import healthMock from '../mock/health.json'
import {
  newTraceId,
  snapshotFromPayload,
  type HealthSnapshot,
} from './healthStatus'

function logProbe(level: 'info' | 'warn', message: string, snap: HealthSnapshot) {
  console.info(
    JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      service: snap.service,
      message,
      trace_id: snap.trace_id,
      status: snap.status,
    }),
  )
}

export async function getHealth(): Promise<HealthSnapshot> {
  const traceId = newTraceId()
  try {
    if (isMockMode()) {
      const snap = snapshotFromPayload(healthMock, traceId)
      logProbe('info', 'health probe ok', snap)
      return snap
    }
    const base = getApiBase()
    const res = await fetch(`${base}/api/health`, {
      headers: { 'x-trace-id': traceId },
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) {
      throw new Error(`健康请求失败：${res.status}`)
    }
    const snap = snapshotFromPayload(await res.json(), traceId)
    logProbe('info', 'health probe ok', snap)
    return snap
  } catch (err) {
    logProbe('warn', 'health probe failed', snapshotFromPayload({ status: 'down' }, traceId))
    throw err
  }
}
