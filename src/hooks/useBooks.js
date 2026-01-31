import { useEffect, useState } from "react"
import { fetchBooks } from "../services/booksApi"

export default function useBooks(category, page) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetchBooks(category, page)
      .then(setBooks)
      .catch(() => setError("API limit reached. Please wait."))
      .finally(() => setLoading(false))
  }, [category, page])

  return { books, loading, error }
}
