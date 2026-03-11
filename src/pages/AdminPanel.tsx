import React, { useState } from "react";
import { motion } from "motion/react";
import { Plus, LayoutDashboard, Building2, FileText, LogOut, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState<"properties" | "blogs">("properties");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    navigate("/login");
  };

  const [propertyForm, setPropertyForm] = useState({
    title: "",
    price: "",
    loc: "",
    type: "Apartments",
    img: "",
    description: "",
    features: "",
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    rera_number: ""
  });

  const [blogForm, setBlogForm] = useState({
    title: "",
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    img: "",
    category: "Market Trends",
    content: ""
  });

  const handlePropertySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/properties", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(propertyForm)
    });
    if (res.ok) {
      setSuccess(true);
      setPropertyForm({ 
        title: "", 
        price: "", 
        loc: "", 
        type: "Apartments", 
        img: "", 
        description: "", 
        features: "",
        bedrooms: "",
        bathrooms: "",
        sqft: "",
        rera_number: ""
      });
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blogForm)
    });
    if (res.ok) {
      setSuccess(true);
      setBlogForm({ title: "", date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), img: "", category: "Market Trends", content: "" });
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-2">
            <div className="p-6 bg-[#0a0a0a] border border-white/5 mb-8">
              <h2 className="text-gold font-bold uppercase tracking-widest text-xs mb-2">Admin Panel</h2>
              <p className="text-white font-bold">Investo Key CMS</p>
            </div>
            
            <button 
              onClick={() => setActiveTab("properties")}
              className={`w-full flex items-center gap-4 px-6 py-4 transition-all uppercase tracking-widest text-xs font-bold ${activeTab === "properties" ? "bg-gold text-black" : "text-gray-500 hover:text-white bg-[#0a0a0a] border border-white/5"}`}
            >
              <Building2 size={18} /> Properties
            </button>
            <button 
              onClick={() => setActiveTab("blogs")}
              className={`w-full flex items-center gap-4 px-6 py-4 transition-all uppercase tracking-widest text-xs font-bold ${activeTab === "blogs" ? "bg-gold text-black" : "text-gray-500 hover:text-white bg-[#0a0a0a] border border-white/5"}`}
            >
              <FileText size={18} /> Blog Posts
            </button>
            <div className="pt-8">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-4 px-6 py-4 text-red-500 hover:bg-red-500/10 transition-all uppercase tracking-widest text-xs font-bold bg-[#0a0a0a] border border-white/5"
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-grow">
            {success && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/50 text-emerald-500 flex items-center gap-3 font-bold uppercase tracking-widest text-xs"
              >
                <CheckCircle2 size={18} /> {activeTab === "properties" ? "Property" : "Blog post"} published successfully!
              </motion.div>
            )}

            <div className="bg-[#0a0a0a] border border-white/5 p-8 md:p-12">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-bold uppercase tracking-tight">
                  Add New <span className="text-gold">{activeTab === "properties" ? "Property" : "Article"}</span>
                </h2>
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Plus size={24} />
                </div>
              </div>

              {activeTab === "properties" ? (
                <form onSubmit={handlePropertySubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Property Title</label>
                      <input 
                        required
                        type="text" 
                        value={propertyForm.title}
                        onChange={(e) => setPropertyForm({...propertyForm, title: e.target.value})}
                        placeholder="e.g. The Golden Penthouse"
                        className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Price</label>
                      <input 
                        required
                        type="text" 
                        value={propertyForm.price}
                        onChange={(e) => setPropertyForm({...propertyForm, price: e.target.value})}
                        placeholder="e.g. $4.5M"
                        className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Location</label>
                      <input 
                        required
                        type="text" 
                        value={propertyForm.loc}
                        onChange={(e) => setPropertyForm({...propertyForm, loc: e.target.value})}
                        placeholder="e.g. Dubai Marina, UAE"
                        className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Property Type</label>
                      <select 
                        value={propertyForm.type}
                        onChange={(e) => setPropertyForm({...propertyForm, type: e.target.value})}
                        className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm uppercase tracking-widest font-bold"
                      >
                        <option>Apartments</option>
                        <option>Retails</option>
                        <option>Offices</option>
                        <option>Studios</option>
                        <option>Villas</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Image URL (Unsplash recommended)</label>
                      <input 
                        required
                        type="url" 
                        value={propertyForm.img}
                        onChange={(e) => setPropertyForm({...propertyForm, img: e.target.value})}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">RERA Number</label>
                      <input 
                        required
                        type="text" 
                        value={propertyForm.rera_number}
                        onChange={(e) => setPropertyForm({...propertyForm, rera_number: e.target.value})}
                        placeholder="e.g. RERA-123456"
                        className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Description</label>
                    <textarea 
                      required
                      rows={4}
                      value={propertyForm.description}
                      onChange={(e) => setPropertyForm({...propertyForm, description: e.target.value})}
                      placeholder="Detailed property description..."
                      className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm resize-none"
                    ></textarea>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Features (Comma separated)</label>
                    <input 
                      type="text" 
                      value={propertyForm.features}
                      onChange={(e) => setPropertyForm({...propertyForm, features: e.target.value})}
                      placeholder="e.g. Private Pool, Smart Home, Concierge"
                      className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                    />
                  </div>

                  {["Apartments", "Studios", "Villas"].includes(propertyForm.type) && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="grid grid-cols-3 gap-8 pt-4"
                    >
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Bedrooms</label>
                        <input 
                          type="number" 
                          value={propertyForm.bedrooms}
                          onChange={(e) => setPropertyForm({...propertyForm, bedrooms: e.target.value})}
                          placeholder="3"
                          className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Bathrooms</label>
                        <input 
                          type="number" 
                          value={propertyForm.bathrooms}
                          onChange={(e) => setPropertyForm({...propertyForm, bathrooms: e.target.value})}
                          placeholder="2"
                          className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Area (Sq.ft)</label>
                        <input 
                          type="number" 
                          value={propertyForm.sqft}
                          onChange={(e) => setPropertyForm({...propertyForm, sqft: e.target.value})}
                          placeholder="1200"
                          className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                        />
                      </div>
                    </motion.div>
                  )}
                  <button type="submit" className="w-full py-5 bg-gold text-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-gold-light transition-all">
                    Publish Property
                  </button>
                </form>
              ) : (
                <form onSubmit={handleBlogSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Article Title</label>
                      <input 
                        required
                        type="text" 
                        value={blogForm.title}
                        onChange={(e) => setBlogForm({...blogForm, title: e.target.value})}
                        placeholder="e.g. The Future of Real Estate"
                        className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Category</label>
                      <select 
                        value={blogForm.category}
                        onChange={(e) => setBlogForm({...blogForm, category: e.target.value})}
                        className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm uppercase tracking-widest font-bold"
                      >
                        <option>Market Trends</option>
                        <option>Investment</option>
                        <option>Commercial</option>
                        <option>Legal</option>
                        <option>Global</option>
                        <option>Sustainability</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Featured Image URL</label>
                    <input 
                      required
                      type="url" 
                      value={blogForm.img}
                      onChange={(e) => setBlogForm({...blogForm, img: e.target.value})}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Content</label>
                    <textarea 
                      required
                      rows={10}
                      value={blogForm.content}
                      onChange={(e) => setBlogForm({...blogForm, content: e.target.value})}
                      placeholder="Write your article content here..."
                      className="w-full bg-black border border-white/10 p-4 focus:border-gold outline-none transition-all text-sm resize-none"
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full py-5 bg-gold text-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-gold-light transition-all">
                    Publish Article
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
