import { useState, useMemo, useEffect } from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Searchbar from "../components/Searchbar"
import CategoryFilter from "../components/CategoryFilter"
import BookCard from "../components/BookCard"
import Pagination from "../components/Pagination"
import Loader from "../components/Loader"
import useBooks from "../hooks/useBooks"
import Footer from "../components/Footer"
import TopSales from "../components/TopSales"

export default function Home() {
  const [category, setCategory] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(0)

  const { books, loading, error } = useBooks(category, page)

  useEffect(() => {
    setPage(0)
  }, [category])

  const filtered = useMemo(() => {
    return books.filter((b) => {
      const v = b.volumeInfo
      return (
        v.title?.toLowerCase().includes(search.toLowerCase()) ||
        v.authors?.join(" ").toLowerCase().includes(search.toLowerCase())
      )
    })
  }, [books, search])

  return (
    <>
      <Navbar />
      <Hero />

      <div className="p-4 max-w-7xl mx-auto space-y-6">
        <Searchbar value={search} setValue={setSearch} />

        <CategoryFilter active={category} setActive={setCategory} />

        {error && (
          <p className="text-center text-red-500">
            {error}
          </p>
        )}

        <div className="relative">
          {loading && <Loader />}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <p className="text-4xl mb-2">📚</p>
              <p className="text-lg font-medium">
                No books found
              </p>
              <p className="text-sm mt-2">
                Try a different title or author
              </p>
            </div>
          )}

          {!loading && filtered.length > 0 && (
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 transition-opacity duration-300`}
            >
              {filtered.map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          )}
        </div>

        <Pagination
          page={page}
          setPage={setPage}
          loading={loading}
          
        />
        <TopSales/>
      </div>
              <Footer/>

    </>
  )
}
