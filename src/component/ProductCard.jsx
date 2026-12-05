import { useState } from 'react'

export default function ProductCard({ product, onAddToCart }) {
  const fallbackImage = `https://picsum.photos/seed/${product.department}-${product.category}-${product.id}/700/900`

  const [imageSource, setImageSource] = useState(product.image)

  function handleImageError() {
    if (imageSource !== fallbackImage) {
      setImageSource(fallbackImage)
    }
  }

  return (
    <article className="min-w-0">
      <div className="group relative aspect-3/4 overflow-hidden bg-gray-200">
        <img
          src={imageSource}
          alt={product.name}
          onError={handleImageError}
          className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
        />

        {product.badge && (
          <span
            className={`absolute left-2 top-2 rounded-full px-3 py-1 text-[10px] font-bold text-white ${
              product.badge === 'SALE'
                ? 'bg-red-700'
                : 'bg-black'
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          className="absolute right-2 top-1 text-3xl text-black"
          aria-label={`Save ${product.name}`}
        >
          ♡
        </button>
      </div>

      <div className="py-3">
        <h3 className="text-sm font-medium">
          {product.name}
        </h3>

        <p className="mt-2 text-sm">
          <strong className="text-red-700">
            ${product.price.toFixed(2)}
          </strong>

          {product.oldPrice && (
            <del className="ml-2 text-gray-500">
              ${product.oldPrice.toFixed(2)}
            </del>
          )}
        </p>

        <button
          onClick={() => onAddToCart(product)}
          className="mt-3 border-b border-black pb-1 text-xs uppercase"
        >
          Add to bag
        </button>
      </div>
    </article>
  )
}