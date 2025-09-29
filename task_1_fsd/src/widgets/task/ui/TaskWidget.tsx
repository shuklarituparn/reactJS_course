import { TaskList } from 'widgets/taskList'
import { FilterButton } from 'shared/ui/FilterButton' // бонус будем использовать

export function TaskWidget() {
  return (
    <section style={{ display: 'grid', gap: 14 }}>
      <TaskList FilterButton={FilterButton} />
    </section>
  )
}
