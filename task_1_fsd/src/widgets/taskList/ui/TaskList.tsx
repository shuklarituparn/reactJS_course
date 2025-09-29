import { TaskCard, type Task } from 'entities/task'
import { useTasks, type Filter } from '../model/useTasks'

type Props = {
  initial?: Task[]
  FilterButton?: React.ComponentType<{
    active: boolean
    onClick: () => void
    children: React.ReactNode
  }>
}

export function TaskList({ initial, FilterButton }: Props) {
  const { tasks, filter, setFilter, removeTask } = useTasks(initial)

  const Btn =
    FilterButton ??
    (({ active, onClick, children }) => (
      <button
        onClick={onClick}
        style={{
          padding: '6px 10px',
          borderRadius: 8,
          border: active ? '2px solid #111' : '1px solid #ddd',
          background: active ? '#f3f4f6' : '#fff',
          cursor: 'pointer',
        }}
      >
        {children}
      </button>
    ))

  const renderFilter = (name: Filter, label: string) => (
    <Btn key={name} active={filter === name} onClick={() => setFilter(name)}>
      {label}
    </Btn>
  )

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        {renderFilter('all', 'Все')}
        {renderFilter('completed', 'Готово')}
        {renderFilter('incomplete', 'В процессе')}
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} onRemove={removeTask} />
        ))}
        {tasks.length === 0 && <i>Ничего не найдено</i>}
      </div>
    </div>
  )
}
