import CategoryPage from '../CategoryPage.jsx'

export default function Boys({ onAddToCart }) {
  return (
    <CategoryPage
      department="kids"
      category="boys"
      onAddToCart={onAddToCart}
    />
  )
}