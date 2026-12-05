import CategoryPage from '../CategoryPage.jsx'

export default function Girls({ onAddToCart }) {
  return (
    <CategoryPage
      department="kids"
      category="girls"
      onAddToCart={onAddToCart}
    />
  )
}