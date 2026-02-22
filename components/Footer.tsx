// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Bhasa Eco Village</h3>
            <p className="text-gray-400 mb-4">
              Premium real estate plots with modern amenities and easy payment options.
            </p>
            <p className="text-sm text-gray-500">
              Location: Joka Swaminarayan Temple
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-white transition-colors">
                  Facilities
                </a>
              </li>
              <li>
                <a href="#emi" className="hover:text-white transition-colors">
                  EMI Options
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: <a href="mailto:ecovillagejoka@gmail.com" className="hover:text-white transition-colors">ecovillagejoka@gmail.com</a></li>
              <li>Phone: <a href="tel:+918981413377" className="hover:text-white transition-colors">+91 89814 13377</a></li>
              <li>Address: Joka Swaminarayan Temple</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Bhasa Eco Village. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

