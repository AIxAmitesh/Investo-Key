import { motion } from "motion/react";
import { MapPin, ChevronRight, Search, Filter, Bed, Bath, Square } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Property } from "../types";

const PropertiesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All Types");
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredProperties = properties.filter(prop => {
    const matchesSearch = prop.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prop.loc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "All Types" || prop.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">Exclusive Listings</span>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Premium <span className="text-gold">Portfolio</span></h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Discover our curated selection of high-yield properties across the globe's most prestigious locations.
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-16 bg-[#0a0a0a] p-6 border border-white/5">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search by location or name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-white/10 p-3 pl-12 focus:border-gold outline-none transition-all text-sm"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <div className="flex items-center gap-2 px-6 py-3 border border-white/10 text-gray-400 text-sm uppercase tracking-widest font-bold">
              <Filter size={16} /> Filter
            </div>
            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-black border border-white/10 p-3 text-sm uppercase tracking-widest font-bold outline-none focus:border-gold flex-grow md:flex-grow-0 cursor-pointer"
            >
              <option>All Types</option>
              <option>Apartments</option>
              <option>Retails</option>
              <option>Offices</option>
              <option>Studios</option>
              <option>Villas</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredProperties.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProperties.map((prop, idx) => (
              <motion.div 
                key={prop.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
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
                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 text-gold text-[10px] font-bold uppercase tracking-widest">
                      {prop.type}
                    </div>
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
                  <div className="w-full py-3 border border-white/10 text-xs uppercase tracking-widest font-bold group-hover:bg-gold group-hover:text-black group-hover:border-gold transition-all flex items-center justify-center gap-2">
                    View Details <ChevronRight size={14} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-xl">No properties found matching your criteria.</p>
            <button 
              onClick={() => {setSearchQuery(""); setSelectedType("All Types");}}
              className="mt-6 text-gold border-b border-gold pb-1 uppercase tracking-widest text-sm font-bold"
            >
              Clear all filters
            </button>
          </div>
        )}

        {filteredProperties.length > 0 && (
          <div className="mt-20 text-center">
            <button className="px-10 py-4 border border-gold text-gold font-bold uppercase tracking-widest text-sm hover:bg-gold hover:text-black transition-all">
              Load More Properties
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertiesPage;
