import type { LocationQuery } from 'vue-router'
import {
  REQUEST_PRIORITIES,
  REQUEST_SORTS,
  REQUEST_STATUSES,
  type ApiRequestsQuery
} from '~~/shared/types/api'
import type { RequestFilters } from '~/types'

export const PAGE_SIZE = 10

export const DEFAULT_FILTERS: RequestFilters = {
  q: '',
  status: '',
  priority: '',
  sort: 'newest',
  page: 1
}

/** Ключи URL, которыми управляет список. Остальные query-параметры не трогаем. */
export const FILTER_QUERY_KEYS = ['q', 'status', 'priority', 'sort', 'page'] as const

function first(value: LocationQuery[string] | undefined): string | undefined {
  const v = Array.isArray(value) ? value[0] : value
  return typeof v === 'string' ? v : undefined
}

function oneOf<T extends string>(value: string | undefined, allowed: readonly T[]): T | undefined {
  return value !== undefined && (allowed as readonly string[]).includes(value) ? (value as T) : undefined
}

/** Восстанавливает состояние из URL. Невалидные значения заменяются значениями по умолчанию. */
export function parseFilters(query: LocationQuery): RequestFilters {
  const page = Number(first(query.page))
  return {
    q: (first(query.q) ?? '').trim(),
    status: oneOf(first(query.status), REQUEST_STATUSES) ?? '',
    priority: oneOf(first(query.priority), REQUEST_PRIORITIES) ?? '',
    sort: oneOf(first(query.sort), REQUEST_SORTS) ?? DEFAULT_FILTERS.sort,
    page: Number.isInteger(page) && page >= 1 ? page : 1
  }
}

/** Значения по умолчанию в URL не пишем, чтобы ссылки оставались короткими. */
export function filtersToRouteQuery(filters: RequestFilters): Record<string, string> {
  const query: Record<string, string> = {}
  if (filters.q) query.q = filters.q
  if (filters.status) query.status = filters.status
  if (filters.priority) query.priority = filters.priority
  if (filters.sort !== DEFAULT_FILTERS.sort) query.sort = filters.sort
  if (filters.page > 1) query.page = String(filters.page)
  return query
}

export function filtersToApiQuery(filters: RequestFilters): ApiRequestsQuery {
  const query: ApiRequestsQuery = { sort: filters.sort, page: filters.page, pageSize: PAGE_SIZE }
  if (filters.q) query.q = filters.q
  if (filters.status) query.status = filters.status
  if (filters.priority) query.priority = filters.priority
  return query
}

export function hasActiveFilters(filters: RequestFilters): boolean {
  return Boolean(filters.q || filters.status || filters.priority)
}
