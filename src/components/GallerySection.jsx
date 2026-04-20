import { motion } from 'framer-motion';

const images = [
  { src: '/assets/skincare.png', alt: 'Skincare', style: 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto' },
  { src: '/assets/makeup.png', alt: 'Makeup', style: 'col-span-1 aspect-square' },
  { src: '/assets/product.png', alt: 'Products', style: 'col-span-1 aspect-square' },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="bg-dark py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-3">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-text mb-6">Our Masterpieces</h2>
          <div className="w-16 h-[1px] bg-accent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:auto-rows-[300px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden group ${img.style}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/40 transition-colors duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-white font-playfair text-2xl font-semibold tracking-wider">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <button className="border border-white/30 hover:border-white text-text px-10 py-4 uppercase tracking-widest text-sm font-medium transition-all duration-300">
            View Full Gallery
          </button>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
