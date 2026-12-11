import type { ApiCategory, ApiListResponse } from '~~/shared/types/api'
import { categories } from '../../utils/db'
import { delay, maybeSimulateFailure } from '../../utils/http'

export default defineEventHandler(async (event): Promise<ApiListResponse<ApiCategory>> => {
  await delay(150)
  maybeSimulateFailure(event, getQuery(event).simulate)
  return { items: categories }
})
