// components/EMI.tsx
export default function EMI() {
  return (
    <section id="emi" className="section-padding bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="heading-secondary mb-4">
              <span className="text-gradient">Easy EMI Facilities</span>
            </h2>
            <p className="text-base md:text-xl text-gray-600 px-4">
              Zero interest EMI options to make your dream plot affordable
            </p>
          </div>

          <div className="card bg-white mb-8 mx-4 md:mx-0">
            <div className="text-center mb-6 md:mb-8">
              <div className="inline-block bg-green-100 text-green-800 px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold mb-3 md:mb-4">
                Zero Cost Interest
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
                Flexible Payment Options
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="bg-primary-50 rounded-lg p-4 md:p-6">
                <div className="text-2xl md:text-3xl font-bold text-primary-600 mb-2">40%</div>
                <div className="text-sm md:text-base text-gray-700 font-semibold mb-2">Minimum Down Payment</div>
                <p className="text-xs md:text-sm text-gray-600">
                  Pay just 40% upfront to secure your plot
                </p>
              </div>

              <div className="bg-accent-50 rounded-lg p-4 md:p-6">
                <div className="text-2xl md:text-3xl font-bold text-accent-600 mb-2">36 Months</div>
                <div className="text-sm md:text-base text-gray-700 font-semibold mb-2">Equal Instalments</div>
                <p className="text-xs md:text-sm text-gray-600">
                  Remaining 60% payable in 36 equal monthly instalments
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

