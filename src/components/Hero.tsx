import { motion } from "framer-motion";

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/18150815/pexels-photo-18150815.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920')`,
          }}
        />
        {/* Dark overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-900/80 via-coffee-900/60 to-coffee-900" />
        <div className="absolute inset-0 bg-gradient-to-l from-coffee-900/50 to-transparent" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gold-500/30"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-2 glass-light px-5 py-2 rounded-full mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
          <span className="text-gold-400 text-sm font-cairo">سوهاج - مصر</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-cairo font-bold leading-tight mb-6"
        >
          <span className="text-cream-50">أفضل تجربة </span>
          <span className="text-gold-500 font-playfair italic">قهوة</span>
          <br />
          <span className="text-cream-50">في سوهاج</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-coffee-200 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 font-cairo leading-relaxed"
        >
          استمتع بأجواء دافئة ومشروبات مميزة وحلويات شهية في قلب مدينة سوهاج.
          <br className="hidden sm:block" />
          المكان المثالي للعمل، الدراسة، أو الاسترخاء.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="https://wa.me/201234567890"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(201, 169, 110, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="group relative bg-gradient-to-l from-gold-500 to-gold-400 text-coffee-900 px-8 py-4 rounded-full text-lg font-bold font-cairo shadow-xl shadow-gold-500/20 transition-all overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              اطلب الآن
              <span className="text-xl">←</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-l from-gold-400 to-gold-300 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.a>

          <motion.button
            onClick={() => handleScroll("#menu")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 border-2 border-gold-500/30 text-gold-400 px-8 py-4 rounded-full text-lg font-cairo font-medium hover:border-gold-500/60 hover:bg-gold-500/5 transition-all"
          >
            شاهد المنيو
            <span className="text-xl group-hover:translate-x-[-4px] transition-transform">☕</span>
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-16 flex items-center justify-center gap-8 sm:gap-12"
        >
          {[
            { number: "+500", label: "عميل سعيد" },
            { number: "+25", label: "مشروب مميز" },
            { number: "4.9", label: "تقييم العملاء" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-gold-500 font-playfair">
                {stat.number}
              </div>
              <div className="text-coffee-300 text-xs sm:text-sm font-cairo mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-coffee-400 text-xs font-cairo">اكتشف المزيد</span>
          <div className="w-5 h-8 border-2 border-coffee-500 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-gold-500 rounded-full mt-1"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
