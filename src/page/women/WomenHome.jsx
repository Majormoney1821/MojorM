import { Link } from 'react-router-dom'
import ProductGrid from '../../component/ProductGrid.jsx'
import { products } from '../../data/products.js'

const heroImage =
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=max&w=1800&q=90'

const mainEventImage =
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=max&w=1800&q=90'

const holidayImage =
  'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=max&w=1800&q=90'

const giftingImage =
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=max&w=1800&q=90'

const trendCards = [
  {
    title: 'Fabric Studio',
    image:
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Sage Energy',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Holiday Hues',
    image:
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: "You're Invited",
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85',
  },
]

const brandCards = [
  {
    title: 'Nova Men',
    image:
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Nova Sport',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Nova Curve',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Nova Kids',
    image:
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Nova Sculpt',
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Nova Luxe',
    image:
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=85',
  },
]

const categoryCards = [
  {
    title: 'Dresses',
    link: '/women/dresses',
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Matching Sets',
    link: '/women/clothing',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Tops',
    link: '/women/clothing',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Bottoms',
    link: '/women/clothing',
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Shoes',
    link: '/women/clothing',
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Sweaters',
    link: '/women/clothing',
    image:
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Jackets',
    link: '/women/clothing',
    image:
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=85',
  },
  {
    title: 'Accessories',
    link: '/women/clothing',
    image:
      'https://images.unsplash.com/photo-1523779917675-b6d095142e6e?auto=format&fit=crop&w=700&q=85',
  },
]

export default function WomenHome({ onAddToCart }) {
  const womenProducts = products.filter(
    (product) => product.department === 'women',
  )

  return (
    <main className="w-full max-w-full overflow-x-hidden bg-white">
      {/* Hero */}
      <section className="relative w-full max-w-full overflow-hidden">
        <div className="relative w-full">
          <img
            src={heroImage}
            alt="Women's fashion campaign"
            className="block h-auto w-full `sm:h-150` sm:object-cover sm:object-top lg:h-170"
          />

          <div className="absolute inset-0 bg-black/20" />

          <div className="absolute inset-0 flex items-center justify-center px-5 text-center text-white">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] sm:text-sm">
                'Tis the season
              </p>

              <h1 className="mt-3 text-3xl font-light uppercase leading-none sm:text-6xl lg:text-8xl">
                Up to 80% off
                <br />
                sitewide
              </h1>

              <Link
                to="/women/sale"
                className="mt-5 inline-block border-b border-white pb-2 text-xs font-bold uppercase"
              >
                Shop now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trend report */}
      <section className="mx-auto w-full max-w-300 px-5 py-12 lg:px-0">
        <SectionTitle title="The trend report" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
          {trendCards.map((card) => (
            <Link
              key={card.title}
              to="/women/new-in"
              className="group"
            >
              <div className="aspect-3/4 overflow-hidden bg-gray-100">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                />
              </div>

              <p className="py-3 text-center text-xs">
                {card.title} ›
              </p>
            </Link>
          ))}
        </div>
      </section>

      <CampaignBanner
        image={mainEventImage}
        eyebrow="For moments worth dressing up for"
        title="The Main Event"
        link="/women/dresses"
      />

      {/* Brands */}
      <section className="mx-auto w-full max-w-300 px-5 py-12 lg:px-0">
        <SectionTitle title="Shop by brand" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {brandCards.map((brand) => (
            <Link
              key={brand.title}
              to="/women/clothing"
              className="group relative aspect-3/4 overflow-hidden bg-gray-100"
            >
              <img
                src={brand.image}
                alt={brand.title}
                className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-4 pt-12 text-center text-white">
                <span className="text-xs font-bold uppercase">
                  {brand.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CampaignBanner
        image={holidayImage}
        eyebrow="Starting at $4"
        title="Holiday Deals"
        link="/women/sale"
      />

      {/* Gifting banner */}
      <section className="mx-auto w-full max-w-300 px-5 py-12 lg:px-0">
        <div className="relative overflow-hidden bg-gray-100 sm:aspect-16/7 sm:min-h-57.5">
          <img
            src={giftingImage}
            alt="The art of gifting"
            className="block h-auto w-full sm:absolute sm:inset-0 sm:h-full sm:object-cover sm:object-center"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-black/20 px-4 text-center text-white">
            <div>
              <p className="text-xs uppercase tracking-[0.25em]">
                Holiday shop
              </p>

              <h2 className="mt-3 text-3xl font-light uppercase sm:text-5xl">
                The art of gifting
              </h2>

              <Link
                to="/women/clothing"
                className="mt-4 inline-block border-b border-white pb-1 text-xs font-bold uppercase"
              >
                Shop now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto w-full max-w-300 px-5 py-12 lg:px-0">
        <SectionTitle title="Shop by category" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categoryCards.map((category) => (
            <Link
              key={category.title}
              to={category.link}
              className="group relative aspect-3/4 overflow-hidden bg-gray-100"
            >
              <img
                src={category.image}
                alt={category.title}
                className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-4 pt-16 text-center text-white">
                <span className="text-xs font-bold uppercase">
                  {category.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Sale */}
      <section className="mx-auto w-full max-w-300 px-5 py-8 lg:px-0">
        <Link
          to="/women/sale"
          className="flex min-h-42.5 items-center justify-center bg-black px-5 text-center text-white"
        >
          <div>
            <h2 className="text-4xl font-light uppercase sm:text-6xl">
              60–80% off sale
            </h2>

            <span className="mt-4 inline-block border-b border-white pb-1 text-xs font-bold uppercase">
              Shop now
            </span>
          </div>
        </Link>
      </section>

      {/* Latest products */}
      <section className="mx-auto w-full max-w-300 px-5 py-12 lg:px-0">
        <div className="mb-6 flex items-end justify-between">
          <SectionTitle title="Shop the latest" />

          <Link
            to="/women/new-in"
            className="border-b border-black pb-1 text-xs uppercase"
          >
            View all
          </Link>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto">
          {['For You', 'New In', 'Sale', 'Dresses', 'Jeans', 'Sets'].map(
            (tag) => (
              <button
                key={tag}
                className="whitespace-nowrap rounded-full border border-gray-300 px-4 py-2 text-xs"
              >
                {tag}
              </button>
            ),
          )}
        </div>

        <ProductGrid
          products={womenProducts}
          onAddToCart={onAddToCart}
        />
      </section>
    </main>
  )
}

function SectionTitle({ title }) {
  return (
    <h2 className="mb-5 text-xs font-black uppercase tracking-wide">
      {title}
    </h2>
  )
}

function CampaignBanner({
  image,
  eyebrow,
  title,
  link,
}) {
  return (
    <section className="mx-auto w-full max-w-300 px-5 py-6 lg:px-0">
      <div className="relative overflow-hidden bg-gray-100 sm:aspect-16/7 sm:min-h-65">
        <img
          src={image}
          alt={title}
          className="block h-auto w-full sm:absolute sm:inset-0 sm:h-full sm:object-cover sm:object-center"
        />

        <div className="absolute inset-0 flex items-center justify-center bg-black/20 px-4 text-center text-white">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] sm:text-xs">
              {eyebrow}
            </p>

            <h2 className="mt-3 text-2xl font-light uppercase sm:text-6xl">
              {title}
            </h2>

            <Link
              to={link}
              className="mt-4 inline-block border-b border-white pb-1 text-xs font-bold uppercase"
            >
              Shop now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}