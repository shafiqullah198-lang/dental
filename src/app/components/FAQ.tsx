import { motion } from 'motion/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const faqs = [
    {
      question: 'How long does a smile makeover take?',
      answer: 'The timeline varies based on your specific treatment plan. Simple procedures like teeth whitening can be completed in one visit, while comprehensive smile makeovers involving veneers or implants typically take 2-4 months. We provide a detailed timeline during your consultation.',
    },
    {
      question: 'Are dental implants painful?',
      answer: 'Modern dental implant procedures are performed under local anesthesia, making them virtually painless. Most patients report minimal discomfort during recovery, which can be managed with over-the-counter pain medication. Our advanced techniques ensure maximum comfort throughout the process.',
    },
    {
      question: 'How much does cosmetic dentistry cost?',
      answer: 'Costs vary depending on the specific treatments you choose. We offer personalized treatment plans with transparent pricing. During your free consultation, we\'ll provide detailed cost estimates and discuss flexible payment options and financing plans.',
    },
    {
      question: 'Will my insurance cover cosmetic procedures?',
      answer: 'While purely cosmetic procedures are typically not covered, treatments that restore function may be partially covered. We work with most insurance providers and our team will help verify your benefits and maximize your coverage.',
    },
    {
      question: 'How long do veneers last?',
      answer: 'High-quality porcelain veneers can last 10-15 years or longer with proper care. We use premium materials and advanced bonding techniques to ensure durability. Regular dental check-ups and good oral hygiene will help maximize their lifespan.',
    },
    {
      question: 'What is the difference between in-office and at-home whitening?',
      answer: 'In-office whitening provides immediate, dramatic results in just one visit using professional-strength agents. At-home whitening with custom trays offers gradual improvement over 2-3 weeks. We\'ll recommend the best option based on your goals and timeline.',
    },
  ];

  return (
    <section className="py-24 bg-[#071527]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-blue-900/50 border border-blue-700/50 rounded-full text-blue-300 text-sm mb-4">
            FAQs
          </div>
          <h2 className="text-5xl mb-4 bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-blue-300/80 max-w-2xl mx-auto">
            Everything you need to know about our services
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white/5 rounded-2xl border border-blue-800/40 overflow-hidden shadow-lg hover:shadow-xl hover:shadow-blue-900/20 hover:border-blue-600/40 transition-all duration-300"
              >
                <AccordionTrigger className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-blue-900/20 transition-colors group">
                  <span className="text-xl text-white pr-8">
                    {faq.question}
                  </span>
                  <ChevronDown className="w-6 h-6 text-cyan-400 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6 text-blue-300/80 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
