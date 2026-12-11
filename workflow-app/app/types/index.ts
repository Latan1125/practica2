import type {
  ApiCategory,
  ApiCustomer,
  ApiUser,
  RequestPriority,
  RequestSort,
  RequestStatus
} from '~~/shared/types/api'

export type {
  ApiCategory,
  ApiCustomer,
  ApiListResponse,
  ApiPaginatedResponse,
  ApiRequest,
  ApiRequestsQuery,
  ApiUser,
  RequestPriority,
  RequestSort,
  RequestStatus
} from '~~/shared/types/api'

/** Состояние фильтров списка, которое целиком хранится в URL. */
export interface RequestFilters {
  q: string
  status: RequestStatus | ''
  priority: RequestPriority | ''
  sort: RequestSort
  page: number
}

/** Справочники, превращённые в Map для быстрого поиска по id. */
export interface Dictionaries {
  users: Map<number, ApiUser>
  customers: Map<number, ApiCustomer>
  categories: Map<number, ApiCategory>
}

/** Модель заявки для интерфейса: все необязательные поля уже имеют безопасные значения. */
export interface RequestViewModel {
  id: number
  number: string
  title: string
  description: string | null
  status: RequestStatus
  priority: RequestPriority
  customerName: string
  assigneeName: string
  categoryName: string | null
  createdAt: string
  updatedAt: string | null
}

export type ListViewState = 'loading' | 'error' | 'empty' | 'ready'

export interface ErrorInfo {
  status: number | null
  title: string
  message: string
  retryable: boolean
}
