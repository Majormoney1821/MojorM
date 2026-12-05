import CategoryPage from '../CategoryPage.jsx'

export default function Sale({ onAddToCart }) {
  return (
    <CategoryPage
      department="women"
      category="sale"
      onAddToCart={onAddToCart}
    />
  )
}