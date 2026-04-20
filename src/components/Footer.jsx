const Footer = () => {
  return (
    <footer className="bg-dark pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="text-3xl font-playfair font-bold tracking-wider text-text mb-6">
              KUSHI<span className="text-accent">.</span>
            </div>
            <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
              Elevating beauty through luxury, precision, and world-class care. Your sanctuary for perfection.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text font-semibold uppercase tracking-widest text-sm mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'About', 'Gallery', 'Reviews'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-accent transition-colors duration-300 text-sm font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-text font-semibold uppercase tracking-widest text-sm mb-6">Services</h4>
            <ul className="space-y-4">
              {['Skincare', 'Hair Styling', 'Makeup Artistry', 'Bridal Packages', 'Spa Treatments'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-accent transition-colors duration-300 text-sm font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-text font-semibold uppercase tracking-widest text-sm mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li>123 Luxury Avenue, Suite 400</li>
              <li>Beverly Hills, CA 90210</li>
              <li className="text-accent mt-4">contact@kushibeauty.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
          
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-xs font-light">
            &copy; {new Date().getFullYear()} Kushi Beauty Parlour. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-gray-500 text-xs font-light">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
