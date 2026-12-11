import type { ApiRequest } from '~~/shared/types/api'
import { requests } from '../../utils/db'
import { delay, maybeSimulateFailure } from '../../utils/http'

export default defineEventHandler(async (event): Promise<ApiRequest> => {
  await delay(250)
  maybeSimulateFailure(event, getQuery(event).simulate)

  const id = Number(getRouterParam(event, 'id'))
  const found = Number.isInteger(id) ? requests.find((r) => r.id === id) : undefined
  if (!found) {
    throw createError({ statusCode: 404, statusMessage: 'Not Found', data: { code: 'REQUEST_NOT_FOUND' } })
  }
  return found
})
