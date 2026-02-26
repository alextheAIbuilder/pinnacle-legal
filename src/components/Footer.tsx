export default function Footer() {
  return (
    <footer className="bg-navy-900 text-gray-400 border-t border-navy-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center text-white font-bold text-sm">P</div>
              <span className="text-white font-semibold text-lg">Pinnacle Legal</span>
            </div>
            <p className="text-sm">Trusted legal counsel serving individuals and businesses with integrity and dedication since 1998.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Practice Areas</h4>
            <ul className="space-y-2 text-sm">
              <li>Corporate Law</li><li>Litigation</li><li>Estate Planning</li><li>Real Estate</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#team" className="hover:text-gold-400 transition-colors">Our Team</a></li>
              <li><a href="#testimonials" className="hover:text-gold-400 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>123 Legal Plaza, Suite 400</li>
              <li>New York, NY 10001</li>
              <li>(212) 555-0190</li>
              <li>info@pinnaclelegal.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-navy-700 mt-10 pt-8 text-sm text-center">
          © {new Date().getFullYear()} Pinnacle Legal Group. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
