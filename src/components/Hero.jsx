export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f6f9fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-24 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

        <div className="text-center lg:text-left">
          
          <div className="flex items-center justify-center lg:justify-start gap-3 text-[rgb(3,46,94)] font-medium mb-4">
            <span className="w-8 h-[2px] bg-[rgb(3,46,94)]"></span>
            <span className="text-sm sm:text-xl">
              Sale Up To 25% Off
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
            Peak Books <br />
            To Make 2026 <br />
            <span className="block">A Great Year</span>
          </h1>

          <div className="flex justify-center lg:justify-start">
            <button
              className="
                mt-4
                inline-flex
                items-center
                justify-center
                rounded-xl
                bg-[rgb(3,46,94)]
                px-8
                py-3
                text-white
                font-semibold
                transition
                w-40
                text-xl
                hover:bg-[rgba(3,46,94,0.9)]
              "
            >
              Shop Now
            </button>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-[rgba(3,46,94,0.25)] rounded-full blur-2xl"></div>

          <img
            src="/heroimg.png"
            alt="Hero Book"
            className="relative w-56 sm:w-64 lg:w-[420px] object-contain"
          />
        </div>
      </div>
    </section>
  )
}
