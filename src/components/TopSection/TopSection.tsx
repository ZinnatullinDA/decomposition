import NewsList from '../News/NewsList'
import NewsTabs from '../News/NewsTabs'
import PromoCard from '../Promo/PromoCard'
import RatesList from '../Rates/RatesList'

/** Верхний блок: новости, курсы валют и рекламная карточка. */
export default function TopSection() {
  return (
    <section>
      <NewsTabs />
      <NewsList />
      <RatesList />
      <PromoCard />
    </section>
  )
}
