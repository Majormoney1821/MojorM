import CategoryPage from '../CategoryPage.jsx'

export default function KidsClothing({ onAddToCart }) {
  return (
    <CategoryPage
      department="kids"
      category="clothing"
      onAddToCart={onAddToCart}
    />
  )
}