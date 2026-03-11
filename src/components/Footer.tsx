import { Instagram, Linkedin, Facebook, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center mb-8">
              <img src="/logo.png" alt="Investo Key Logo" className="h-10 w-auto" referrerPolicy="no-referrer" />
            </div>
            <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
              Investo Key is a premier real estate investment firm dedicated to providing exclusive opportunities and expert management for global investors.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-gold hover:border-gold transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-gold hover:border-gold transition-all"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-gold hover:border-gold transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-gold hover:border-gold transition-all"><Twitter size={18} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-8">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/properties" className="hover:text-gold transition-colors">Featured Properties</Link></li>
              <li><Link to="/blog" className="hover:text-gold transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
              <li><Link to="/admin" className="text-gold/50 hover:text-gold transition-colors">Admin Panel</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-8">Legal</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><Link to="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="hover:text-gold transition-colors">Terms of Service</Link></li>
              <li><Link to="/investment-disclosure" className="hover:text-gold transition-colors">Investment Disclosure</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-gold transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} Investo Key. All Rights Reserved.
          </p>
          <p className="text-gray-600 text-xs uppercase tracking-widest">
            Designed for Excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
