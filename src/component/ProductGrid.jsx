import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <p className="col-span-full py-12 text-center text-gray-500">
        No products match your filters.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}