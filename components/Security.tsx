// components/Security.tsx
export default function Security() {
  return (
    <section id="security" className="section-padding bg-gray-900 text-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="heading-secondary mb-4 text-white">
              <span className="text-gradient bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                24×7 Security
              </span>
            </h2>
            <p className="text-xl text-gray-300">
              Your safety and security is our top priority
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="card bg-gray-800 border border-gray-700">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-3xl">🛡️</span>
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-bold mb-3">24×7 Security</h3>
                  <p className="text-sm md:text-base text-gray-300 mb-4">
                    Round-the-clock security personnel to ensure your safety and peace of mind.
                  </p>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center justify-center md:justify-start">
                      <span className="text-primary-400 mr-2">✓</span>
                      Trained security guards
                    </li>
                    <li className="flex items-center justify-center md:justify-start">
                      <span className="text-primary-400 mr-2">✓</span>
                      Regular patrols
                    </li>
                    <li className="flex items-center justify-center md:justify-start">
                      <span className="text-primary-400 mr-2">✓</span>
                      Access control
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="card bg-gray-800 border border-gray-700">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center">
                    <span className="text-3xl">📹</span>
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-xl md:text-2xl font-bold mb-3">CCTV Surveillance</h3>
                  <p className="text-sm md:text-base text-gray-300 mb-4">
                    Comprehensive CCTV coverage throughout the premises for enhanced security.
                  </p>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center justify-center md:justify-start">
                      <span className="text-accent-400 mr-2">✓</span>
                      High-resolution cameras
                    </li>
                    <li className="flex items-center justify-center md:justify-start">
                      <span className="text-accent-400 mr-2">✓</span>
                      Strategic placement
                    </li>
                    <li className="flex items-center justify-center md:justify-start">
                      <span className="text-accent-400 mr-2">✓</span>
                      Continuous monitoring
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-lg text-gray-300 mb-6">
              Experience peace of mind with our comprehensive security infrastructure
            </p>
            <a href="#contact" className="btn-primary bg-white text-gray-900 hover:bg-gray-100">
              Schedule a Visit
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

