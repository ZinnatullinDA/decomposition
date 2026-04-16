interface Props {
  title: string
  children: React.ReactNode
}

/** Универсальный контейнер виджета с заголовком. */
export default function Widget({ title, children }: Props) {
  return (
    <div>
      <h3>
        {title}
      </h3>
      {children}
    </div>
  )
}
