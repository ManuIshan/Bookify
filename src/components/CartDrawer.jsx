import { useCart } from "../context/CartContext"

export default function CartDrawer() {
  const {
    cart,
    open,
    setOpen,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart()

  if (!open) return null

  const total = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  )

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
      <div className="w-[90vw] max-w-[360px] bg-white p-6 flex flex-col">

        <h2 className="text-xl font-semibold mb-4">
          Cart
        </h2>

        {cart.length === 0 && (
          <p className="text-gray-500">
            Your cart is empty
          </p>
        )}

        <div className="flex-1 overflow-y-auto space-y-4">
          {cart.map((i) => (
            <div
              key={i.id}
              className="flex items-center gap-4 border-b pb-3"
            >
              <img
                src={i.image}
                alt={i.title}
                className="w-14 h-20 object-cover rounded"
              />

              <div className="flex-1">
                <p className="font-medium text-sm">
                  {i.title}
                </p>

                <p className="text-xs text-gray-500 mb-2">
                  ${i.price}.00
                </p>

                {/* QTY CONTROLS */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQty(i.id)}
                    className="w-7 h-7 border rounded"
                  >
                    −
                  </button>

                  <span className="text-sm font-medium">
                    {i.qty}
                  </span>

                  <button
                    onClick={() => increaseQty(i.id)}
                    className="w-7 h-7 border rounded"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(i.id)}
                className="text-red-500 text-xs"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div className="mt-4 border-t pt-4">
            <p className="font-semibold">
              Total: ${total}.00
            </p>
          </div>
        )}

        <button
          onClick={() => setOpen(false)}
          className="mt-4 w-full border py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  )
}
