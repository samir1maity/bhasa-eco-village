// components/ContactForm.tsx
'use client'

export default function ContactForm() {
  const features = [
    'Instant registration facilities',
    'Zero interest EMI options',
    'Quick mutation process',
    '24×7 security with CCTV',
    'Modern amenities',
  ]

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-gray-50 via-white to-primary-50">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="heading-secondary mb-4">
              <span className="text-gradient">Contact Us</span>
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Get in touch with us to learn more about our plots and schedule a visit
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            {/* Location Card */}
            <div 
              className="group relative bg-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-4 md:p-6 lg:p-8 overflow-hidden"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.1s both' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <span className="text-2xl md:text-3xl">📍</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 md:mb-3 group-hover:text-primary-600 transition-colors">
                  Location
                </h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Joka Swaminarayan Temple
                </p>
              </div>
            </div>

            {/* Phone Card - Highlighted */}
            <div 
              className="group relative bg-gradient-to-br from-primary-600 via-primary-500 to-accent-600 rounded-xl md:rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 p-4 md:p-6 lg:p-8 overflow-hidden lg:col-span-1"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.2s both' }}
            >
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-white">
                <div className="w-14 h-14 md:w-20 md:h-20 bg-white/20 backdrop-blur-md rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-xl border border-white/30">
                  <span className="text-3xl md:text-4xl">📞</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Phone</h3>
                <a 
                  href="tel:+918981413377" 
                  className="text-2xl md:text-3xl lg:text-4xl font-bold text-white hover:text-primary-100 transition-colors block mb-2 break-all"
                >
                  +91 89814 13377
                </a>
                <p className="text-white/80 text-xs md:text-sm">Call us anytime</p>
              </div>
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-white/5 rounded-full -mr-12 md:-mr-16 -mt-12 md:-mt-16"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 md:w-24 md:h-24 bg-white/5 rounded-full -ml-8 md:-ml-12 -mb-8 md:-mb-12"></div>
            </div>

            {/* Email Card */}
            <div 
              className="group relative bg-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-4 md:p-6 lg:p-8 overflow-hidden"
              style={{ animation: 'fadeInUp 0.6s ease-out 0.3s both' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <span className="text-2xl md:text-3xl">✉️</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 md:mb-3 group-hover:text-accent-600 transition-colors">
                  Email
                </h3>
                <a 
                  href="mailto:ecovillagejoka@gmail.com" 
                  className="text-sm md:text-base text-gray-600 hover:text-accent-600 transition-colors break-all"
                >
                  ecovillagejoka@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div 
            className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-accent-600 rounded-xl md:rounded-2xl shadow-2xl p-4 md:p-6 lg:p-8 overflow-hidden"
            style={{ animation: 'fadeInUp 0.6s ease-out 0.4s both' }}
          >
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0" style={{
                backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)'
              }}></div>
            </div>
            <div className="relative z-10">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6 text-center">Why Choose Us?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
                {features.map((item, index) => {
                  const delay = 0.5 + index * 0.1
                  return (
                    <div
                      key={index}
                      className="bg-white/10 backdrop-blur-md rounded-lg p-3 md:p-4 border border-white/20 hover:bg-white/20 transition-all duration-300"
                      style={{ animation: `fadeInUp 0.6s ease-out ${delay}s both` }}
                    >
                      <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-white/20 rounded-full mb-2 md:mb-3 mx-auto">
                        <span className="text-lg md:text-xl text-white">✓</span>
                      </div>
                      <p className="text-white text-center text-xs md:text-sm font-medium leading-snug">
                        {item}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="absolute top-0 right-0 w-24 h-24 md:w-48 md:h-48 bg-white/5 rounded-full -mr-12 md:-mr-24 -mt-12 md:-mt-24"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 md:w-32 md:h-32 bg-white/5 rounded-full -ml-8 md:-ml-16 -mb-8 md:-mb-16"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
