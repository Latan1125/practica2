import type { ApiCustomer, ApiListResponse } from '~~/shared/types/api'
import { customers } from '../../utils/db'
import { delay, maybeSimulateFailure } from '../../utils/http'

export default defineEventHandler(async (event): Promise<ApiListResponse<ApiCustomer>> => {
  await delay(150)
  maybeSimulateFailure(event, getQuery(event).simulate)
  return { items: customers }
})
