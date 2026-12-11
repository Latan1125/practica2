import type { H3Event } from 'h3'

/** Небольшая задержка, чтобы skeleton был виден при локальной разработке. */
export function delay(ms = 350): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Имитация временных ошибок сервера: `?simulate=429` или `?simulate=500`.
 * Нужна только для проверки состояния ошибки и кнопки «Повторить».
 */
export function maybeSimulateFailure(event: H3Event, simulate: unknown): void {
  if (simulate === '429') {
    setHeader(event, 'Retry-After', 5)
    throw createError({
      statusCode: 429,
      statusMessage: 'Too Many Requests',
      data: { code: 'RATE_LIMITED', retryAfter: 5 }
    })
  }
  if (simulate === '500') {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      data: { code: 'INTERNAL_ERROR' }
    })
  }
}

export function toPositiveInt(value: unknown, fallback: number, max = Number.MAX_SAFE_INTEGER): number {
  const n = Number(Array.isArray(value) ? value[0] : value)
  if (!Number.isFinite(n) || n < 1) return fallback
  return Math.min(Math.floor(n), max)
}

export function toStringParam(value: unknown): string | undefined {
  const v = Array.isArray(value) ? value[0] : value
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined
}

export function oneOf<T extends string>(value: unknown, allowed: readonly T[]): T | undefined {
  const v = toStringParam(value)
  return v !== undefined && (allowed as readonly string[]).includes(v) ? (v as T) : undefined
}
