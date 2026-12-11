import type { ApiCategory, ApiCustomer, ApiListResponse, ApiUser, Dictionaries } from '~/types'

interface RawDictionaries {
  users: ApiUser[]
  customers: ApiCustomer[]
  categories: ApiCategory[]
}

function itemsOrEmpty<T>(result: PromiseSettledResult<ApiListResponse<T>>): T[] {
  return result.status === 'fulfilled' ? result.value.items : []
}

/**
 * Справочники: /api/users, /api/customers, /api/categories.
 * Один ключ → данные общие для списка и страницы заявки.
 * Сбой справочника не ломает страницу: имена заменяются значениями по умолчанию.
 */
export function useDictionaries() {
  const { data, status, refresh } = useAsyncData<RawDictionaries>(
    'dictionaries',
    async () => {
      const [users, customers, categories] = await Promise.allSettled([
        $fetch<ApiListResponse<ApiUser>>('/api/users'),
        $fetch<ApiListResponse<ApiCustomer>>('/api/customers'),
        $fetch<ApiListResponse<ApiCategory>>('/api/categories')
      ])
      return {
        users: itemsOrEmpty(users),
        customers: itemsOrEmpty(customers),
        categories: itemsOrEmpty(categories)
      }
    },
    { default: () => ({ users: [], customers: [], categories: [] }) }
  )

  const dictionaries = computed<Dictionaries>(() => buildDictionaries(data.value))

  return { dictionaries, status, refresh }
}
