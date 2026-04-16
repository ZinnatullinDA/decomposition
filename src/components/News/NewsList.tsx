import NewsItem from './NewsItem'

/** Компонент отображает список новостей. */
export default function NewsList() {
  const news = [
    { icon: '🌐', text: 'Новость 1' },
    { icon: '⚽', text: 'Новость 2' },
    { icon: '📰', text: 'Новость 3' },
  ]

  return (
    <ul>
      {news.map((item, index) => (
        <NewsItem
          key={index}
          {...item}
        />
      ))}
    </ul>
  )
}
