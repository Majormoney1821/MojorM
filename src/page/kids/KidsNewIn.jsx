import CategoryPage from '../CategoryPage.jsx'

export default function KidsNewIn({ onAddToCart }) {
  return (
    <CategoryPage
      department="kids"
      category="new-in"
      onAddToCart={onAddToCart}
    />
  )
}