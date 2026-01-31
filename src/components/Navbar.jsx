import { useState } from "react"
import { ShoppingCart, User, Menu, X, Search } from "lucide-react"
import { useCart } from "../context/CartContext"

const BRAND = "rgb(3,46,94)"

export default function Navbar() {
  const { cart, setOpen } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <svg width="32" height="32" viewBox="0 0 24 24">
              <rect width="24" height="24" rx="6" fill={BRAND} />
              <path d="M7 6h7a3 3 0 010 6H7V6z" fill="white" />
              <path d="M7 12h8a3 3 0 010 6H7v-6z" fill="white" />
            </svg>

            <span className="text-2xl font-semibold text-[rgb(3,46,94)]">
              Bokify
            </span>
          </div>

          <div className="hidden md:flex gap-8 font-medium text-[rgb(3,46,94)]">
            <a href="/" className="hover:opacity-80">Home</a>
            <a href="/shop" className="hover:opacity-80">Shop</a>
            <a href="/blog" className="hover:opacity-80">Blog</a>
            <a href="/page" className="hover:opacity-80">Page</a>
            <a href="/contact" className="hover:opacity-80">Contact</a>
          </div>
          <div className="flex items-center gap-4 text-[rgb(3,46,94)]">
            <button className="hidden md:block">
              <User />
            </button>

            <button
              onClick={() => setOpen(true)}
              className="relative"
            >
              <ShoppingCart />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[rgb(3,46,94)] text-white text-xs px-2 rounded-full">
                  {cart.length}
                </span>
              )}
            </button>

            <button
              className="md:hidden"
              onClick={() => setMenuOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <div className="absolute left-0 top-0 h-full w-[280px] bg-[#f6f9fc] p-6 flex flex-col">

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <svg width="30" height="30" viewBox="0 0 24 24">
                  <rect width="24" height="24" rx="6" fill={BRAND} />
                  <path d="M7 6h7a3 3 0 010 6H7V6z" fill="white" />
                  <path d="M7 12h8a3 3 0 010 6H7v-6z" fill="white" />
                </svg>
                <span className="text-xl font-semibold text-[rgb(3,46,94)]">
                  Bokify
                </span>
              </div>

              <button
                onClick={() => setMenuOpen(false)}
                className="text-[rgb(3,46,94)]"
              >
                <X />
              </button>
            </div>

            <div className="relative mb-8">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(3,46,94)]/60"
              />
              <input
                type="text"
                placeholder="Search"
                className="
                  w-full
                  rounded-full
                  pl-10 pr-4 py-2
                  bg-white
                  border border-[rgb(3,46,94)]/20
                  text-sm
                  outline-none
                  focus:border-[rgb(3,46,94)]
                  focus:ring-2
                  focus:ring-[rgb(3,46,94)]/20
                "
              />
            </div>

            <nav className="flex flex-col gap-5 text-[rgb(3,46,94)] font-medium text-base">
              <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="/shop" onClick={() => setMenuOpen(false)}>Shop</a>
              <a href="/blog" onClick={() => setMenuOpen(false)}>Blog</a>
              <a href="/page" onClick={() => setMenuOpen(false)}>Page</a>
              <a href="/contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </nav>

            <div className="mt-auto pt-6 border-t border-[rgb(3,46,94)]/20">
              <button className="flex items-center gap-2 text-[rgb(3,46,94)]">
                <User />
                <span>User Account</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
