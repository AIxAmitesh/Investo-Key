import { motion } from "motion/react";

const CookiePolicy = () => {
  return (
    <div className="pt-32 pb-24 bg-black text-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-8">Cookie <span className="text-gold">Policy</span></h1>
          <p className="text-gray-400 text-sm uppercase tracking-widest mb-12">Last Updated: March 2026</p>
          
          <div className="space-y-8 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. What Are Cookies?</h2>
              <p>
                Cookies are small text files that are stored on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Cookies</h2>
              <p>
                Investo Key uses cookies for several reasons:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Essential Cookies: These are necessary for the website to function correctly.</li>
                <li>Analytical Cookies: These help us understand how visitors interact with our website.</li>
                <li>Functional Cookies: These allow the website to remember choices you make (such as your language).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Managing Cookies</h2>
              <p>
                Most web browsers allow you to control cookies through their settings. You can set your browser to block all cookies or to notify you when a cookie is being set. However, please note that blocking all cookies may affect your ability to use certain features of our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Third-Party Cookies</h2>
              <p>
                In addition to our own cookies, we may also use various third-party cookies to report usage statistics of the website and deliver advertisements on and through the website.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CookiePolicy;
