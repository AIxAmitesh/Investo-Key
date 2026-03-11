import { motion } from "motion/react";
import { ShieldCheck, TrendingUp, Users, Headphones } from "lucide-react";

const AboutPage = () => {
  const reasons = [
    { icon: <TrendingUp size={24} />, title: "Market Expertise", desc: "Deep analytical insights into global and local real estate trends." },
    { icon: <ShieldCheck size={24} />, title: "Verified Properties", desc: "Every listing undergoes rigorous legal and structural verification." },
    { icon: <Users size={24} />, title: "High ROI Opportunities", desc: "Strategic focus on properties with maximum appreciation potential." },
    { icon: <Headphones size={24} />, title: "End-to-End Support", desc: "Comprehensive management from selection to final documentation." },
  ];

  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">Our Story</span>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Redefining Luxury <br /> <span className="text-gold">Investment</span></h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Investo Key is more than a brokerage; we are a strategic partner in your wealth creation journey through premium real estate.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
              alt="Modern Office" 
              className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 bg-gold p-8 hidden lg:block">
              <p className="text-black font-bold text-4xl">15+</p>
              <p className="text-black text-xs uppercase tracking-widest font-medium">Years of Expertise</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8 leading-tight">Excellence in Investment Management</h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              At Investo Key, we redefine real estate investment through a lens of luxury and strategic precision. Our firm is built on the pillars of transparency, market expertise, and an unwavering commitment to our clients' growth.
            </p>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              We specialize in identifying high-yield opportunities before they hit the mainstream market, ensuring our investors stay ahead of the curve in both residential and commercial sectors.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-gold text-3xl font-bold mb-1">$2B+</p>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Assets Managed</p>
              </div>
              <div>
                <p className="text-gold text-3xl font-bold mb-1">500+</p>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Premium Properties</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="bg-[#0a0a0a] p-16 border border-white/5 mb-32">
          <div className="text-center mb-16">
            <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">The Advantage</span>
            <h2 className="text-4xl font-bold">Why Choose Investo Key?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {reasons.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full border border-gold/30 flex items-center justify-center text-gold mx-auto mb-6">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold mb-4">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
          <p className="text-gray-400 text-xl max-w-4xl mx-auto leading-relaxed italic font-serif">
            "To empower investors by providing access to the world's most exclusive real estate assets, backed by data-driven insights and a commitment to absolute transparency."
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
