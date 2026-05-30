import { motion } from "framer-motion";

export default function Footer() {
  const socialLinks = [
    { icon: "📘", label: "Facebook", href: "https://facebook.com/moodcoffee" },
    { icon: "📸", label: "Instagram", href: "https://instagram.com/moodcoffee" },
    { icon: "🐦", label: "Twitter", href: "https://twitter.com/moodcoffee" },
    { icon: "📱", label: "TikTok", href: "https://tiktok.com/@moodcoffee" },
  ];

  const quickLinks = [
    { label: "الرئيسية", href: "#hero" },
    { label: "المنيو", href: "#menu" },
    { label: "من نحن", href: "#about" },
    { label: "العروض", href: "#offers" },
    { label: "تواصل معنا", href: "#contact" },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Top border */}
      <div className="w-full h-px bg-gradient-to-l from-transparent via-gold-500/30 to-transparent" />

      <div className="bg-coffee-900/80 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">☕</span>
                <span className="font-playfair text-2xl font-bold text-gold-500">
                  Mood Coffee
                </span>
              </div>
              <p className="text-coffee-300 text-sm font-cairo leading-relaxed mb-6">
                أفضل تجربة قهوة في سوهاج. نقدم لك أجواء دافئة ومشروبات مميزة
                وحلويات شهية في مكان عصري وأنيق.
              </p>
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 glass-light rounded-full flex items-center justify-center hover:bg-gold-500/10 transition-all"
                    aria-label={social.label}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-cream-50 font-cairo font-bold text-lg mb-4">
                روابط سريعة
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-coffee-300 text-sm font-cairo hover:text-gold-400 transition-colors flex items-center gap-2"
                    >
                      <span className="text-gold-500/50 text-xs">◆</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Working Hours */}
            <div>
              <h4 className="text-cream-50 font-cairo font-bold text-lg mb-4">
                ساعات العمل
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-coffee-300 text-sm font-cairo">السبت - الخميس</span>
                  <span className="text-gold-400 text-sm font-cairo">8:00 ص - 12:00 م</span>
                </div>
                <div className="w-full h-px bg-coffee-700" />
                <div className="flex justify-between items-center">
                  <span className="text-coffee-300 text-sm font-cairo">الجمعة</span>
                  <span className="text-gold-400 text-sm font-cairo">2:00 م - 12:00 م</span>
                </div>
                <div className="w-full h-px bg-coffee-700" />
                <div className="mt-4 glass-light rounded-xl p-4">
                  <p className="text-coffee-200 text-xs font-cairo text-center">
                    📍 شارع الجمهورية، سوهاج، مصر
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-coffee-700/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-coffee-400 text-xs font-cairo">
              © {new Date().getFullYear()} Mood Coffee. جميع الحقوق محفوظة.
            </p>
            <p className="text-coffee-500 text-xs font-cairo flex items-center gap-1">
              صنع بـ <span className="text-red-400">❤</span> في سوهاج
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
