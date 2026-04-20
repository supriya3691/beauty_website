import { motion } from 'framer-motion';
import { Sparkles, Scissors, Droplets } from 'lucide-react';

const services = [
  {
    title: 'Signature Skincare',
    description: 'Rejuvenate your skin with our exclusive facial treatments, designed to bring out your natural glow using premium products.',
    icon: <Sparkles className="w-8 h-8 text-accent" />,
  },
  {
    title: 'Luxury Hair Design',
    description: 'Transform your look with expert styling, coloring, and care tailored to complement your unique features.',
    icon: <Scissors className="w-8 h-8 text-accent" />,
  },
  {
    title: 'Bridal & Makeup',
    description: 'Achieve flawless elegance for your special day with our award-winning makeup artistry and high-fashion techniques.',
    icon: <Droplets className="w-8 h-8 text-accent" />,
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="bg-dark py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-3">Our Offerings</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-text mb-6">Premium Services</h2>
          <div className="w-16 h-[1px] bg-accent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/5 border border-white/10 p-10 hover:bg-white/10 transition-all duration-500 group cursor-pointer backdrop-blur-sm"
            >
              <div className="mb-6 transform group-hover:-translate-y-2 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-playfair font-semibold text-text mb-4">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {service.description}
              </p>
              <div className="mt-8 flex items-center text-accent text-sm uppercase tracking-wider font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Explore <span className="ml-2">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
