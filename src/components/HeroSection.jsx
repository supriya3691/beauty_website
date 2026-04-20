import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: 'url(/supriya_hero_image.jpg)' }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-dark/40 bg-gradient-to-t from-dark to-transparent z-10" />

      {/* Content */}
      <div className="container relative z-20 mx-auto px-6 text-center md:text-left flex flex-col items-center md:items-start pt-20">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-4"
        >
          Luxury Beauty Parlour
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-text leading-tight mb-6 max-w-4xl"
        >
          Your <br />
          <span className="text-secondary font-style-italic italic font-normal">True Radiance</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-gray-300 text-sm md:text-base max-w-lg mb-10 leading-relaxed font-light"
        >
          Experience world-class beauty treatments tailored for you.
          Step into our sanctuary and let our experts enhance your natural elegance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <button className="bg-primary hover:bg-white hover:text-primary text-text px-10 py-4 uppercase tracking-widest text-sm font-medium transition-all duration-300">
            Book Appointment
          </button>
          <button className="border border-white/30 hover:border-white text-text px-10 py-4 uppercase tracking-widest text-sm font-medium transition-all duration-300">
            View Services
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
