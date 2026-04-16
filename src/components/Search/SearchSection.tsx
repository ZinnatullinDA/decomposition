import SearchForm from './SearchForm'
import SearchHint from './SearchHint'
import ServicesMenu from './ServicesMenu'

/** Блок поиска с меню и строкой поиска. */
export default function SearchSection() {
  return (
    <section>
      <ServicesMenu />
      <SearchForm />
      <SearchHint />
    </section>
  )
}
