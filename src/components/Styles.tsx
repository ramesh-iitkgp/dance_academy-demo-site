import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const styles = [
  {
    title: 'Contemporary',
    desc: 'Fluid, expressive, and emotionally driven movement.',
    img: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=2574&auto=format&fit=crop',
  },
  {
    title: 'Jazz',
    desc: 'High energy, sharp technique, and rhythmic precision.',
    img: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?q=80&w=2670&auto=format&fit=crop',
  },
  {
    title: 'Ballet',
    desc: 'The foundation of dance. Grace, strength, and discipline.',
    img: 'https://images.unsplash.com/photo-1516477267429-1411a5280df0?q=80&w=2670&auto=format&fit=crop',
  },
  {
    title: 'Hip Hop',
    desc: 'Street styles, grooves, and urban choreography.',
    img: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?q=80&w=2670&auto=format&fit=crop',
  },
];

export default function Styles() {
  return (
    <section id="styles" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold text-[#FF3366] uppercase tracking-[0.2em] mb-4">
              Our Disciplines
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
              Master the Art of <br />
              <span className="text-gray-500">Every Style</span>
            </h3>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gray-400 hover:text-white transition-colors mt-8 md:mt-0 group">
            View All Styles
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {styles.map((style, index) => (
            <motion.div
              key={style.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={style.img}
                alt={style.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-2xl font-serif font-bold text-white mb-2">{style.title}</h4>
                <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {style.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
