const cats = ["", "Fiction", "Drama", "Pets", "Psychology"]

export default function CategoryFilter({ active, setActive }) {
  return (
    <div className="w-full px-2 overflow-x-hidden">
      <div className="grid grid-cols-4 gap-2">
        {cats.map((c, index) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`
              h-10
              px-2
              rounded-lg
              text-sm
              font-medium
              border
              transition
              ${
                index === 4
                  ? "col-span-4 justify-self-center w-[120px]"
                  : "w-full"
              }
              ${
                active === c
                  ? "bg-[rgb(3,46,94)] text-white border-[rgb(3,46,94)]"
                  : "bg-white text-[rgb(3,46,94)] border-[rgb(229,231,235)]"
              }
            `}
          >
            {c || "All"}
          </button>
        ))}
      </div>
    </div>
  )
}
