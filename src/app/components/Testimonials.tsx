import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      name: 'Jessica Thompson',
      role: 'Marketing Executive',
      text: 'The team transformed my smile beyond my expectations. The attention to detail and care throughout the process was exceptional. I finally have the confidence I always wanted!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1603654983938-a3ac86145bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    },
    {
      name: 'David Martinez',
      role: 'Business Owner',
      text: 'Professional, painless, and absolutely worth it. My dental implants look and feel completely natural. The staff made the entire experience comfortable and stress-free.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1650803075918-efbee311735d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    },
    {
      name: 'Rachel Kim',
      role: 'Teacher',
      text: 'Best decision ever! The invisible aligners were perfect for my lifestyle. Dr. Anderson and her team were amazing throughout my entire treatment journey.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1603654983938-a3ac86145bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    },
    {
      name: 'Michael Foster',
      role: 'Sales Director',
      text: 'Outstanding service and results! My veneers look incredibly natural. The entire team is professional, friendly, and truly cares about their patients.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1650803075918-efbee311735d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    },
    {
      name: 'Sophie Anderson',
      role: 'Architect',
      text: 'The teeth whitening treatment exceeded all my expectations. Quick, painless, and the results are stunning. I get compliments on my smile every day!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1603654983938-a3ac86145bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
    },
  ];

  useEffect(() => {
    if (scrollRef.current) {
      const scrollWidth = scrollRef.current.scrollWidth;
      const containerWidth = scrollRef.current.offsetWidth;

      gsap.to(scrollRef.current, {
        x: -(scrollWidth - containerWidth),
        duration: 30,
        ease: 'none',
        repeat: -1,
      });
    }
  }, []);

  return (
    <section className="py-24 bg-[#040d1a] overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block px-4 py-2 bg-blue-900/50 border border-blue-700/50 rounded-full text-blue-300 text-sm mb-4">
            Testimonials
          </div>
          <h2 className="text-5xl mb-4 bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
            What Our Patients Say
          </h2>
          <p className="text-xl text-blue-300/80 max-w-2xl mx-auto">
            Real stories from real patients who transformed their smiles
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <div className="overflow-hidden">
          <div ref={scrollRef} className="flex gap-6 px-6">
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-[400px]"
              >
                <div className="bg-white/5 rounded-3xl p-8 border border-blue-800/40 shadow-lg hover:shadow-xl hover:shadow-blue-900/20 hover:border-blue-600/40 transition-all duration-300 h-full">
                  <Quote className="w-12 h-12 text-cyan-500 mb-6 opacity-50" />

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  <p className="text-blue-200/80 leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-blue-700/50"
                    />
                    <div>
                      <div className="text-white">{testimonial.name}</div>
                      <div className="text-sm text-blue-400">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Gradient overlays */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#040d1a] to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#040d1a] to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
