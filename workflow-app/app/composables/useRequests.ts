import type { LocationQueryRaw } from 'vue-router'
import type {
  ApiPaginatedResponse,
  ApiRequest,
  ApiRequestsQuery,
  ErrorInfo,
  ListViewState,
  RequestFilters,
  RequestPriority,
  RequestSort,
  RequestStatus,
  RequestViewModel
} from '~/types'

/** Параметр для проверки состояний ошибки: `?simulate=429` или `?simulate=500`. */
function readSimulate(value: unknown): ApiRequestsQuery['simulate'] {
  return value === '429' || value === '500' ? value : undefined
}

/**
 * Список заявок.
 * Источник правды для поиска, фильтров, сортировки и страницы — URL.
 * Прямая ссылка и кнопки «назад/вперёд» восстанавливают то же состояние.
 */
export function useRequestsList() {
  const route = useRoute()
  const router = useRouter()
  const { dictionaries } = useDictionaries()

  const filters = computed<RequestFilters>(() => parseFilters(route.query))

  function updateFilters(patch: Partial<RequestFilters>, options: { replace?: boolean } = {}) {
    const next = { ...filters.value, ...patch }
    const query: LocationQueryRaw = { ...route.query }
    for (const key of FILTER_QUERY_KEYS) delete query[key]
    Object.assign(query, filtersToRouteQuery(next))
    return options.replace ? router.replace({ query }) : router.push({ query })
  }

  // Поиск: поле ввода → debounce → URL → запрос.
  const searchInput = ref(filters.value.q)
  const debouncedSearch = useDebounce(searchInput, 400)

  watch(debouncedSearch, (value) => {
    const q = value.trim()
    if (q !== filters.value.q) updateFilters({ q, page: 1 }, { replace: true })
  })

  // Если q изменился снаружи (назад/вперёд, сброс), обновляем поле ввода.
  watch(
    () => filters.value.q,
    (q) => {
      if (q !== debouncedSearch.value.trim()) searchInput.value = q
    }
  )

  const apiQuery = computed<ApiRequestsQuery>(() => {
    const query = filtersToApiQuery(filters.value)
    const simulate = readSimulate(route.query.simulate)
    if (simulate) query.simulate = simulate
    return query
  })

  const { data, error, status, refresh } = useFetch<ApiPaginatedResponse<ApiRequest>>('/api/requests', {
    key: 'requests-list',
    query: apiQuery,
    dedupe: 'cancel'
  })

  const items = computed<RequestViewModel[]>(() =>
    data.value ? mapRequests(data.value.items, dictionaries.value) : []
  )

  const viewState = computed<ListViewState>(() => {
    if (status.value === 'pending') return 'loading'
    if (error.value) return 'error'
    if (!data.value) return 'loading'
    return items.value.length === 0 ? 'empty' : 'ready'
  })

  const errorInfo = computed<ErrorInfo | null>(() => (error.value ? describeError(error.value) : null))

  // Если страница из ссылки вышла за пределы, сервер вернул последнюю — выравниваем URL.
  watch(
    data,
    (value) => {
      if (import.meta.client && value && value.page !== filters.value.page) {
        updateFilters({ page: value.page }, { replace: true })
      }
    },
    { immediate: true }
  )

  function setStatus(status: RequestStatus | '') {
    return updateFilters({ status, page: 1 })
  }
  function setPriority(priority: RequestPriority | '') {
    return updateFilters({ priority, page: 1 })
  }
  function setSort(sort: RequestSort) {
    return updateFilters({ sort, page: 1 })
  }
  function setPage(page: number) {
    return updateFilters({ page })
  }
  function resetFilters() {
    searchInput.value = ''
    return updateFilters({ ...DEFAULT_FILTERS })
  }
  function retry() {
    return refresh()
  }

  return {
    filters,
    searchInput,
    items,
    pagination: computed(() => ({
      page: data.value?.page ?? filters.value.page,
      totalPages: data.value?.totalPages ?? 1,
      total: data.value?.total ?? 0
    })),
    viewState,
    errorInfo,
    isFiltered: computed(() => hasActiveFilters(filters.value)),
    setStatus,
    setPriority,
    setSort,
    setPage,
    resetFilters,
    retry
  }
}

/** Одна заявка для страницы /requests/:id. */
export function useRequestDetails(rawId: MaybeRefOrGetter<string>) {
  const route = useRoute()
  const { dictionaries } = useDictionaries()
  const id = computed(() => toValue(rawId))

  const { data, error, status, refresh } = useAsyncData<ApiRequest>(
    () => `request-${id.value}`,
    () =>
      $fetch<ApiRequest>(`/api/requests/${encodeURIComponent(id.value)}`, {
        query: { simulate: readSimulate(route.query.simulate) }
      }),
    { watch: [id] }
  )

  const request = computed<RequestViewModel | null>(() =>
    data.value ? mapRequest(data.value, dictionaries.value) : null
  )

  const viewState = computed<'loading' | 'error' | 'ready'>(() => {
    if (status.value === 'pending') return 'loading'
    if (error.value) return 'error'
    return request.value ? 'ready' : 'loading'
  })

  const errorInfo = computed<ErrorInfo | null>(() => (error.value ? describeError(error.value) : null))

  return { request, viewState, errorInfo, retry: () => refresh() }
}
