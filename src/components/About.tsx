import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const features = [
  { icon: "🌐", title: "WiFi مجاني", desc: "إنترنت سريع لعملك ودراستك" },
  { icon: "🪑", title: "جلسات مريحة", desc: "تصميم داخلي عصري ومريح" },
  { icon: "💻", title: "مساحة عمل", desc: "مكان مثالي للعمل والإبداع" },
  { icon: "🎵", title: "موسيقى هادئة", desc: "أجواء مريحة وموسيقى مختارة" },
  { icon: "📚", title: "ركن القراءة", desc: "مكتبة صغيرة للقراء" },
  { icon: "🅿️", title: "مواقف سيارات", desc: "موقف خاص لراحتك" },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-coffee-900 via-coffee-800/30 to-coffee-900" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/40">
              <img
                src="https://images.pexels.com/photos/11387970/pexels-photo-11387970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="داخل كافيه Mood Coffee"
                loading="lazy"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/60 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -left-4 sm:left-6 glass rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gold-500/20 rounded-full flex items-center justify-center text-2xl">
                  ⭐
                </div>
                <div>
                  <div className="text-gold-500 font-bold font-cairo text-lg">4.9/5</div>
                  <div className="text-coffee-300 text-xs font-cairo">تقييم العملاء</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-gold-500 text-sm font-cairo tracking-widest uppercase">
              قصتنا
            </span>
            <h2 className="text-3xl sm:text-4xl font-cairo font-bold text-cream-50 mt-3 mb-6">
              عن <span className="text-gold-500 font-playfair italic">Mood Coffee</span>
            </h2>
            <p className="text-coffee-200 text-base sm:text-lg font-cairo leading-relaxed mb-4">
              في قلب مدينة سوهاج، أنشأنا مكانًا يجمع بين عشق القهوة وفن الضيافة. 
              <strong className="text-gold-400"> Mood Coffee </strong>
              ليس مجرد كافيه، بل تجربة متكاملة تبدأ من لحظة دخولك.
            </p>
            <p className="text-coffee-300 text-sm sm:text-base font-cairo leading-relaxed mb-8">
              نختار حبوب البن بعناية فائقة ونحمصها بأحدث التقنيات لنقدم لك كوب قهوة
              استثنائي. سواء كنت تبحث عن مكان هادئ للعمل، أو ترغب في قضاء وقت ممتع
              مع الأصدقاء، Mood Coffee هو وجهتك المثالية.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="glass-light rounded-xl p-4 text-center hover:bg-gold-500/10 transition-all cursor-default"
                >
                  <div className="text-2xl mb-2">{feature.icon}</div>
                  <h4 className="text-cream-50 text-sm font-cairo font-bold mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-coffee-400 text-xs font-cairo">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
