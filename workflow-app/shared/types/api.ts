/**
 * Модели ответов API (контракт между server/ и app/).
 * Необязательные поля помечены `?` и/или `| null` — приложение обязано
 * корректно отображать записи, в которых их нет.
 */

export const REQUEST_STATUSES = ['new', 'assigned', 'in_progress', 'resolved', 'closed'] as const
export type RequestStatus = (typeof REQUEST_STATUSES)[number]

export const REQUEST_PRIORITIES = ['low', 'medium', 'high', 'critical'] as const
export type RequestPriority = (typeof REQUEST_PRIORITIES)[number]

export const REQUEST_SORTS = ['newest', 'oldest', 'priority_desc', 'priority_asc'] as const
export type RequestSort = (typeof REQUEST_SORTS)[number]

export interface ApiRequest {
  id: number
  title: string
  /** Может отсутствовать в отдельных записях. */
  description?: string | null
  status: RequestStatus
  priority: RequestPriority
  customerId: number
  /** Заявка может быть ещё не назначена. */
  assigneeId?: number | null
  categoryId?: number | null
  createdAt: string
  updatedAt?: string | null
}

export interface ApiUser {
  id: number
  name: string
  email?: string | null
  role?: string | null
}

export interface ApiCustomer {
  id: number
  name: string
  email?: string | null
}

export interface ApiCategory {
  id: number
  name: string
}

export interface ApiListResponse<T> {
  items: T[]
}

export interface ApiPaginatedResponse<T> extends ApiListResponse<T> {
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ApiRequestsQuery {
  q?: string
  status?: RequestStatus
  priority?: RequestPriority
  sort?: RequestSort
  page?: number
  pageSize?: number
  /** Только для проверки состояний ошибки: имитация ответа сервера. */
  simulate?: '429' | '500'
}
