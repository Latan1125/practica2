# WorkFlow — Задание №2. Реальные данные и API

Nuxt 4 + TypeScript. Список и карточка заявки получают данные с API, состояние поиска и фильтров хранится в URL.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # проверка типов (nuxt typecheck)
npm run build
```

## Что реализовано

| Пункт задания | Где |
| --- | --- |
| GET `/api/requests`, `/api/users`, `/api/customers`, `/api/categories` | `server/api/*` (данные — `server/utils/db.ts`) |
| `useFetch` / `useAsyncData` | `app/composables/useRequests.ts`, `useDictionaries.ts` |
| Поиск, фильтры, сортировка, пагинация через query | `server/api/requests/index.get.ts`, `app/utils/requestFilters.ts` |
| Синхронизация с URL, восстановление по прямой ссылке | `useRequestsList` (источник правды — `route.query`) |
| Debounce поиска | `app/composables/useDebounce.ts` (400 мс) |
| Skeleton, empty state, error state | `RequestsSkeleton.vue`, `StateMessage.vue`, `pages/requests/index.vue` |
| Повтор запроса после ошибки (429/500) | кнопка «Повторить запрос» → `refresh()` |
| Типы API без `any` | `shared/types/api.ts`, `app/types/index.ts` |
| Преобразование данных API в одном месте | `app/utils/requestMapper.ts` (`mapRequest`) |
| Отсутствие необязательных полей | `assigneeId`, `categoryId`, `description`, `updatedAt` опциональны; fallback задаётся только в мапперах |

## Query-параметры списка

`/requests?q=crm&status=assigned&priority=high&sort=priority_desc&page=2`

- `status`: `new | assigned | in_progress | resolved | closed`
- `priority`: `low | medium | high | critical`
- `sort`: `newest | oldest | priority_desc | priority_asc`
- значения по умолчанию в URL не пишутся

## Проверка состояний ошибки

Добавьте `?simulate=500` или `?simulate=429` к адресу страницы (`/requests?simulate=429`) —
параметр передаётся в API, сервер отвечает соответствующей ошибкой. Уберите параметр и нажмите
«Повторить запрос» — список загрузится. Параметр нужен только для демонстрации.

## Иконки

Иконки колокольчика и приоритетов нарисованы inline-SVG. Экспорт из Figma не был доступен,
при желании замените их оригиналами из макета.
