// components/Pricing.tsx
export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h2 className="heading-secondary mb-4">
            <span className="text-gradient">Affordable Pricing</span>
          </h2>
          <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Premium plots at competitive prices with flexible payment options
          </p>
        </div>

        <div className="max-w-4xl mx-auto px-4">
          <div className="card bg-gradient-to-br from-primary-600 to-primary-700 text-white text-center p-6 md:p-8 lg:p-12">
            <div className="mb-4 md:mb-6">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2">₹1,50,000</div>
              <div className="text-lg md:text-xl text-primary-100">Starting From</div>
            </div>
            
            <p className="text-base md:text-lg text-primary-100 mb-6 md:mb-8">
              Now we are offering our plot starting from ₹1,50,000 onwards.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-6 md:mt-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Instant Registration</h3>
                <p className="text-sm md:text-base text-primary-100">
                  Pay 80% of total value and get instant registration. Remaining 20% can be paid in 24-month part-payment facility.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Easy EMI Options</h3>
                <p className="text-sm md:text-base text-primary-100">
                  Zero cost interest. Minimum 40% down payment. Remaining 60% payable in 36-month equal instalments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

