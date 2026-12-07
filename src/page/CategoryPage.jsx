import { useMemo, useState } from 'react'
import FilterSidebar from '../component/FilterSidebar.jsx'
import ProductGrid from '../component/ProductGrid.jsx'
import { products } from '../data/products.js'

const categoryNames = {
  'new-in': 'New Arrivals',
  clothing: 'Clothing',
  dresses: "Women's Dresses",
  sale: 'Sale',
  girls: 'Girls',
  boys: 'Boys',
}

export default function CategoryPage({
  department,
  category,
  onAddToCart,
}) {
  const [sort, setSort] = useState('featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] =
    useState(false)

  const [filters, setFilters] = useState({
    color: 'all',
    size: 'all',
  })

  const filteredProducts = useMemo(() => {
    let result = products.filter(
      (product) =>
        product.department === department &&
        product.category === category,
    )

    if (filters.color !== 'all') {
      result = result.filter(
        (product) => product.color === filters.color,
      )
    }

    if (filters.size !== 'all') {
      result = result.filter(
        (product) => product.size === filters.size,
      )
    }

    const sortedProducts = [...result]

    if (sort === 'low') {
      sortedProducts.sort((a, b) => a.price - b.price)
    }

    if (sort === 'high') {
      sortedProducts.sort((a, b) => b.price - a.price)
    }

    return sortedProducts
  }, [department, category, filters, sort])

  const pageTitle = categoryNames[category] || 'Products'

  return (
    <main className="bg-white px-4 py-6 lg:px-8">
      <div className="mx-auto max-w-[1600px]">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="mt-6 w-full border border-black py-4 text-xs font-bold uppercase lg:hidden"
        >
          Open filters
        </button>

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-[100] bg-black/50 lg:hidden">
            <div className="h-full w-[85%] overflow-y-auto bg-white p-5">
              <div className="mb-6 flex items-center justify-between border-b pb-5">
                <h2 className="text-lg font-bold uppercase">
                  Filters
                </h2>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="text-3xl"
                >
                  ×
                </button>
              </div>

              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                department={department}
              />

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-8 w-full bg-black py-4 text-xs font-bold uppercase text-white"
              >
                Show products
              </button>
            </div>
          </div>
        )}

        <div className="mt-6 grid gap-8 lg:h-[calc(100dvh-260px)] lg:min-h-0 lg:grid-cols-[220px_minmax(0,1fr)] lg:overflow-hidden">
          {/* FILTER AREA */}
          <aside className="hidden min-h-0 overflow-y-auto pr-3 lg:block">
            <div className="pb-10">
              <p className="mb-5 text-xs font-bold uppercase">
                Refine by
              </p>

              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                department={department}
              />
            </div>
          </aside>

          {/* PRODUCT AREA */}
          <section className="min-h-0 min-w-0 overflow-y-auto overscroll-contain pr-1">
            <div className="mb-8 flex flex-col justify-between gap-5 border-b border-black pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs text-gray-500">
                  {filteredProducts.length} products
                </p>

                <h1 className="mt-2 text-3xl font-black uppercase">
                  {pageTitle}
                </h1>
              </div>

              <label className="flex items-center gap-2 text-xs uppercase">
                Sort by

                <select
                  value={sort}
                  onChange={(event) =>
                    setSort(event.target.value)
                  }
                  className="border-b border-black bg-white px-2 py-2 outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="low">
                    Price: low to high
                  </option>
                  <option value="high">
                    Price: high to low
                  </option>
                </select>
              </label>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-bold uppercase">
                  No products found
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  There are no products in this category yet.
                </p>
              </div>
            ) : (
              <ProductGrid
                products={filteredProducts}
                onAddToCart={onAddToCart}
              />
            )}
          </section>
        </div>
      </div>
    </main>
  )
}