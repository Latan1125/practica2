import type {
  ApiCategory,
  ApiCustomer,
  ApiRequest,
  ApiUser,
  Dictionaries,
  RequestViewModel
} from '~/types'
import { NO_ASSIGNEE_LABEL, NO_VALUE_LABEL } from './labels'

/**
 * Единственное место, где данные API превращаются в модель интерфейса.
 * Компоненты не знают о форме ответа сервера и не подставляют fallback-значения сами.
 */
export function buildDictionaries(raw: {
  users: ApiUser[]
  customers: ApiCustomer[]
  categories: ApiCategory[]
}): Dictionaries {
  return {
    users: new Map(raw.users.map((u) => [u.id, u])),
    customers: new Map(raw.customers.map((c) => [c.id, c])),
    categories: new Map(raw.categories.map((c) => [c.id, c]))
  }
}

export function emptyDictionaries(): Dictionaries {
  return { users: new Map(), customers: new Map(), categories: new Map() }
}

function cleanText(value: string | null | undefined): string | null {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

export function mapRequest(api: ApiRequest, dictionaries: Dictionaries): RequestViewModel {
  const assignee = api.assigneeId != null ? dictionaries.users.get(api.assigneeId) : undefined
  const category = api.categoryId != null ? dictionaries.categories.get(api.categoryId) : undefined
  const customer = dictionaries.customers.get(api.customerId)

  return {
    id: api.id,
    number: `#${api.id}`,
    title: cleanText(api.title) ?? 'Без названия',
    description: cleanText(api.description),
    status: api.status,
    priority: api.priority,
    customerName: customer?.name ?? NO_VALUE_LABEL,
    assigneeName: assignee?.name ?? NO_ASSIGNEE_LABEL,
    categoryName: category?.name ?? null,
    createdAt: api.createdAt,
    updatedAt: api.updatedAt ?? null
  }
}

export function mapRequests(items: ApiRequest[], dictionaries: Dictionaries): RequestViewModel[] {
  return items.map((item) => mapRequest(item, dictionaries))
}
