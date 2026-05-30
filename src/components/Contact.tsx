import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  const contactInfo = [
    {
      icon: "📞",
      title: "اتصل بنا",
      value: "01234567890",
      link: "tel:+201234567890",
    },
    {
      icon: "💬",
      title: "واتساب",
      value: "01234567890",
      link: "https://wa.me/201234567890",
    },
    {
      icon: "📍",
      title: "العنوان",
      value: "شارع الجمهورية، سوهاج، مصر",
      link: "#",
    },
    {
      icon: "🕐",
      title: "ساعات العمل",
      value: "يوميًا من 8 صباحًا - 12 مساءً",
      link: "#",
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-coffee-900 via-coffee-800/20 to-coffee-900" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-500 text-sm font-cairo tracking-widest uppercase">
            نحب نسمع منك
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-cairo font-bold text-cream-50 mt-3 mb-4">
            تواصل معنا
          </h2>
          <div className="w-20 h-1 bg-gradient-to-l from-gold-500 to-gold-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={i}
                  href={info.link}
                  target={info.link.startsWith("http") ? "_blank" : undefined}
                  rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass rounded-2xl p-5 hover:shadow-lg hover:shadow-gold-500/5 transition-all group block"
                >
                  <div className="text-3xl mb-3">{info.icon}</div>
                  <h4 className="text-cream-50 font-cairo font-bold text-sm mb-1">
                    {info.title}
                  </h4>
                  <p className="text-coffee-300 text-xs font-cairo group-hover:text-gold-400 transition-colors">
                    {info.value}
                  </p>
                </motion.a>
              ))}
            </div>

            {/* Google Maps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="rounded-2xl overflow-hidden border border-gold-500/10 shadow-xl"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114587.28398505!2d31.57!3d26.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14450a4e1a5c7e1f%3A0x4027a6dcd5f2f2f0!2sSohag%2C%20Sohag%20Governorate%2C%20Egypt!5e0!3m2!1sen!2s!4v1700000000000"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mood Coffee Location"
              />
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl font-cairo font-bold text-cream-50 mb-2">
                أرسل لنا رسالة
              </h3>
              <p className="text-coffee-400 text-sm font-cairo mb-6">
                سنرد عليك في أقرب وقت ممكن
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-coffee-200 text-sm font-cairo mb-2 block">
                    الاسم
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="اكتب اسمك هنا"
                    className="w-full bg-coffee-800/50 border border-coffee-600/30 rounded-xl px-4 py-3 text-cream-50 font-cairo text-sm placeholder:text-coffee-500 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="text-coffee-200 text-sm font-cairo mb-2 block">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="example@email.com"
                    dir="ltr"
                    className="w-full bg-coffee-800/50 border border-coffee-600/30 rounded-xl px-4 py-3 text-cream-50 font-cairo text-sm placeholder:text-coffee-500 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all text-right"
                  />
                </div>

                <div>
                  <label className="text-coffee-200 text-sm font-cairo mb-2 block">
                    رسالتك
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="اكتب رسالتك هنا..."
                    className="w-full bg-coffee-800/50 border border-coffee-600/30 rounded-xl px-4 py-3 text-cream-50 font-cairo text-sm placeholder:text-coffee-500 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/20 transition-all resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-l from-gold-500 to-gold-400 text-coffee-900 py-3.5 rounded-xl font-cairo font-bold text-base shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 transition-shadow"
                >
                  {submitted ? "✓ تم الإرسال بنجاح!" : "إرسال الرسالة"}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
