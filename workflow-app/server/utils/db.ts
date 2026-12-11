import type {
  ApiCategory,
  ApiCustomer,
  ApiRequest,
  ApiUser,
  RequestPriority,
  RequestStatus
} from '~~/shared/types/api'

export const users: ApiUser[] = [
  { id: 1, name: 'Брунгильда Б.', email: 'brunhilda@workflow.test', role: 'Исполнитель' },
  { id: 2, name: 'Артём К.', email: 'artem@workflow.test', role: 'Исполнитель' },
  { id: 3, name: 'Мирослава Л.', email: null, role: 'Руководитель' },
  { id: 4, name: 'Игнат Р.' }
]

export const customers: ApiCustomer[] = [
  { id: 1, name: 'АО «Вектор»', email: 'it@vector.test' },
  { id: 2, name: 'ООО «Пульс»', email: 'support@pulse.test' },
  { id: 3, name: 'ЗАО «Север»' },
  { id: 4, name: 'ИП Орлов' },
  { id: 5, name: 'ООО «Лотос»', email: null },
  { id: 6, name: 'АО «Меридиан»' }
]

export const categories: ApiCategory[] = [
  { id: 1, name: 'Доступы' },
  { id: 2, name: 'Оборудование' },
  { id: 3, name: 'Сеть' },
  { id: 4, name: 'Программное обеспечение' },
  { id: 5, name: 'Прочее' }
]

const titles = [
  'Не работает доступ к CRM',
  'Сбой печати документов',
  'Недоступен файловый сервер',
  'Не открывается корпоративная почта',
  'Медленно работает VPN',
  'Зависает 1С при проведении документов',
  'Не приходят уведомления из трекера',
  'Замена картриджа в принтере',
  'Не подключается Wi-Fi в переговорной',
  'Нужен доступ к общей папке бухгалтерии',
  'Сломалась клавиатура на рабочем месте',
  'Ошибка при выгрузке отчёта',
  'Не загружается личный кабинет клиента',
  'Настроить второй монитор',
  'Потерян доступ к облачному хранилищу',
  'Не работает IP-телефония',
  'Установить обновление антивируса',
  'Пропал звук в видеоконференции'
]

const statuses: RequestStatus[] = ['new', 'assigned', 'in_progress', 'resolved', 'closed']
const priorities: RequestPriority[] = ['low', 'medium', 'high', 'critical']

function pick<T>(list: readonly T[], i: number): T {
  return list[i % list.length] as T
}

function buildRequests(): ApiRequest[] {
  const list: ApiRequest[] = []
  const base = Date.UTC(2026, 11, 10, 9, 0, 0)

  // Три заявки из макета — первыми по смыслу и фиксированными значениями.
  const fixed: ApiRequest[] = [
    {
      id: 1042,
      title: 'Не работает доступ к CRM',
      description: 'Сотрудник не может войти в CRM после смены пароля.',
      status: 'assigned',
      priority: 'high',
      customerId: 1,
      assigneeId: 1,
      categoryId: 1,
      createdAt: new Date(base).toISOString(),
      updatedAt: new Date(base + 3_600_000).toISOString()
    },
    {
      id: 1037,
      title: 'Сбой печати документов',
      description: null,
      status: 'resolved',
      priority: 'low',
      customerId: 2,
      assigneeId: 1,
      categoryId: 2,
      createdAt: new Date(base - 86_400_000).toISOString()
    },
    {
      id: 1033,
      title: 'Недоступен файловый сервер',
      status: 'in_progress',
      priority: 'critical',
      customerId: 1,
      assigneeId: 1,
      createdAt: new Date(base - 2 * 86_400_000).toISOString(),
      updatedAt: new Date(base - 86_400_000).toISOString()
    }
  ]
  list.push(...fixed)

  for (let i = 0; i < 44; i++) {
    const id = 1000 + i
    const request: ApiRequest = {
      id,
      title: pick(titles, i + 3),
      status: pick(statuses, i * 2 + 1),
      priority: pick(priorities, i + 1),
      customerId: pick(customers, i).id,
      createdAt: new Date(base - 3 * 86_400_000 - i * 5 * 3_600_000).toISOString()
    }
    // Необязательные поля есть не у каждой записи — это намеренно.
    if (i % 3 !== 0) request.assigneeId = pick(users, i).id
    if (i % 4 === 0) request.assigneeId = null
    if (i % 5 !== 0) request.categoryId = pick(categories, i).id
    if (i % 2 === 0) request.description = `Описание обращения №${id}.`
    if (i % 7 === 0) request.updatedAt = new Date(base - i * 3_600_000).toISOString()
    list.push(request)
  }

  return list
}

export const requests: ApiRequest[] = buildRequests()
