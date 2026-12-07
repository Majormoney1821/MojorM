import { useMemo, useState } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import PromoBar from './component/PromoBar.jsx'
import Navbar from './component/navbar.jsx'
import ShoppingCart from './component/ShoppingCart.jsx'
import Footer from './component/Footer.jsx'

import WomenHome from './page/women/WomenHome.jsx'
import KidsHome from './page/kids/KidsHome.jsx'
import CategoryPage from './page/CategoryPage.jsx'

export default function App() {
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  const cartCount = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0,
    )
  }, [cartItems])

  function addToCart(product) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id,
      )

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        )
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: 1,
        },
      ]
    })

    setCartOpen(true)
  }

  function updateQuantity(productId, change) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId
            ? {
                ...item,
                quantity: item.quantity + change,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen overflow-x-clip bg-white text-black">
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <PromoBar />

          <Navbar
            cartCount={cartCount}
            onCartClick={() => setCartOpen(true)}
          />
        </div>

        <Routes>
          <Route
            path="/"
            element={<Navigate to="/women" replace />}
          />

          <Route
            path="/women"
            element={
              <WomenHome onAddToCart={addToCart} />
            }
          />

          <Route
            path="/women/new-in"
            element={
              <CategoryPage
                department="women"
                category="new-in"
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/women/clothing"
            element={
              <CategoryPage
                department="women"
                category="clothing"
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/women/dresses"
            element={
              <CategoryPage
                department="women"
                category="dresses"
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/women/sale"
            element={
              <CategoryPage
                department="women"
                category="sale"
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/kids"
            element={
              <KidsHome onAddToCart={addToCart} />
            }
          />

          <Route
            path="/kids/new-in"
            element={
              <CategoryPage
                department="kids"
                category="new-in"
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/kids/clothing"
            element={
              <CategoryPage
                department="kids"
                category="clothing"
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/kids/girls"
            element={
              <CategoryPage
                department="kids"
                category="girls"
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="/kids/boys"
            element={
              <CategoryPage
                department="kids"
                category="boys"
                onAddToCart={addToCart}
              />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/women" replace />}
          />
        </Routes>

        <Footer />

        <ShoppingCart
          open={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={updateQuantity}
        />
      </div>
    </BrowserRouter>
  )
}