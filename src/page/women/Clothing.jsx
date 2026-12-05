import CategoryPage from '../CategoryPage.jsx'

export default function Clothing({ onAddToCart }) {
  return (
    <CategoryPage
      department="women"
      category="clothing"
      onAddToCart={onAddToCart}
    />
  )
}