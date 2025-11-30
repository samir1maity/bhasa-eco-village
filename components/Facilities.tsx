// components/Facilities.tsx
'use client'

export default function Facilities() {
  const basicDevelopments = [
    { name: 'Electric Line', icon: '⚡', color: 'from-yellow-400 to-yellow-600' },
    { name: 'Water Line', icon: '💧', color: 'from-blue-400 to-blue-600' },
    { name: 'Drainage System', icon: '🚰', color: 'from-cyan-400 to-cyan-600' },
    { name: 'Road Development', icon: '🛣️', color: 'from-gray-400 to-gray-600' },
    { name: 'Land Filling', icon: '🏗️', color: 'from-orange-400 to-orange-600' },
  ]

  const modernAmenities = [
    { name: 'Lake', icon: '🏞️', description: 'Beautiful lake for serene living', color: 'from-blue-500 to-cyan-500' },
    { name: 'Park', icon: '🌳', description: 'Lush green parks for relaxation', color: 'from-green-500 to-emerald-500' },
    { name: 'Playground', icon: '⚽', description: 'Dedicated playground for children', color: 'from-purple-500 to-pink-500' },
    { name: 'Community Hall', icon: '🏛️', description: 'Spacious community hall for events', color: 'from-indigo-500 to-blue-500' },
  ]

  return (
    <section id="facilities" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h2 className="heading-secondary mb-4">
            <span className="text-gradient">World-Class Facilities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Modern infrastructure and amenities for a premium living experience
          </p>
        </div>

        {/* Basic Developments */}
        <div className="mb-12">
          <h3 className="heading-tertiary text-center mb-8 text-gray-800">
            Basic Developments
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
            {basicDevelopments.map((item, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 text-center overflow-hidden transform hover:scale-105 hover:-translate-y-2"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* Icon Container */}
                <div className="relative z-10 mb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${item.color} text-white text-4xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    {item.icon}
                  </div>
                </div>
                
                {/* Content */}
                <h4 className="relative z-10 font-semibold text-gray-800 text-sm md:text-base group-hover:text-primary-600 transition-colors duration-300">
                  {item.name}
                </h4>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Modern Amenities */}
        <div>
          <h3 className="heading-tertiary text-center mb-8 text-gray-800">
            Modern Amenities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modernAmenities.map((item, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 overflow-hidden transform hover:scale-105 hover:-translate-y-2"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.15}s both`,
                }}
              >
                {/* Gradient Border Effect */}
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                
                {/* Icon Container with Gradient */}
                <div className="relative z-10 mb-6 flex justify-center">
                  <div className={`relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} text-white text-4xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-xl`}>
                    {item.icon}
                    <div className="absolute inset-0 rounded-2xl bg-white/20 blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <h4 className="font-bold text-gray-800 mb-3 text-center text-lg group-hover:text-primary-600 transition-colors duration-300">
                    {item.name}
                  </h4>
                  <p className="text-gray-600 text-sm text-center leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
                
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} transform rotate-45 scale-150`}></div>
                </div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

