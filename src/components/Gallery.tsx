import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { galleryImages } from "../data/siteData";

export default function Gallery() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-coffee-900" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-500 text-sm font-cairo tracking-widest uppercase flex items-center justify-center gap-2">
            <span>📸</span> تابعنا على انستجرام
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cairo font-bold text-cream-50 mt-3 mb-4">
            من أجواء <span className="text-gold-500 font-playfair italic">Mood Coffee</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-l from-gold-500 to-gold-400 mx-auto rounded-full" />
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.03 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={img.url}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-coffee-900/0 group-hover:bg-coffee-900/50 transition-all duration-500 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <div className="w-14 h-14 rounded-full glass flex items-center justify-center">
                    <span className="text-gold-500 text-2xl">📷</span>
                  </div>
                </motion.div>
              </div>
              {/* Instagram gradient border on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gold-500/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10"
        >
          <motion.a
            href="https://instagram.com/moodcoffee"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 glass-light px-8 py-3 rounded-full text-gold-400 font-cairo font-medium hover:bg-gold-500/10 transition-all"
          >
            <span className="text-xl">📸</span>
            تابعنا على Instagram
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
