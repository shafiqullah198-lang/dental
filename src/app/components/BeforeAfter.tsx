import { motion } from 'motion/react';
import ReactCompareImage from 'react-compare-image';

export function BeforeAfter() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#040d1a] to-[#071527]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-blue-900/50 border border-blue-700/50 rounded-full text-blue-300 text-sm mb-4">
            Real Results
          </div>
          <h2 className="text-5xl mb-4 bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
            Smile Transformation Gallery
          </h2>
          <p className="text-xl text-blue-300/80 max-w-2xl mx-auto">
            See the incredible transformations our patients have experienced
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/50 border border-blue-800/30"
        >
          <ReactCompareImage
            leftImage="https://images.unsplash.com/photo-1776400985210-92f654712d30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            rightImage="https://images.unsplash.com/photo-1769559893692-c6d0623bf8e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            sliderLineColor="#22d3ee"
            sliderLineWidth={4}
            handleSize={40}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-blue-400">Drag the slider to see the transformation</p>
        </motion.div>
      </div>
    </section>
  );
}
