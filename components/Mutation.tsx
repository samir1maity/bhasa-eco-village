// components/Mutation.tsx
export default function Mutation() {
  return (
    <section id="mutation" className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="heading-secondary mb-4">
              <span className="text-gradient">Mutation Facilities</span>
            </h2>
            <p className="text-xl text-gray-600">
              Quick and reliable mutation services for your peace of mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card text-center border-2 border-primary-200">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Instant Registration
              </h3>
              <p className="text-gray-600">
                Get your plot registered instantly without any delays
              </p>
            </div>

            <div className="card text-center border-2 border-accent-200">
              <div className="text-5xl mb-4">⏱️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                15 Days Completion
              </h3>
              <p className="text-gray-600">
                Mutation completed within 15 days of registration
              </p>
            </div>

            <div className="card text-center border-2 border-green-200">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                Available Facilities
              </h3>
              <p className="text-gray-600">
                Full mutation facilities available for all plots
              </p>
            </div>
          </div>

          <div className="mt-10 card bg-gradient-to-r from-primary-600 to-accent-600 text-white">
            <div className="text-center p-8">
              <h3 className="text-2xl font-bold mb-4">
                Hassle-Free Mutation Process
              </h3>
              <p className="text-lg text-white/90 mb-6">
                We handle all the paperwork and legal formalities for you. 
                Our expert team ensures a smooth and quick mutation process.
              </p>
              <a href="#contact" className="btn-secondary bg-white text-primary-600 hover:bg-primary-50">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

