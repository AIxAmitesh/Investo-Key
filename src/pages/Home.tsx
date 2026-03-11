import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Property, Blog } from "../types";
import { 
  Building2, 
  Briefcase, 
  Home as HomeIcon, 
  Palmtree, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  Headphones,
  ChevronRight,
  MapPin,
  Calendar,
  Store,
  Layout,
  Star,
  Bed,
  Bath,
  Square
} from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  const categories = [
    { icon: <Building2 className="w-8 h-8 md:w-12 md:h-12" />, label: "Apartments" },
    { icon: <Store className="w-8 h-8 md:w-12 md:h-12" />, label: "Retail" },
    { icon: <Briefcase className="w-8 h-8 md:w-12 md:h-12" />, label: "Office" },
    { icon: <Layout className="w-8 h-8 md:w-12 md:h-12" />, label: "Studios" },
    { icon: <HomeIcon className="w-8 h-8 md:w-12 md:h-12" />, label: "Villas" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-center pt-32 pb-16 md:pb-24">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Real Estate" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full flex-grow flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl md:text-7xl font-bold mb-8 md:mb-10 leading-tight">
            Unlock, Safe and Secure <br />
            <span className="text-gold">Investment With Investo key</span>
          </h1>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-16 md:mb-24">
            <Link to="/properties" className="px-6 md:px-10 py-3 md:py-4 bg-gold text-black font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-gold-light transition-all duration-300 flex items-center gap-2">
              Explore Properties <ChevronRight size={18} />
            </Link>
            <Link to="/contact" className="px-6 md:px-10 py-3 md:py-4 border border-white/30 text-white font-bold uppercase tracking-widest text-xs md:text-sm hover:border-gold hover:text-gold transition-all duration-300">
              Book Consultation
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Icons */}
      <div className="relative z-10 w-full mt-auto">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-6 md:gap-16 border-t border-white/10 pt-10 md:pt-14">
            {categories.map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="flex flex-col items-center gap-3 md:gap-4 group cursor-pointer"
              >
                <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:border-gold group-hover:text-gold transition-all duration-300 bg-black/20 backdrop-blur-sm shadow-xl">
                  {cat.icon}
                </div>
                <span className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-gray-400 group-hover:text-white transition-colors">{cat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold"></div>
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
            alt="Modern Office" 
            className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">Our Legacy</span>
          <h2 className="text-4xl font-bold mb-8 leading-tight">Excellence in Investment Management</h2>
          <p className="text-gray-400 text-lg mb-6 leading-relaxed">
            At Investo Key, we redefine real estate investment through a lens of luxury and strategic precision. Our firm is built on the pillars of transparency, market expertise, and an unwavering commitment to our clients' growth.
          </p>
          <Link to="/about" className="text-gold uppercase tracking-widest text-sm font-bold border-b border-gold pb-1 hover:text-white hover:border-white transition-all">
            Learn More About Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const Offerings = () => {
  const offers = [
    { icon: <Building2 className="text-gold" size={32} />, title: "Retail Spaces", desc: "Prime locations for high-traffic commercial success." },
    { icon: <Briefcase className="text-gold" size={32} />, title: "Commercial Offices", desc: "Modern corporate hubs designed for productivity." },
    { icon: <HomeIcon className="text-gold" size={32} />, title: "Luxury Apartments", desc: "Sophisticated urban living with world-class amenities." },
    { icon: <Palmtree className="text-gold" size={32} />, title: "Villas & Premium Homes", desc: "Exclusive estates offering privacy and grandeur." },
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">What We Offer</span>
          <h2 className="text-4xl font-bold">Diverse Investment Portfolio</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {offers.map((offer, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 border border-white/5 bg-black hover:border-gold/50 transition-all duration-500 group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-500">{offer.icon}</div>
              <h3 className="text-xl font-bold mb-4">{offer.title}</h3>
              <p className="text-gray-500 leading-relaxed">{offer.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedProperties = () => {
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data) => setProperties(data.slice(0, 4)));
  }, []);

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">Exclusive Listings</span>
            <h2 className="text-4xl font-bold">Featured Properties</h2>
          </div>
          <Link to="/properties" className="hidden md:block text-gold uppercase tracking-widest text-sm font-bold border-b border-gold pb-1 hover:text-white hover:border-white transition-all">
            View All Portfolio
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {properties.map((prop, idx) => (
            <motion.div 
              key={prop.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <Link to={`/properties/${prop.id}`}>
                <div className="relative overflow-hidden mb-6">
                  <img 
                    src={prop.img} 
                    alt={prop.title} 
                    className="w-full h-[300px] object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-gold font-bold text-xl mb-1">{prop.price}</p>
                <h3 className="text-lg font-bold mb-2 group-hover:text-gold transition-colors">{prop.title}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <MapPin size={14} /> {prop.loc}
                </div>
                {prop.rera_number && (
                  <div className="text-[10px] uppercase tracking-widest text-gold font-bold mb-4">
                    RERA: {prop.rera_number}
                  </div>
                )}
                {["Apartments", "Studios", "Villas"].includes(prop.type) && (prop.bedrooms || prop.bathrooms || prop.sqft) && (
                  <div className="flex items-center gap-4 mb-6 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                    {prop.bedrooms && <span className="flex items-center gap-1"><Bed size={12} className="text-gold" /> {prop.bedrooms}</span>}
                    {prop.bathrooms && <span className="flex items-center gap-1"><Bath size={12} className="text-gold" /> {prop.bathrooms}</span>}
                    {prop.sqft && <span className="flex items-center gap-1"><Square size={12} className="text-gold" /> {prop.sqft}</span>}
                  </div>
                )}
                <div className="block w-full py-3 border border-white/10 text-center text-xs uppercase tracking-widest font-bold group-hover:bg-gold group-hover:text-black group-hover:border-gold transition-all">
                  View Details
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BlogSection = () => {
  const [posts, setPosts] = useState<Blog[]>([]);

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => setPosts(data.slice(0, 3)));
  }, []);

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">Insights</span>
            <h2 className="text-4xl font-bold">From Our Blog</h2>
          </div>
          <Link to="/blog" className="hidden md:block text-gold uppercase tracking-widest text-sm font-bold border-b border-gold pb-1 hover:text-white hover:border-white transition-all">
            Read All Articles
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <Link to={`/blog/${post.id}`}>
                <div className="relative overflow-hidden mb-6 aspect-video">
                  <img 
                    src={post.img} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-center gap-2 text-gold text-xs uppercase tracking-widest mb-3">
                  <Calendar size={14} /> {post.date}
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-gold transition-colors">{post.title}</h3>
                <div className="text-white text-xs uppercase tracking-widest font-bold flex items-center gap-2 group-hover:text-gold transition-colors">
                  Read More <ChevronRight size={14} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Alexander Wright",
      role: "Real Estate Investor",
      content: "Investo Key has completely transformed my approach to property investment. Their exclusive access to premium listings and expert management have yielded exceptional returns.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Sarah Jenkins",
      role: "Portfolio Manager",
      content: "The level of professionalism and market insight provided by the team is unparalleled. They don't just find properties; they identify long-term wealth opportunities.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Michael Chen",
      role: "Entrepreneur",
      content: "As someone new to real estate, I felt completely supported. Their transparent process and dedicated consultation made my first major investment a seamless success.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">Testimonials</span>
          <h2 className="text-4xl font-bold">What Our Clients Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 border border-white/5 bg-[#0a0a0a] hover:border-gold/30 transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-12 h-12 rounded-full object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-gold text-xs uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
              <p className="text-gray-400 italic leading-relaxed">"{t.content}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div className="pt-0">
      <Hero />
      <AboutSection />
      <Offerings />
      <FeaturedProperties />
      <BlogSection />
      <Testimonials />
    </div>
  );
};

export default Home;
