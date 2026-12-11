import { onScopeDispose, readonly, ref, watch, type Ref } from 'vue'

/**
 * Возвращает значение, которое обновляется только после паузы в `delay` мс.
 * Нужен для поиска: запрос уходит не на каждый введённый символ.
 */
export function useDebounce<T>(source: Ref<T>, delay = 400): Readonly<Ref<T>> {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })

  onScopeDispose(() => {
    if (timer) clearTimeout(timer)
  })

  return readonly(debounced) as Readonly<Ref<T>>
}
