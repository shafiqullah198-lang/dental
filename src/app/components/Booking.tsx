import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Phone, Mail } from 'lucide-react';

export function Booking() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#071527] via-[#0d1e3a] to-[#071b38] relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #60a5fa 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Glow effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-2 bg-blue-900/50 border border-blue-700/50 backdrop-blur-sm rounded-full text-blue-300 text-sm mb-6">
              Book Appointment
            </div>

            <h2 className="text-5xl text-white mb-6">
              Ready to Transform Your Smile?
            </h2>

            <p className="text-xl text-blue-300 mb-8">
              Schedule your free consultation today and take the first step towards your dream smile.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Clock, text: 'Flexible scheduling options' },
                { icon: MapPin, text: 'Convenient downtown location' },
                { icon: Calendar, text: 'Same-day appointments available' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 text-white"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-900/60 border border-blue-700/50 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <span className="text-blue-200">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-blue-300">
                <Phone className="w-5 h-5 text-cyan-400" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-blue-300">
                <Mail className="w-5 h-5 text-cyan-400" />
                <span>info@dentalesthetics.com</span>
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-blue-700/30 shadow-xl shadow-blue-900/20"
          >
            <form className="space-y-6">
              <div>
                <label className="block text-blue-200 text-sm mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-blue-700/40 text-white placeholder-blue-400/50 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-blue-200 text-sm mb-2">Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-blue-700/40 text-white placeholder-blue-400/50 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-blue-200 text-sm mb-2">Phone</label>
                <input
                  type="tel"
                  placeholder="(555) 123-4567"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-blue-700/40 text-white placeholder-blue-400/50 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-blue-200 text-sm mb-2">Service of Interest</label>
                <select className="w-full px-4 py-3 rounded-xl bg-[#0a1628] border border-blue-700/40 text-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all">
                  <option>Teeth Whitening</option>
                  <option>Veneers</option>
                  <option>Smile Makeover</option>
                  <option>Dental Implants</option>
                  <option>Orthodontics</option>
                  <option>Cosmetic Dentistry</option>
                </select>
              </div>

              <div>
                <label className="block text-blue-200 text-sm mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your smile goals..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-blue-700/40 text-white placeholder-blue-400/50 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Book Free Consultation
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
