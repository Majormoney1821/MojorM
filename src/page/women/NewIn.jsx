import CategoryPage from '../CategoryPage.jsx'

export default function NewIn({ onAddToCart }) {
  return (
    <CategoryPage
      department="women"
      category="new-in"
      onAddToCart={onAddToCart}
    />
  )
}