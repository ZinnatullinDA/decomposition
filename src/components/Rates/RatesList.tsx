import RateItem from './RateItem'

/** Компонент отображает список курсов валют. */
export default function RatesList() {
  return (
    <div>
      <RateItem
        title="USD"
        value="63.52"
      />
      <RateItem
        title="EUR"
        value="70.86"
      />
      <RateItem
        title="Нефть"
        value="64.90"
      />
    </div>
  )
}
