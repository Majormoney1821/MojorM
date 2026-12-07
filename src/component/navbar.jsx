import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

export default function Navbar({
  cartCount,
  onCartClick,
}) {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const isKidsPage = location.pathname.startsWith('/kids')

  const womenLinks = [
    ['/women/new-in', 'New In'],
    ['/women/clothing', 'Clothing'],
    ['/women/dresses', 'Dresses'],
    ['/women/sale', 'Sale'],
  ]

  const kidsLinks = [
    ['/kids/new-in', 'New In'],
    ['/kids/clothing', 'Clothing'],
    ['/kids/girls', 'Girls'],
    ['/kids/boys', 'Boys'],
  ]

  const currentLinks = isKidsPage ? kidsLinks : womenLinks

  return (
    <header className="sticky top-0 z-[100] bg-white shadow-sm">
      <div className="flex items-center gap-5 border-b border-gray-200 px-5 py-4 lg:px-8">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl lg:hidden"
          aria-label="Open menu"
        >
          ☰
        </button>

        <Link
          to={isKidsPage ? '/kids' : '/women'}
          className="whitespace-nowrap text-xl font-black tracking-[-0.08em] lg:text-3xl"
        >
          {isKidsPage ? (
            <>
              NOVA
              <span className="ml-1 text-sm font-normal">
                Kids
              </span>
            </>
          ) : (
            <>
              FASHION<strong>NOVA</strong>
            </>
          )}
        </Link>

        <nav className="hidden items-center gap-7 text-xs font-bold uppercase lg:flex">
          <NavLink
            end
            to="/women"
            className={({ isActive }) =>
              isActive
                ? 'border-b-2 border-black pb-2'
                : ''
            }
          >
            Women
          </NavLink>

          <NavLink
            end
            to="/kids"
            className={({ isActive }) =>
              isActive
                ? 'border-b-2 border-black pb-2'
                : ''
            }
          >
            Kids
          </NavLink>
        </nav>

        <div className="hidden flex-1 items-center rounded-full border-2 border-gray-200 px-4 py-2 text-sm text-gray-400 md:flex md:max-w-md">
          <SearchIcon />

          <span className="ml-2">
            Search within{' '}
            {isKidsPage ? 'Kids' : "Women's"} Clothing
          </span>
        </div>

        <div className="ml-auto flex items-center gap-4 text-black">
          <button
            type="button"
            className="hidden text-xs sm:block"
            aria-label="Select region"
          >
            AX
          </button>

          <button
            type="button"
            className="hidden sm:block"
            aria-label="Recently viewed"
          >
            <HistoryIcon />
          </button>

          <button
            type="button"
            className="hidden sm:block"
            aria-label="Account"
          >
            <UserIcon />
          </button>

          <button
            type="button"
            className="hidden sm:block"
            aria-label="Wishlist"
          >
            <HeartIcon />
          </button>

          <button
            type="button"
            onClick={onCartClick}
            className="relative"
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            <BagIcon />

            <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-5 border-b border-gray-200 px-5 py-5 text-sm font-bold uppercase lg:hidden">
          <Link
            to="/women"
            onClick={() => setMenuOpen(false)}
          >
            Women
          </Link>

          <Link
            to="/kids"
            onClick={() => setMenuOpen(false)}
          >
            Kids
          </Link>
        </nav>
      )}

      <nav className="flex gap-8 overflow-x-auto whitespace-nowrap border-b border-gray-200 px-5 py-4 text-xs uppercase lg:px-8">
        {currentLinks.map(([path, label]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              isActive
                ? 'border-b-2 border-black pb-2 font-bold'
                : ''
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  )
}

function HistoryIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.7-3.2 3.3-5 7-5s6.3 1.8 7 5" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M20.8 8.8c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10A4.8 4.8 0 0 1 12 6.3a4.8 4.8 0 0 1 8.8 2.5Z" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  )
}