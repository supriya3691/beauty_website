import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Elena Rodriguez",
    role: "Regular Client",
    content: "An absolute sanctuary. The attention to detail and the sheer luxury of the experience is unmatched. I always leave feeling completely rejuvenated.",
  },
  {
    name: "Sarah Chen",
    role: "Bride",
    content: "The bridal makeup team at Kushi is phenomenal. They understood exactly what I wanted and made me look flawless for my big day.",
  }
];

const TestimonialsSection = () => {
  return (
    <section id="reviews" className="bg-[#151515] py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-3">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-text mb-6">Client Experiences</h2>
          <div className="w-16 h-[1px] bg-accent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-dark/50 p-10 border border-white/5 relative"
            >
              <div className="text-accent text-6xl font-playfair absolute top-4 left-6 opacity-20">"</div>
              <p className="text-gray-300 font-light leading-relaxed mb-8 relative z-10 italic">
                {testimonial.content}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-text font-playfair text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-text font-semibold tracking-wider text-sm">{testimonial.name}</h4>
                  <span className="text-accent text-xs uppercase tracking-widest">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
