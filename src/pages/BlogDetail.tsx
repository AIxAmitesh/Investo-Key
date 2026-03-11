import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Calendar, ChevronLeft, User, Clock, Share2 } from "lucide-react";
import { Blog } from "../types";

const BlogDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/blogs/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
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

  if (!post) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
        <Link to="/blog" className="text-gold border-b border-gold pb-1 uppercase tracking-widest text-sm font-bold">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-4xl mx-auto px-6">
        <Link to="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-gold transition-colors mb-12 uppercase tracking-widest text-xs font-bold">
          <ChevronLeft size={16} /> Back to Blog
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-4 text-gold text-xs uppercase tracking-[0.3em] mb-6">
            <span className="bg-gold/10 px-3 py-1 border border-gold/20">{post.category}</span>
            <span className="flex items-center gap-2"><Calendar size={14} /> {post.date}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-10 leading-tight">{post.title}</h1>

          <div className="flex items-center justify-between border-y border-white/10 py-6 mb-12">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">Author</p>
                  <p className="text-sm font-bold">Investo Key Editorial</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-gray-500" size={20} />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">Read Time</p>
                  <p className="text-sm font-bold">5 Min Read</p>
                </div>
              </div>
            </div>
            <button className="text-gray-500 hover:text-gold transition-colors">
              <Share2 size={20} />
            </button>
          </div>

          <div className="mb-12 overflow-hidden">
            <img 
              src={post.img} 
              alt={post.title} 
              className="w-full aspect-video object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="prose prose-invert max-w-none">
            <div className="text-gray-300 text-lg leading-relaxed space-y-8 whitespace-pre-wrap">
              {post.content}
            </div>
          </div>

          <div className="mt-20 pt-12 border-t border-white/10">
            <h3 className="text-2xl font-bold mb-8">Related Insights</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <Link to="/blog" className="group">
                <div className="aspect-video overflow-hidden mb-4">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Related" />
                </div>
                <h4 className="font-bold group-hover:text-gold transition-colors">Maximizing ROI in Commercial Spaces</h4>
              </Link>
              <Link to="/blog" className="group">
                <div className="aspect-video overflow-hidden mb-4">
                  <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Related" />
                </div>
                <h4 className="font-bold group-hover:text-gold transition-colors">Why Luxury Property is a Safe Haven</h4>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogDetail;
