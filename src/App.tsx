import Banner from './components/Banner/Banner'
import SearchSection from './components/Search/SearchSection'
import TopSection from './components/TopSection/TopSection'
import WidgetsSection from './components/Widgets/WidgetsSection'

export default function App() {
  return (
    <div>
      <TopSection />
      <SearchSection />
      <Banner />
      <WidgetsSection />
    </div>
  )
}
