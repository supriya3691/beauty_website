import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section id="about" className="bg-[#151515] py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] overflow-hidden relative">
              <img 
                src="/assets/interior.png" 
                alt="Luxury Salon Interior" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border border-white/20 m-6 pointer-events-none"></div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-8 -right-8 bg-primary text-text p-8 hidden md:block">
              <p className="text-4xl font-playfair font-bold">15+</p>
              <p className="text-xs uppercase tracking-widest mt-2">Years of<br/>Excellence</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-accent uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">The Kushi Story</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-text mb-8 leading-tight">
              Where <span className="italic font-normal text-secondary">Luxury</span> Meets Perfection.
            </h2>
            <p className="text-gray-400 font-light mb-6 leading-relaxed">
              Founded on the principle of unparalleled elegance, Kushi Beauty Parlour has been redefining the standards of luxury beauty. Our sanctuary is designed to provide you with an escape from the ordinary, immersing you in a world of refined aesthetics and expert care.
            </p>
            <p className="text-gray-400 font-light mb-10 leading-relaxed">
              Every detail, from our meticulously curated products to our highly trained artisans, is dedicated to bringing forth your most radiant self. Experience the artistry of beauty in its purest form.
            </p>
            
            <button className="border-b border-accent text-text pb-2 uppercase tracking-widest text-sm font-semibold hover:text-accent transition-colors duration-300">
              Discover Our Artistry
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
