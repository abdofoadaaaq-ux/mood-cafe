import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { menuItems } from "../data/siteData";

const categories = [
  { key: "all", label: "الكل" },
  { key: "hot", label: "مشروبات ساخنة" },
  { key: "cold", label: "مشروبات باردة" },
  { key: "dessert", label: "حلويات" },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filtered =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-coffee-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-coffee-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-500 text-sm font-cairo tracking-widest uppercase">
            قائمة المشروبات والحلويات
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cairo font-bold text-cream-50 mt-3 mb-4">
            المنيو
          </h2>
          <div className="w-20 h-1 bg-gradient-to-l from-gold-500 to-gold-400 mx-auto rounded-full" />
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-6 py-2.5 rounded-full text-sm font-cairo font-medium transition-all duration-300 ${
                activeCategory === cat.key
                  ? "bg-gradient-to-l from-gold-500 to-gold-400 text-coffee-900 shadow-lg shadow-gold-500/20"
                  : "glass-light text-coffee-200 hover:text-gold-400 hover:border-gold-500/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ y: -8 }}
              className="group glass rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/80 to-transparent" />
                
                {/* Price badge */}
                <div className="absolute top-3 left-3 bg-gold-500 text-coffee-900 px-3 py-1 rounded-full text-sm font-bold font-cairo shadow-lg">
                  {item.price} ج.م
                </div>

                {/* Category badge */}
                <div className="absolute top-3 right-3 glass-light px-3 py-1 rounded-full text-xs font-cairo text-gold-400">
                  {item.category === "hot" ? "ساخن 🔥" : item.category === "cold" ? "بارد ❄️" : "حلويات 🍰"}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-cairo font-bold text-cream-50">
                    {item.name}
                  </h3>
                  <span className="text-xs text-coffee-400 font-inter">
                    {item.nameEn}
                  </span>
                </div>
                <p className="text-coffee-300 text-sm font-cairo leading-relaxed">
                  {item.description}
                </p>

                {/* Order button */}
                <motion.a
                  href="https://wa.me/201234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400 text-sm font-cairo font-medium hover:bg-gold-500/20 hover:border-gold-500/40 transition-all"
                >
                  اطلب الآن
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
