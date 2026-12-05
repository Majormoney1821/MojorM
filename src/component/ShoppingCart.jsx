export default function ShoppingCart({
  open,
  items,
  onClose,
  onUpdateQuantity,
}) {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/50 transition ${
        open ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
      onClick={onClose}
    >
      <aside
        className={`ml-auto h-full w-full max-w-md overflow-y-auto bg-white p-6 transition-transform ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b pb-5">
          <h2 className="text-2xl font-bold">Your bag</h2>

          <button
            onClick={onClose}
            className="text-3xl"
            aria-label="Close shopping cart"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className="py-20 text-center text-gray-500">
            Your bag is currently empty.
          </p>
        ) : (
          <>
            <div>
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b py-5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-24 object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="text-sm font-medium">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm">
                      ${item.price.toFixed(2)}
                    </p>

                    <div className="mt-4 flex items-center gap-3">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, -1)
                        }
                        className="h-7 w-7 border"
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, 1)
                        }
                        className="h-7 w-7 border"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between py-6 text-lg font-bold">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <button className="w-full bg-black py-4 text-sm font-bold uppercase tracking-wide text-white">
              Checkout
            </button>
          </>
        )}
      </aside>
    </div>
  )
}