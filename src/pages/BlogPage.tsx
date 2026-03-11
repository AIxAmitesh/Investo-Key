import { motion } from "motion/react";
import { Calendar, ChevronRight, Search } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Blog } from "../types";

const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [posts, setPosts] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", "Market Trends", "Investment", "Commercial", "Legal", "Global", "Sustainability"];

  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm mb-4 block">Insights & News</span>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Investo <span className="text-gold">Blog</span></h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Stay informed with the latest trends, expert analysis, and market updates from the world of premium real estate.
          </p>
        </motion.div>

        {/* Search & Categories */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-16 bg-[#0a0a0a] p-6 border border-white/5">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search articles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-white/10 p-3 pl-12 focus:border-gold outline-none transition-all text-sm"
            />
          </div>
          <div className="flex gap-4 overflow-x-auto w-full md:w-auto no-scrollbar pb-2 md:pb-0">
            {categories.map((cat) => (
              <button 
                key={cat} 
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-6 py-3 border transition-all text-xs uppercase tracking-widest font-bold ${
                  selectedCategory === cat ? "border-gold text-gold bg-gold/5" : "border-white/10 text-white hover:border-gold/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredPosts.map((post, idx) => (
              <motion.div 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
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
                    <div className="absolute top-4 left-4 bg-gold px-3 py-1 text-black text-[10px] font-bold uppercase tracking-widest">
                      {post.category}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gold text-xs uppercase tracking-widest mb-3">
                    <Calendar size={14} /> {post.date}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors leading-tight">{post.title}</h3>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-2">
                    {post.content.substring(0, 150)}...
                  </p>
                  <div className="text-white text-xs uppercase tracking-widest font-bold flex items-center gap-2 group-hover:text-gold transition-colors">
                    Read Full Article <ChevronRight size={14} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-xl">No articles found matching your criteria.</p>
            <button 
              onClick={() => {setSearchQuery(""); setSelectedCategory("All");}}
              className="mt-6 text-gold border-b border-gold pb-1 uppercase tracking-widest text-sm font-bold"
            >
              Clear all filters
            </button>
          </div>
        )}

        {filteredPosts.length > 0 && (
          <div className="mt-20 text-center">
            <button className="px-10 py-4 border border-gold text-gold font-bold uppercase tracking-widest text-sm hover:bg-gold hover:text-black transition-all">
              Load More Articles
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
