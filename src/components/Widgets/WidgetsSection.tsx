import BroadcastWidget from './BroadcastWidget'
import MapWidget from './MapWidget'
import TVWidget from './TVWidget'
import VisitedWidget from './VisitedWidget'
import WeatherWidget from './WeatherWidget'

/** Контейнер для всех нижних виджетов. */
export default function WidgetsSection() {
  return (
    <section>
      <WeatherWidget />
      <VisitedWidget />
      <MapWidget />
      <TVWidget />
      <BroadcastWidget />
    </section>
  )
}
