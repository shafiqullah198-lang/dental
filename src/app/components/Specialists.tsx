import { motion } from 'motion/react';
import { Award, GraduationCap, Star } from 'lucide-react';

export function Specialists() {
  const specialists = [
    {
      name: 'Dr. Sarah Anderson',
      title: 'Chief Cosmetic Dentist',
      specialization: 'Cosmetic & Restorative Dentistry',
      experience: '15+ Years',
      image: 'https://images.unsplash.com/photo-1603654983938-a3ac86145bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      credentials: ['DDS', 'MSc', 'AACD'],
    },
    {
      name: 'Dr. Michael Chen',
      title: 'Orthodontic Specialist',
      specialization: 'Orthodontics & Aligners',
      experience: '12+ Years',
      image: 'https://images.unsplash.com/photo-1650803075918-efbee311735d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      credentials: ['DMD', 'MSD', 'ABO'],
    },
    {
      name: 'Dr. Emily Rodriguez',
      title: 'Implant Director',
      specialization: 'Dental Implants & Prosthodontics',
      experience: '18+ Years',
      image: 'https://images.unsplash.com/photo-1603654983938-a3ac86145bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      credentials: ['DDS', 'PhD', 'ABOP'],
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#071527] to-[#040d1a]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-blue-900/50 border border-blue-700/50 rounded-full text-blue-300 text-sm mb-4">
            Expert Team
          </div>
          <h2 className="text-5xl mb-4 bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
            Meet Our Specialists
          </h2>
          <p className="text-xl text-blue-300/80 max-w-2xl mx-auto">
            World-class professionals dedicated to your perfect smile
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialists.map((specialist, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative bg-white/5 rounded-3xl overflow-hidden border border-blue-800/40 shadow-lg hover:shadow-2xl hover:shadow-blue-900/30 hover:border-blue-600/40 transition-all duration-500">
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={specialist.image}
                    alt={specialist.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040d1a]/90 via-[#040d1a]/30 to-transparent" />

                  {/* Floating badge */}
                  <div className="absolute top-4 right-4 bg-[#040d1a]/80 backdrop-blur-sm border border-blue-700/50 rounded-full px-4 py-2 flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-white">5.0</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl text-white mb-2">
                    {specialist.name}
                  </h3>

                  <div className="text-cyan-400 mb-4">
                    {specialist.title}
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-blue-300">
                      <Award className="w-5 h-5 text-blue-400" />
                      <span className="text-sm">{specialist.specialization}</span>
                    </div>

                    <div className="flex items-center gap-3 text-blue-300">
                      <GraduationCap className="w-5 h-5 text-blue-400" />
                      <span className="text-sm">{specialist.experience}</span>
                    </div>
                  </div>

                  {/* Credentials */}
                  <div className="flex flex-wrap gap-2">
                    {specialist.credentials.map((cred, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-blue-900/50 border border-blue-700/50 text-blue-300 rounded-full text-xs"
                      >
                        {cred}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
