interface Props {
  icon: string
  text: string
}

/** Компонент отображает одну новость. */
export default function NewsItem({ icon, text }: Props) {
  return (
    <li>
      <span>
        {icon}
      </span>
      {' '}
      {text}
    </li>
  )
}
