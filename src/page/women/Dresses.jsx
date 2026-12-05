import CategoryPage from '../CategoryPage.jsx'

export default function Dresses({ onAddToCart }) {
  return (
    <CategoryPage
      department="women"
      category="dresses"
      onAddToCart={onAddToCart}
    />
  )
}