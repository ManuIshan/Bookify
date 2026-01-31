import axios from "axios"

const BASE_URL = "https://www.googleapis.com/books/v1/volumes"
const API_KEY = "AIzaSyAZeCJXokas2EqiZyXEQIU_zSgIKl4qkl0"
const MAX_RESULTS = 12

const categories = ["Fiction", "Drama", "Pets", "Psychology", "Humor"]

export const fetchBooks = async (category, page) => {
  const activeCategory =
    category || categories[page % categories.length]

  const res = await axios.get(BASE_URL, {
    params: {
      q: `subject:${activeCategory}`,
      maxResults: MAX_RESULTS,
      startIndex: page * MAX_RESULTS,
      key: API_KEY,
    },
  })

  return res.data.items || []
}
