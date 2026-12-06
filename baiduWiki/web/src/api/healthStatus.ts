/**
 * 健康快照：把接口 JSON 收成页脚能用的状态和文案。
 * 不负责发请求、不负责渲染。
 */

export type HealthLevel = 'ok' | 'down'

export interface HealthSnapshot {
  status: HealthLevel
  service: string
  trace_id: string
}

const FALLBACK_SERVICE = 'baiduWiki-web'

export function newTraceId(): string {
  return crypto.randomUUID()
}

export function labelForHealth(status: HealthLevel): string {
  return status === 'ok' ? '系统正常' : '系统不可用'
}

export function snapshotFromPayload(raw: unknown, traceId: string): HealthSnapshot {
  const body = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const status = body.status === 'ok' ? 'ok' : 'down'
  const service = typeof body.service === 'string' && body.service ? body.service : FALLBACK_SERVICE
  return { status, service, trace_id: traceId }
}
