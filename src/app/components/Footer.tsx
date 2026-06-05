import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#020810] via-[#040d1a] to-[#020810] text-white border-t border-blue-900/30">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="text-2xl mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Dental Esthetics
            </h3>
            <p className="text-blue-400/70 leading-relaxed mb-6">
              Premium dental care combining artistry and science to create beautiful, healthy smiles.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-blue-900/40 border border-blue-800/50 hover:bg-blue-800/60 hover:border-blue-600/60 flex items-center justify-center transition-all duration-300 hover:scale-110 text-blue-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Services', 'Our Team', 'Testimonials', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-blue-400/70 hover:text-cyan-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              {['Teeth Whitening', 'Veneers', 'Smile Makeover', 'Dental Implants', 'Orthodontics', 'Cosmetic Dentistry'].map((service) => (
                <li key={service}>
                  <a href="#" className="text-blue-400/70 hover:text-cyan-400 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-blue-400/70">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1 text-cyan-400" />
                <span>123 Dental Avenue<br />Medical District<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-blue-400/70">
                <Phone className="w-5 h-5 text-cyan-400" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-blue-400/70">
                <Mail className="w-5 h-5 text-cyan-400" />
                <span>info@dentalesthetics.com</span>
              </li>
              <li className="flex items-start gap-3 text-blue-400/70">
                <Clock className="w-5 h-5 flex-shrink-0 mt-1 text-cyan-400" />
                <span>Mon-Fri: 9AM - 6PM<br />Sat: 10AM - 4PM<br />Sun: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-blue-900/40 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-blue-500/60 text-sm">
            <p>&copy; 2026 Dental Esthetics. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
