import { Link } from 'react-router-dom'

export default function PromoBar() {
  return (
    <div className="flex items-center justify-center gap-4 bg-black px-4 py-3 text-center text-xs font-bold uppercase tracking-wide text-white">
      <span className="hidden text-gray-400 sm:inline">‹</span>

      <span>✈ Free shipping on orders over $75</span>

      <Link
        to="/women/sale"
        className="underline underline-offset-4"
      >
        Shop now
      </Link>

      <span className="hidden text-gray-400 sm:inline">›</span>
    </div>
  )
}