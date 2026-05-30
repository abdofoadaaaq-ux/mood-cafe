import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { offers } from "../data/siteData";

export default function Offers() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="offers" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-coffee-900 to-coffee-800/50" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-500 text-sm font-cairo tracking-widest uppercase">
            عروض حصرية
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cairo font-bold text-cream-50 mt-3 mb-4">
            العروض والخصومات
          </h2>
          <div className="w-20 h-1 bg-gradient-to-l from-gold-500 to-gold-400 mx-auto rounded-full" />
          <p className="text-coffee-300 text-base sm:text-lg font-cairo mt-4 max-w-xl mx-auto">
            استفد من عروضنا المميزة واستمتع بأفضل المشروبات والحلويات بأسعار مخفضة
          </p>
        </motion.div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative glass rounded-3xl p-8 overflow-hidden hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-500"
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Badge */}
              <div className="relative">
                <span className="inline-flex items-center gap-1 bg-gold-500/15 text-gold-400 px-3 py-1 rounded-full text-xs font-cairo font-bold mb-4">
                  🔥 {offer.badge}
                </span>

                {/* Icon */}
                <div className="text-5xl mb-4">{offer.icon}</div>

                {/* Content */}
                <h3 className="text-xl font-cairo font-bold text-cream-50 mb-3">
                  {offer.title}
                </h3>
                <p className="text-coffee-300 text-sm font-cairo leading-relaxed mb-6">
                  {offer.description}
                </p>

                {/* CTA */}
                <motion.a
                  href="https://wa.me/201234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 text-gold-400 px-6 py-2.5 rounded-full text-sm font-cairo font-medium hover:bg-gold-500/20 hover:border-gold-500/40 transition-all"
                >
                  احصل على العرض
                  <span>←</span>
                </motion.a>
              </div>

              {/* Decorative circle */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gold-500/5 rounded-full group-hover:bg-gold-500/10 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
