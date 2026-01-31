export default function Pagination({ page, setPage }) {
  return (
    <div className="flex items-center justify-center gap-3 mt-10">
      
      <button
        disabled={page === 0}
        onClick={() => setPage((p) => p - 1)}
        className="
          px-4 py-2
          rounded-lg
          border
          border-[rgb(3,46,94)]
          text-[rgb(3,46,94)]
          font-medium
          transition
          hover:bg-[rgb(3,46,94)]
          hover:text-white
          disabled:opacity-40
          disabled:cursor-not-allowed
          disabled:hover:bg-transparent
          disabled:hover:text-[rgb(3,46,94)]
        "
      >
        ← Prev
      </button>

      <span className="px-4 py-2 rounded-lg bg-gray-100 text-sm font-medium">
        Page <span className="font-semibold">{page + 1}</span>
      </span>

      <button
        onClick={() => setPage((p) => p + 1)}
        className="
          px-4 py-2
          rounded-lg
          border
          border-[rgb(3,46,94)]
          text-[rgb(3,46,94)]
          font-medium
          transition
          hover:bg-[rgb(3,46,94)]
          hover:text-white
        "
      >
        Next →
      </button>
    </div>
  )
}
