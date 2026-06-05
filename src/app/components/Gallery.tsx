import { motion } from 'motion/react';

export function Gallery() {
  const images = [
    { url: 'https://images.unsplash.com/photo-1769559893692-c6d0623bf8e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', span: 'col-span-2 row-span-2' },
    { url: 'https://images.unsplash.com/photo-1661438818937-437f1aeaf08e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', span: 'col-span-1 row-span-1' },
    { url: 'https://images.unsplash.com/photo-1777793636393-a0fec488f3fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', span: 'col-span-1 row-span-1' },
    { url: 'https://images.unsplash.com/photo-1758710199830-a679965cdbf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', span: 'col-span-1 row-span-2' },
    { url: 'https://images.unsplash.com/photo-1777444969135-caf869407707?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', span: 'col-span-2 row-span-1' },
    { url: 'https://images.unsplash.com/photo-1777444270707-850bfe730c10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600', span: 'col-span-1 row-span-1' },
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
            Our Clinic
          </div>
          <h2 className="text-5xl mb-4 bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
            State-of-the-Art Facility
          </h2>
          <p className="text-xl text-blue-300/80 max-w-2xl mx-auto">
            Modern, comfortable, and equipped with the latest dental technology
          </p>
        </motion.div>

        <div className="grid grid-cols-4 grid-rows-3 gap-4 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className={`${image.span} relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-900/40 border border-blue-900/30 hover:border-blue-600/40 transition-all duration-300 cursor-pointer group`}
            >
              <img
                src={image.url}
                alt={`Clinic ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040d1a]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
