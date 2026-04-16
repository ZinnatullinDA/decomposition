interface Props {
  title: string
  value: string
}

/** Компонент отображает один курс валюты. */
export default function RateItem({ title, value }: Props) {
  return (
    <span>
      {title}
      :
      {value}
    </span>
  )
}
