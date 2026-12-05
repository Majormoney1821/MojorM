import { Link } from 'react-router-dom'
import ProductGrid from '../../component/ProductGrid.jsx'
import { products } from '../../data/products.js'

export default function KidsHome({ onAddToCart }) {
  const kidsProducts = products.filter(
    (product) => product.department === 'kids',
  )

  const heroImage =
    kidsProducts[0]?.image || '/images/kids-placeholder.jpg'

  return (
    <main className="w-full overflow-x-hidden bg-white">
      <section className="relative overflow-hidden">
        <img
          src={heroImage}
          alt="Kids fashion"
          className="block h-auto min-h-90 w-full object-contain sm:h-150 sm:min-h-0 sm:object-cover sm:object-top lg:h-170"
        />

        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute inset-0 flex items-center justify-center px-5 text-center text-white">
          <div>
            <p className="text-xs uppercase tracking-[0.25em]">
              New season
            </p>

            <h1 className="mt-3 text-4xl font-black uppercase sm:text-7xl">
              Kids style
            </h1>

            <p className="mt-3 text-xl uppercase sm:text-4xl">
              Made for every adventure
            </p>

            <Link
              to="/kids/new-in"
              className="mt-5 inline-block border-b border-white pb-2 text-xs font-bold uppercase"
            >
              Shop now
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-300 px-5 py-12 lg:px-0">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xs font-black uppercase">
            Latest kids&apos; arrivals
          </h2>

          <Link
            to="/kids/new-in"
            className="border-b border-black pb-1 text-xs uppercase"
          >
            View all
          </Link>
        </div>

        <ProductGrid
          products={kidsProducts.slice(0, 12)}
          onAddToCart={onAddToCart}
        />
      </section>
    </main>
  )
}