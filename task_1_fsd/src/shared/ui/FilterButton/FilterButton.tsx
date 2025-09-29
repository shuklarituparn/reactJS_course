import styles from './FilterButton.module.css'

type Props = {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}

export function FilterButton({ active, onClick, children }: Props) {
  return (
    <button className={`${styles.btn} ${active ? styles.active : ''}`} onClick={onClick}>
      {children}
    </button>
  )
}
