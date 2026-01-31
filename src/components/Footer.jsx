import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react"
import StarRating from "./StarRating"

const BRAND = "rgb(3,46,94)"

export default function Footer() {
  return (
    <footer className="w-full bg-[rgb(3,46,94)] text-white">

      <div className="flex items-center justify-center gap-3 pt-12 pb-10">
        <svg width="44" height="44" viewBox="0 0 24 24">
          <rect width="24" height="24" rx="6" fill="white" />
          <path d="M7 6h7a3 3 0 010 6H7V6z" fill={BRAND} />
          <path d="M7 12h8a3 3 0 010 6H7v-6z" fill={BRAND} />
        </svg>

        <span className="text-3xl font-bold tracking-wide">
          Bookify
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

        <div className="text-center sm:text-left">
          <h3 className="text-lg font-semibold mb-4">
            Contact
          </h3>

          <p className="text-sm text-white/80 leading-relaxed">
            3rd Floor, Lulu Cyber Park <br />
            Infopark, Kochi <br />
            Kerala, India
          </p>

          <p className="mt-4 text-sm text-white/80">
            info@bokify.com <br />
            +91 98765 43210
          </p>

          <div className="flex justify-center sm:justify-start gap-4 mt-6">
            {[Facebook, Twitter, Instagram, Linkedin].map(
              (Icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
                >
                  <Icon size={18} />
                </button>
              )
            )}
          </div>
        </div>

        <div className="text-center sm:text-left">
          <h3 className="text-lg font-semibold mb-4">
            Demo
          </h3>

          <ul className="space-y-3 text-sm text-white/80">
            <li className="hover:text-white cursor-pointer">Demo 1</li>
            <li className="hover:text-white cursor-pointer">Demo 2</li>
          </ul>
        </div>

        <div className="text-center sm:text-left">
          <h3 className="text-lg font-semibold mb-4">
            Demo
          </h3>

          <ul className="space-y-3 text-sm text-white/80">
            <li className="hover:text-white cursor-pointer">Demo 1</li>
            <li className="hover:text-white cursor-pointer">Demo 2</li>
          </ul>
        </div>

        <div className="text-center sm:text-left">
          <h3 className="text-lg font-semibold mb-6">
            Best sellers
          </h3>

          <div className="space-y-6">

            <div className="flex gap-4 justify-center sm:justify-start">
              <img
                src="/book1.png"
                alt="Soldier by Olivia Wilson"
                className="w-14 h-20 object-cover rounded"
              />

              <div className="text-left">
                <StarRating rating={5} />
                <p className="text-sm font-medium mt-1">
                  Soldier by Olivia Wilson
                </p>
                <p className="text-sm text-white/70">
                  $29.00 USD
                </p>
              </div>
            </div>

            <div className="flex gap-4 justify-center sm:justify-start">
              <img
                src="/book2.png"
                alt="Echoes of your soul"
                className="w-14 h-20 object-cover rounded"
              />

              <div className="text-left">
                <StarRating rating={4} />
                <p className="text-sm font-medium mt-1">
                  Echoes of your soul
                </p>
                <p className="text-sm text-white/70">
                  $32.00 USD
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Bokify. All rights reserved.
      </div>
    </footer>
  )
}
