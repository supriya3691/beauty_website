import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-dark/80 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-playfair font-bold tracking-wider text-text">
          KUSHI<span className="text-accent">.</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {['Home', 'Services', 'About', 'Gallery', 'Reviews'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm uppercase tracking-widest text-text hover:text-accent transition-colors duration-300">
              {item}
            </a>
          ))}
          <button className="bg-accent text-dark px-6 py-2 uppercase tracking-widest text-xs font-semibold hover:bg-white transition-colors duration-300">
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-text" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-dark/95 backdrop-blur-md flex flex-col items-center py-8 space-y-6 md:hidden shadow-2xl"
        >
          {['Home', 'Services', 'About', 'Gallery', 'Reviews'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-sm uppercase tracking-widest text-text hover:text-accent transition-colors duration-300">
              {item}
            </a>
          ))}
          <button className="bg-accent text-dark px-8 py-3 uppercase tracking-widest text-sm font-semibold mt-4">
            Book Now
          </button>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
