import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "The Danceworx changed my life. The instructors are world-class and the energy is unmatched. It's more than a studio, it's a family.",
    author: "Farah Khan",
    role: "Choreographer & Director",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
  },
  {
    quote: "I've trained all over the world, but the technique and passion I found here in Mumbai is truly special. Highly recommended for serious dancers.",
    author: "Lara Dutta Bhupathi",
    role: "Actor & Former Miss Universe",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop"
  },
  {
    quote: "My daughter started here at age 5. Now she's 15 and dancing professionally. The foundation they build is incredible.",
    author: "Sairah Kabir",
    role: "Proud Parent",
    img: "https://images.unsplash.com/photo-1508214751196-bfd140925c41?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FF3366]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-sm font-semibold text-[#FF3366] uppercase tracking-[0.2em] mb-4">
            Voices of Our Community
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
            Stories of <br />
            <span className="text-gray-500">Transformation</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="bg-[#141414] p-10 rounded-3xl border border-white/5 relative group hover:border-white/20 transition-colors"
            >
              <Quote className="text-[#FF3366]/20 w-16 h-16 absolute top-6 right-6 group-hover:text-[#FF3366]/40 transition-colors" />
              
              <p className="text-gray-300 text-lg leading-relaxed mb-10 relative z-10 font-serif italic">
                "{t.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={t.img}
                  alt={t.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#FF3366]"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="text-white font-bold tracking-wide">{t.author}</h5>
                  <p className="text-sm text-[#FF3366] uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
