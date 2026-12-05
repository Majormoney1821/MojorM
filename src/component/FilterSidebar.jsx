const colors = [
  'Black',
  'Blue',
  'White',
  'Pink',
  'Brown',
  'Red',
  'Green',
  'Purple',
]

export default function FilterSidebar({
  filters,
  setFilters,
  department,
}) {
  const sizes =
    department === 'women'
      ? ['XXS', 'XS', 'S', 'M', 'L']
      : ['XS', 'S', 'M', 'L', 'XL']

  function updateFilter(name, value) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }))
  }

  function clearFilters() {
    setFilters({
      color: 'all',
      size: 'all',
    })
  }

  return (
    <aside className="block">
      <div className="mb-6 flex justify-between text-xs">
        <strong>Refine by</strong>
        <span className="text-gray-500">Filters</span>
      </div>

      <div className="mb-8 border-b pb-5">
        <input
          placeholder={`Search within ${
            department === 'women' ? 'Women' : 'Kids'
          }`}
          className="w-full border-b border-gray-300 py-3 text-xs outline-none"
        />
      </div>

      <FilterSection title="Category">
        {department === 'women' ? (
          <>
            <FilterCheckbox label="Dresses" />
            <FilterCheckbox label="Tops" />
            <FilterCheckbox label="Accessories" />
            <FilterCheckbox label="Matching Sets" />
          </>
        ) : (
          <>
            <FilterCheckbox label="Girls" />
            <FilterCheckbox label="Boys" />
            <FilterCheckbox label="Matching Sets" />
            <FilterCheckbox label="Hoodies" />
          </>
        )}
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() =>
                updateFilter(
                  'size',
                  filters.size === size ? 'all' : size,
                )
              }
              className={`border px-3 py-2 text-xs ${
                filters.size === size
                  ? 'border-black bg-black text-white'
                  : 'border-gray-300'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Colors">
        <div className="grid grid-cols-2 gap-3">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() =>
                updateFilter(
                  'color',
                  filters.color === color ? 'all' : color,
                )
              }
              className={`flex items-center gap-2 text-left text-xs ${
                filters.color === color ? 'font-bold' : ''
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full border border-gray-300 ${
                  color === 'Black'
                    ? 'bg-black'
                    : color === 'Blue'
                      ? 'bg-blue-500'
                      : color === 'White'
                        ? 'bg-white'
                        : color === 'Pink'
                          ? 'bg-pink-400'
                          : color === 'Brown'
                            ? 'bg-amber-900'
                            : color === 'Red'
                              ? 'bg-red-500'
                              : color === 'Green'
                                ? 'bg-green-500'
                                : 'bg-purple-500'
                }`}
              />

              {color}
            </button>
          ))}
        </div>
      </FilterSection>

      {[
        'Occasion',
        'Fabric',
        'Top Style',
        'Bottom Style',
        'Fit',
      ].map((section) => (
        <div
          key={section}
          className="flex justify-between border-b py-5 text-xs font-bold uppercase"
        >
          {section}
          <span>＋</span>
        </div>
      ))}

      <button
        onClick={clearFilters}
        className="mt-6 border-b border-black pb-1 text-xs uppercase"
      >
        Clear all filters
      </button>
    </aside>
  )
}

function FilterSection({ title, children }) {
  return (
    <div className="border-b py-6">
      <h3 className="mb-4 flex justify-between text-xs font-bold uppercase">
        {title}
        <span>−</span>
      </h3>

      {children}
    </div>
  )
}

function FilterCheckbox({ label }) {
  return (
    <label className="mb-4 flex items-center gap-3 text-xs">
      <input type="checkbox" className="h-4 w-4" />
      {label}
    </label>
  )
}