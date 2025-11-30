// components/Registration.tsx
export default function Registration() {
  return (
    <section id="registration" className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="heading-secondary mb-4">
              <span className="text-gradient">Instant Registration</span>
            </h2>
            <p className="text-base md:text-xl text-gray-600 px-4">
              Quick and hassle-free registration process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8 px-4 md:px-0">
            <div className="card border-2 border-primary-200 p-4 md:p-6">
              <div className="flex items-start space-x-3 md:space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-xl md:text-2xl">📋</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 md:mb-3">
                    Instant Registration Facilities
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 mb-2 md:mb-4">
                    Get your plot registered instantly with our streamlined process.
                  </p>
                </div>
              </div>
            </div>

            <div className="card border-2 border-accent-200 p-4 md:p-6">
              <div className="flex items-start space-x-3 md:space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-accent-100 rounded-full flex items-center justify-center">
                    <span className="text-xl md:text-2xl">💳</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 md:mb-3">
                    Flexible Payment Plan
                  </h3>
                  <ul className="text-sm md:text-base text-gray-600 space-y-1 md:space-y-2">
                    <li>• Pay 80% of total value → Get instant registration</li>
                    <li>• Remaining 20% payable in 24-month part-payment facility</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

