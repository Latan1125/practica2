import type { ErrorInfo } from '~/types'

function readStatus(error: unknown): number | null {
  if (typeof error !== 'object' || error === null) return null
  const candidate = error as { statusCode?: unknown; status?: unknown; response?: { status?: unknown } }
  const raw = candidate.statusCode ?? candidate.status ?? candidate.response?.status
  return typeof raw === 'number' ? raw : null
}

/** Превращает ошибку запроса в понятное пользователю сообщение. */
export function describeError(error: unknown): ErrorInfo {
  const status = readStatus(error)

  if (status === 429) {
    return {
      status,
      title: 'Слишком много запросов',
      message: 'Сервер временно ограничил число запросов. Подождите несколько секунд и повторите попытку.',
      retryable: true
    }
  }
  if (status !== null && status >= 500) {
    return {
      status,
      title: 'Ошибка на сервере',
      message: 'Не удалось получить данные из-за временной ошибки сервера. Повторите попытку.',
      retryable: true
    }
  }
  if (status === 404) {
    return {
      status,
      title: 'Заявка не найдена',
      message: 'Возможно, она была удалена или ссылка указана неверно.',
      retryable: false
    }
  }
  if (status === null) {
    return {
      status,
      title: 'Нет соединения',
      message: 'Не удалось связаться с сервером. Проверьте подключение к сети и повторите попытку.',
      retryable: true
    }
  }
  return {
    status,
    title: 'Не удалось загрузить данные',
    message: 'Произошла непредвиденная ошибка. Повторите попытку позже.',
    retryable: true
  }
}
