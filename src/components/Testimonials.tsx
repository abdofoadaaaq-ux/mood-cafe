import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { testimonials } from "../data/siteData";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-sm ${i < rating ? "text-gold-500" : "text-coffee-600"}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="testimonials" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-coffee-800/30 via-coffee-900 to-coffee-900" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-500 text-sm font-cairo tracking-widest uppercase">
            ماذا يقول عملاؤنا
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cairo font-bold text-cream-50 mt-3 mb-4">
            آراء العملاء
          </h2>
          <div className="w-20 h-1 bg-gradient-to-l from-gold-500 to-gold-400 mx-auto rounded-full" />
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * index }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 sm:p-8 hover:shadow-xl hover:shadow-gold-500/5 transition-all duration-500"
            >
              {/* Quote icon */}
              <div className="text-gold-500/30 text-5xl font-playfair leading-none mb-4">
                "
              </div>

              {/* Text */}
              <p className="text-coffee-200 text-sm sm:text-base font-cairo leading-relaxed mb-6">
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500/20 to-coffee-700 flex items-center justify-center text-2xl border-2 border-gold-500/20">
                  {t.avatar}
                </div>
                <div className="flex-1">
                  <h4 className="text-cream-50 font-cairo font-bold text-sm">
                    {t.name}
                  </h4>
                  <p className="text-coffee-400 text-xs font-cairo">{t.role}</p>
                </div>
                <StarRating rating={t.rating} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
