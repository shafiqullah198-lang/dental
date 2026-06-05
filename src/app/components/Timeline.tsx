import { motion } from 'motion/react';
import { Calendar, Search, FileText, Wrench, Smile } from 'lucide-react';

export function Timeline() {
  const steps = [
    {
      icon: Calendar,
      title: 'Book Consultation',
      description: 'Schedule your free initial consultation with our specialists',
    },
    {
      icon: Search,
      title: 'Comprehensive Exam',
      description: '3D imaging and detailed assessment of your dental health',
    },
    {
      icon: FileText,
      title: 'Custom Treatment Plan',
      description: 'Personalized roadmap designed specifically for your goals',
    },
    {
      icon: Wrench,
      title: 'Treatment Phase',
      description: 'Expert care with state-of-the-art technology and techniques',
    },
    {
      icon: Smile,
      title: 'Reveal Your Smile',
      description: 'Enjoy your stunning new smile and ongoing care support',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#040d1a] to-[#071527]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-blue-900/50 border border-blue-700/50 rounded-full text-blue-300 text-sm mb-4">
            Treatment Process
          </div>
          <h2 className="text-5xl mb-4 bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
            Your Journey to a Perfect Smile
          </h2>
          <p className="text-xl text-blue-300/80 max-w-2xl mx-auto">
            A simple, transparent process designed around your comfort
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex items-center gap-8 mb-8">
                {/* Timeline line */}
                {index !== steps.length - 1 && (
                  <div className="absolute left-[31px] top-16 w-0.5 h-full bg-gradient-to-b from-blue-600/50 to-blue-900/20" />
                )}

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative z-10 flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20"
                >
                  <step.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <div className="flex-1 bg-white/5 rounded-2xl p-6 border border-blue-800/40 shadow-lg hover:shadow-xl hover:shadow-blue-900/20 hover:border-blue-600/40 transition-all duration-300 group hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm text-cyan-400 px-3 py-1 bg-blue-900/50 border border-blue-700/50 rounded-full">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="text-2xl text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-blue-300/80">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
