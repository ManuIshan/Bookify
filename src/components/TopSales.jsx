export default function TopSales() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-[rgb(3,46,94)]">
            Top Sales This Week
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-500 text-lg leading-relaxed">
            This week's top bargains revealed! Hurry, limited stock.
            Revamp your shopping experience with unbeatable deals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start">
            <img
              src="/im1.jpg"
              alt="Soldier by Olivia Wilson"
              className="w-[280px] h-auto shadow-xl"
            />

            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-semibold text-[rgb(3,46,94)]">
                Soldier by olivia wilson
              </h3>

              <p className="text-3xl font-bold text-gray-900 mt-2">
                $ 29.00 USD
              </p>

              <p className="mt-6 text-gray-600 leading-relaxed max-w-sm">
                Olivia Soldier A heroic journey of sacrifice and resilience.
                Unforgettable war narrative.
              </p>

              <div className="flex items-center justify-center lg:justify-start gap-2 mt-6 text-[rgb(3,46,94)] font-medium">
                <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm">
                  ✓
                </span>
                Soldier by olivia wilson
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start">
            <img
              src="/im2.jpg"
              alt="Echoes of your soul"
              className="w-[280px] h-auto shadow-xl"
            />

            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-semibold text-[rgb(3,46,94)]">
                Echoes of your soul
              </h3>

              <p className="text-3xl font-bold text-gray-900 mt-2">
                $ 32.00 USD
              </p>

              <p className="mt-6 text-gray-600 leading-relaxed max-w-sm">
                Echoes soul melody in prose. Poetry's reflection of emotions.
                Dive into Echoes of Your Soul.
              </p>

              <div className="flex items-center justify-center lg:justify-start gap-2 mt-6 text-[rgb(3,46,94)] font-medium">
                <span className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm">
                  ✓
                </span>
                Echoes of your soul
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
