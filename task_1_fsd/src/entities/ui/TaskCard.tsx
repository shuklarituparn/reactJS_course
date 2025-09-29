import type { Task } from 'entities/task/model/types'
import styles from './TaskCard.module.css'

type Props = {
  task: Task
  onRemove?: (id: string) => void
}

export function TaskCard({ task, onRemove }: Props) {
  return (
    <div className={styles.card}>
      <span className={styles.status + ' ' + (task.completed ? styles.done : styles.todo)}>
        {task.completed ? '✔️' : '⏳'}
      </span>
      <span className={styles.title}>{task.title}</span>
      {onRemove && (
        <button onClick={() => onRemove(task.id)} aria-label="Удалить">
          ✖
        </button>
      )}
    </div>
  )
}
