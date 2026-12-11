import type { RequestPriority, RequestSort, RequestStatus } from '~/types'

export const statusLabels: Record<RequestStatus, string> = {
  new: 'Новая',
  assigned: 'Назначена',
  in_progress: 'В работе',
  resolved: 'Решена',
  closed: 'Закрыта'
}

export const priorityLabels: Record<RequestPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
  critical: 'Критический'
}

export const sortLabels: Record<RequestSort, string> = {
  newest: 'Сначала новые',
  oldest: 'Сначала старые',
  priority_desc: 'Сначала высокий приоритет',
  priority_asc: 'Сначала низкий приоритет'
}

export const NO_ASSIGNEE_LABEL = 'Не назначен'
export const NO_VALUE_LABEL = '—'
