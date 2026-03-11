import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { MapPin, ChevronLeft, Building2, ShieldCheck, TrendingUp, Bed, Bath, Square } from "lucide-react";
import { Property } from "../types";

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/properties/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProperty(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl font-bold mb-4">Property Not Found</h1>
        <Link to="/properties" className="text-gold border-b border-gold pb-1 uppercase tracking-widest text-sm font-bold">
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/properties" className="inline-flex items-center gap-2 text-gray-500 hover:text-gold transition-colors mb-12 uppercase tracking-widest text-xs font-bold">
          <ChevronLeft size={16} /> Back to Portfolio
        </Link>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative overflow-hidden group">
              <img 
                src={property.img} 
                alt={property.title} 
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 right-6 bg-gold px-4 py-2 text-black font-bold uppercase tracking-widest text-xs">
                {property.type}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <div className="flex items-center gap-2 text-gold text-sm uppercase tracking-[0.3em] mb-4">
                <MapPin size={16} /> {property.loc}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">{property.title}</h1>
              <p className="text-3xl font-bold text-gold mb-4">{property.price}</p>
              
              {property.rera_number && (
                <div className="inline-block px-4 py-1 border border-gold/30 text-gold text-[10px] uppercase tracking-[0.2em] font-bold mb-8">
                  RERA Permit: {property.rera_number}
                </div>
              )}

              {["Apartments", "Studios", "Villas"].includes(property.type) && (property.bedrooms || property.bathrooms || property.sqft) && (
                <div className="grid grid-cols-3 gap-4 mb-12">
                  <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Bed className="text-gold" size={20} />
                      <span className="text-2xl font-bold">{property.bedrooms || 0}</span>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Bedrooms</p>
                  </div>
                  <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Bath className="text-gold" size={20} />
                      <span className="text-2xl font-bold">{property.bathrooms || 0}</span>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Bathrooms</p>
                  </div>
                  <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Square className="text-gold" size={20} />
                      <span className="text-2xl font-bold">{property.sqft || 0}</span>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Beds Sq.ft</p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4 border-b border-white/10 pb-2">Description</h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  {property.description || "No description available for this exclusive listing."}
                </p>
              </div>

              <div>
                <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4 border-b border-white/10 pb-2">Key Features</h3>
                <div className="grid grid-cols-2 gap-4">
                  {property.features?.split(",").map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-400">
                      <div className="w-2 h-2 rounded-full bg-gold"></div>
                      <span className="text-sm uppercase tracking-wider">{feature.trim()}</span>
                    </div>
                  )) || <p className="text-gray-500 italic">No features listed.</p>}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-12">
              <div className="p-6 bg-[#0a0a0a] border border-white/5 text-center">
                <Building2 className="text-gold mx-auto mb-3" size={24} />
                <p className="text-[10px] uppercase tracking-widest text-gray-500">Asset Class</p>
                <p className="font-bold text-sm">{property.type}</p>
              </div>
              <div className="p-6 bg-[#0a0a0a] border border-white/5 text-center">
                <ShieldCheck className="text-gold mx-auto mb-3" size={24} />
                <p className="text-[10px] uppercase tracking-widest text-gray-500">Security</p>
                <p className="font-bold text-sm">Verified</p>
              </div>
              <div className="p-6 bg-[#0a0a0a] border border-white/5 text-center">
                <TrendingUp className="text-gold mx-auto mb-3" size={24} />
                <p className="text-[10px] uppercase tracking-widest text-gray-500">ROI Potential</p>
                <p className="font-bold text-sm">High</p>
              </div>
            </div>

            <Link to="/contact" className="w-full py-5 bg-gold text-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-gold-light transition-all text-center">
              Inquire About This Property
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
