import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Users, Star, Smile } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function CountUp({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (countRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            gsap.to({ val: 0 }, {
              val: end,
              duration,
              ease: 'power2.out',
              onUpdate: function() {
                setCount(Math.floor(this.targets()[0].val));
              },
            });
            observer.disconnect();
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(countRef.current);
      return () => observer.disconnect();
    }
  }, [end, duration]);

  return <div ref={countRef}>{count.toLocaleString()}</div>;
}

export function Statistics() {
  const stats = [
    { icon: Users, number: 15000, suffix: '+', label: 'Happy Patients' },
    { icon: Star, number: 98, suffix: '%', label: 'Satisfaction Rate' },
    { icon: Award, number: 25, suffix: '+', label: 'Awards Won' },
    { icon: Smile, number: 50000, suffix: '+', label: 'Smiles Created' },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-[#071527] via-[#0a1d35] to-[#071527] relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #60a5fa 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl text-white mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-xl text-blue-300">
            Our numbers speak for themselves
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="group relative bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-blue-700/30 hover:border-cyan-500/40 hover:bg-white/10 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-cyan-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/30 to-cyan-600/30 border border-blue-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-8 h-8 text-cyan-400" />
                </div>

                <div className="text-5xl text-white mb-2 flex items-start">
                  <CountUp end={stat.number} />
                  <span>{stat.suffix}</span>
                </div>

                <div className="text-blue-300">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
