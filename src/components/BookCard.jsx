import { useCart } from "../context/CartContext"
import StarRating from "./StarRating"
import { useMemo } from "react"

const getStableNumber = (id, min, max) => {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash)
  }
  const range = max - min + 1
  return min + (Math.abs(hash) % range)
}

export default function BookCard({ book }) {
  const { addToCart } = useCart()
  const info = book.volumeInfo

  const price = useMemo(() => {
    return (
      book.saleInfo?.listPrice?.amount ||
      getStableNumber(book.id, 20, 30)
    )
  }, [book.id, book.saleInfo])

  const rating = useMemo(() => {
    return (
      Math.min(
        info.averageRating || getStableNumber(book.id, 3, 5),
        5
      )
    )
  }, [book.id, info.averageRating])

  return (
    <div className="flex flex-col items-center bg-white p-4">
      <img
        src={
          info.imageLinks?.thumbnail ||
          "https://via.placeholder.com/200x300"
        }
        alt={info.title}
        className="h-[260px] max-w-full object-contain shadow-md mb-4"
      />

      <p className="text-sm text-gray-500">
        {info.authors?.[0] || "Unknown Author"}
      </p>

      <h3 className="text-sm font-semibold text-[rgb(3,46,94)] text-center mb-2">
        {info.title}
      </h3>

      <p className="text-lg font-semibold text-gray-800">
        ${price}.00 USD
      </p>

      <div className="my-2">
        <StarRating rating={rating} />
      </div>

      <button
        onClick={() =>
          addToCart({
            id: book.id,
            title: info.title,
            price,
            image: info.imageLinks?.thumbnail,
          })
        }
        className="
          mt-3
          px-6
          py-2
          rounded-lg
          border
          border-[rgb(3,46,94)]
          text-[rgb(3,46,94)]
          font-medium
          transition
          hover:bg-[rgb(3,46,94)]
          hover:text-white
          w-60
          sm:w-full
        "
      >
        Add to Cart
      </button>
    </div>
  )
}
