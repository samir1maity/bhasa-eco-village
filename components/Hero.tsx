// components/Hero.tsx
export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-20 md:pt-24">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80')] bg-cover bg-center opacity-20"></div>
      
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-primary mb-6">
            <span className="text-gradient">Premium Plots</span>
            <br />
            <span className="text-gray-900">at Joka Swaminarayan Temple</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
            Your dream home starts here. Premium real estate plots with modern amenities,
            easy EMI options, and instant registration facilities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a href="#pricing" className="btn-primary text-lg px-8 py-4">
              View Pricing
            </a>
            <a href="#contact" className="btn-secondary text-lg px-8 py-4">
              Book a Visit
            </a>
          </div>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="card text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">₹1,50,000+</div>
              <div className="text-gray-600">Starting Price</div>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">0%</div>
              <div className="text-gray-600">Interest EMI</div>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-gray-600">Security</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-primary-600"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

