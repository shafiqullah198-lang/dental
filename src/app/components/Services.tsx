import { motion } from 'motion/react';
import { Sparkles, Gem, Smile, Layers, AlignJustify, Wand2 } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Sparkles,
      title: 'Teeth Whitening',
      description: 'Professional whitening treatment for a brighter, more confident smile that lasts.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Gem,
      title: 'Veneers',
      description: 'Custom porcelain veneers designed to perfection for a natural, stunning appearance.',
      gradient: 'from-blue-600 to-blue-500',
    },
    {
      icon: Smile,
      title: 'Smile Makeover',
      description: 'Complete smile transformation combining multiple treatments for dramatic results.',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Layers,
      title: 'Dental Implants',
      description: 'Permanent, natural-looking tooth replacement using advanced implant technology.',
      gradient: 'from-blue-600 to-indigo-500',
    },
    {
      icon: AlignJustify,
      title: 'Orthodontics',
      description: 'Invisible aligners and modern braces for perfectly aligned teeth.',
      gradient: 'from-indigo-500 to-blue-500',
    },
    {
      icon: Wand2,
      title: 'Cosmetic Dentistry',
      description: 'Artistic dental procedures to enhance the beauty and function of your smile.',
      gradient: 'from-blue-500 to-cyan-400',
    },
  ];

  return (
    <section className="py-24 bg-[#040d1a] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#071527]/50 via-transparent to-[#071527]/50" />
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-900/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-blue-900/50 border border-blue-700/50 rounded-full text-blue-300 text-sm mb-4">
            Our Services
          </div>
          <h2 className="text-5xl mb-4 bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
            Premium Dental Solutions
          </h2>
          <p className="text-xl text-blue-300/80 max-w-2xl mx-auto">
            Comprehensive esthetic dental services tailored to your unique needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative h-full bg-white/5 rounded-3xl p-8 border border-blue-800/40 hover:border-blue-500/50 shadow-lg hover:shadow-2xl hover:shadow-blue-900/30 transition-all duration-500">
                {/* Glassmorphism overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/0 to-cyan-900/0 group-hover:from-blue-900/20 group-hover:to-cyan-900/10 rounded-3xl transition-all duration-500" />

                <div className="relative">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-blue-500/20`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl text-white mb-4">
                    {service.title}
                  </h3>

                  <p className="text-blue-300/80 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <button className="text-cyan-400 hover:text-cyan-300 flex items-center gap-2 group-hover:gap-3 transition-all">
                    Learn More
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
