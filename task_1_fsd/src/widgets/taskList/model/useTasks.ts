import { useMemo, useState } from 'react'
import type { Task } from 'entities/task'

export type Filter = 'all' | 'completed' | 'incomplete'

const initialTasksMock: Task[] = [
  { id: '1', title: 'Разобрать почту', completed: false },
  { id: '2', title: 'Сделать отчет', completed: true },
  { id: '3', title: 'Позвонить клиенту', completed: false },
]

export function useTasks(initial: Task[] = initialTasksMock) {
  const [items, setItems] = useState<Task[]>(initial)
  const [filter, setFilter] = useState<Filter>('all')

  const tasks = useMemo(() => {
    switch (filter) {
      case 'completed':
        return items.filter((t) => t.completed)
      case 'incomplete':
        return items.filter((t) => !t.completed)
      default:
        return items
    }
  }, [items, filter])

  const removeTask = (id: string) => {
    setItems((prev) => prev.filter((t) => t.id !== id))
  }

  return { tasks, filter, setFilter, removeTask }
}
