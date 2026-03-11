import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">Get In Touch</span>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Let's <span className="text-gold">Connect</span></h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Our experts are ready to assist you in your premium real estate investment journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8">Contact Information</h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              Whether you're looking for your next luxury home or a high-yield commercial asset, our experts are here to guide you.
            </p>

            <div className="space-y-10">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-1 font-bold">Call Us</p>
                  <p className="text-xl font-bold">+1 (800) INVESTO</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-1 font-bold">Email Us</p>
                  <p className="text-xl font-bold">concierge@investokey.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-1 font-bold">Visit Us</p>
                  <p className="text-xl font-bold">712 Luxury Row, Financial District, NY</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-1 font-bold">Business Hours</p>
                  <p className="text-xl font-bold">Mon - Fri: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a0a0a] p-12 border border-white/5"
          >
            <h3 className="text-2xl font-bold mb-8">Send an Inquiry</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Full Name</label>
                  <input type="text" className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Email Address</label>
                  <input type="email" className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Investment Interest</label>
                <select className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all appearance-none text-gray-400">
                  <option>Luxury Residential</option>
                  <option>Commercial Office</option>
                  <option>Retail Space</option>
                  <option>Investment Management</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Message</label>
                <textarea rows={4} className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all" placeholder="Tell us about your goals..."></textarea>
              </div>
              <button className="w-full py-4 bg-gold text-black font-bold uppercase tracking-widest text-sm hover:bg-gold-light transition-all">
                Send Inquiry
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-32 w-full h-[500px] bg-[#0a0a0a] border border-white/5 relative overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000" 
            alt="Map Placeholder" 
            className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-70 transition-opacity duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black/80 backdrop-blur-md p-8 border border-gold/30 text-center">
              <MapPin size={40} className="text-gold mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Our Headquarters</h4>
              <p className="text-gray-400 text-sm">712 Luxury Row, Financial District, NY</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
