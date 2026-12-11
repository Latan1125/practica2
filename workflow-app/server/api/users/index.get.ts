import type { ApiListResponse, ApiUser } from '~~/shared/types/api'
import { users } from '../../utils/db'
import { delay, maybeSimulateFailure } from '../../utils/http'

export default defineEventHandler(async (event): Promise<ApiListResponse<ApiUser>> => {
  await delay(150)
  maybeSimulateFailure(event, getQuery(event).simulate)
  return { items: users }
})
