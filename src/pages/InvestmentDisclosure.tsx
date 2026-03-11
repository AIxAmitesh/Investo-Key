import { motion } from "motion/react";

const InvestmentDisclosure = () => {
  return (
    <div className="pt-32 pb-24 bg-black text-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-8">Investment <span className="text-gold">Disclosure</span></h1>
          <p className="text-gray-400 text-sm uppercase tracking-widest mb-12">Last Updated: March 2026</p>
          
          <div className="space-y-8 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. No Investment Advice</h2>
              <p>
                The information provided on this website is for informational purposes only and does not constitute investment, financial, legal, or tax advice. Investo Key is not an investment advisor, and the content here should not be taken as a recommendation to buy or sell any security or property.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Risk of Loss</h2>
              <p>
                All investments involve risk, including the potential loss of principal. Real estate investments are particularly subject to market fluctuations, liquidity risks, and changes in economic conditions. Past performance is not indicative of future results.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Accuracy of Information</h2>
              <p>
                While we strive to provide accurate and up-to-date information, Investo Key makes no representations or warranties as to the completeness or accuracy of any information provided by third parties or linked from this site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Forward-Looking Statements</h2>
              <p>
                This website may contain forward-looking statements that involve risks and uncertainties. Actual results may differ materially from those anticipated in these statements. You should not place undue reliance on any forward-looking statements.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default InvestmentDisclosure;
