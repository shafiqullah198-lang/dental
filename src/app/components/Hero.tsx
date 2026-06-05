import { useRef } from 'react';
import { motion } from 'motion/react';
import { Calendar, Sparkles, ChevronDown } from 'lucide-react';
import heroVideo from '../../imports/animate-it__4_.mp4';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const scrollToNext = () => {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#040d1a]">
      {/* Full-screen background video */}
      <video
        ref={videoRef}
        src={heroVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#040d1a]/75 via-[#071527]/65 to-[#040d1a]/75" />

      {/* Blue tint overlay */}
      <div className="absolute inset-0 bg-blue-950/30" />

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#040d1a] to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-24 pb-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-blue-400/30 backdrop-blur-md mb-8"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-blue-200 tracking-wide">Advanced Dental Esthetics Clinic</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-5xl sm:text-6xl lg:text-8xl mb-6 leading-tight bg-gradient-to-br from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent"
          >
            Transform Your Smile with Precision & Care
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-lg sm:text-xl text-blue-200/80 mb-10 leading-relaxed max-w-2xl mx-auto"
          >
            Experience world-class dental esthetics with cutting-edge technology and personalized care. Your perfect smile journey starts here.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
          >
            <button className="group relative px-9 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl overflow-hidden shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105">
              <span className="relative z-10 flex items-center gap-2 text-base">
                <Calendar className="w-5 h-5" />
                Book Appointment
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            <button className="px-9 py-4 bg-white/8 backdrop-blur-md text-white rounded-2xl border border-white/20 hover:border-cyan-400/50 hover:bg-white/15 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-base">
              Free Consultation
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-8 sm:gap-16"
          >
            {[
              { number: '15K+', label: 'Happy Patients' },
              { number: '98%', label: 'Satisfaction Rate' },
              { number: '20+', label: 'Years Experience' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl text-cyan-400 mb-1 tabular-nums">{stat.number}</div>
                <div className="text-sm text-blue-300/80 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-blue-400/60 hover:text-cyan-400 transition-colors group"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
