import {
  REQUEST_PRIORITIES,
  REQUEST_SORTS,
  REQUEST_STATUSES,
  type ApiPaginatedResponse,
  type ApiRequest,
  type RequestPriority
} from '~~/shared/types/api'
import { customers, requests } from '../../utils/db'
import { delay, maybeSimulateFailure, oneOf, toPositiveInt, toStringParam } from '../../utils/http'

const priorityRank: Record<RequestPriority, number> = { low: 0, medium: 1, high: 2, critical: 3 }

export default defineEventHandler(async (event): Promise<ApiPaginatedResponse<ApiRequest>> => {
  const query = getQuery(event)
  await delay()
  maybeSimulateFailure(event, query.simulate)

  const q = toStringParam(query.q)?.toLowerCase().replace(/^#/, '')
  const status = oneOf(query.status, REQUEST_STATUSES)
  const priority = oneOf(query.priority, REQUEST_PRIORITIES)
  const sort = oneOf(query.sort, REQUEST_SORTS) ?? 'newest'
  const pageSize = toPositiveInt(query.pageSize, 10, 50)
  const requestedPage = toPositiveInt(query.page, 1)

  let result = requests.filter((r) => {
    if (status && r.status !== status) return false
    if (priority && r.priority !== priority) return false
    if (q) {
      const customerName = customers.find((c) => c.id === r.customerId)?.name.toLowerCase() ?? ''
      const haystack = `${r.id} ${r.title.toLowerCase()} ${customerName}`
      if (!haystack.includes(q)) return false
    }
    return true
  })

  result = [...result].sort((a, b) => {
    switch (sort) {
      case 'oldest':
        return a.createdAt.localeCompare(b.createdAt)
      case 'priority_desc':
        return priorityRank[b.priority] - priorityRank[a.priority] || b.createdAt.localeCompare(a.createdAt)
      case 'priority_asc':
        return priorityRank[a.priority] - priorityRank[b.priority] || b.createdAt.localeCompare(a.createdAt)
      default:
        return b.createdAt.localeCompare(a.createdAt)
    }
  })

  const total = result.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(requestedPage, totalPages)
  const items = result.slice((page - 1) * pageSize, page * pageSize)

  return { items, total, page, pageSize, totalPages }
})
