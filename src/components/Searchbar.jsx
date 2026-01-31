import { Search } from "lucide-react"

export default function Searchbar({ value, setValue }) {
  return (
    <div className="flex justify-center">
      <div className="relative w-full max-w-md">
        
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <Search size={18} />
        </span>

        <input
          type="text"
          placeholder="Search by title or author..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="
            w-85
            rounded-full
            bg-white
            pl-10 pr-4 py-3
            text-sm sm:text-base
            text-gray-800
            
            border border-gray-200
            outline-none
            transition
            focus:border-black-500
            focus:ring-2
            focus:ring-black/20
          "
        />
      </div>
    </div>
  )
}
