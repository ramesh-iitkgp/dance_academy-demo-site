import { motion } from 'motion/react';
import { ArrowRight, Video, Users, Calendar, MapPin } from 'lucide-react';

const classTypes = [
  {
    title: 'Studio Classes',
    icon: <Users size={32} className="text-[#FF3366]" />,
    desc: 'In-person training at our state-of-the-art facilities in Mumbai & Delhi. Experience the energy of a live class.',
    features: ['Professional sprung floors', 'Mirrored studios', 'Live feedback', 'Community vibe'],
  },
  {
    title: 'Online Classes',
    icon: <Video size={32} className="text-[#FF3366]" />,
    desc: 'Learn from anywhere in the world. High-quality interactive sessions designed for remote learning.',
    features: ['HD streaming', 'Interactive Q&A', 'Recorded sessions', 'Flexible timings'],
  },
];

export default function Classes() {
  return (
    <section id="classes" className="py-24 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-[#FF3366] uppercase tracking-[0.2em] mb-4">
            Ways to Learn
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
            Dance on Your <br />
            <span className="text-gray-500">Own Terms</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {classTypes.map((type, index) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-10 hover:border-[#FF3366]/50 transition-colors duration-500 group"
            >
              <div className="w-16 h-16 bg-[#1A1A1A] rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                {type.icon}
              </div>
              <h4 className="text-3xl font-serif font-bold text-white mb-4">{type.title}</h4>
              <p className="text-gray-400 leading-relaxed mb-8">
                {type.desc}
              </p>
              
              <ul className="space-y-4 mb-10">
                {type.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 bg-[#FF3366] rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full bg-transparent border border-white/20 hover:bg-white hover:text-black text-white px-6 py-4 rounded-full text-sm font-semibold transition-all uppercase tracking-widest flex items-center justify-center gap-2">
                Explore {type.title.split(' ')[0]}
                <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Quick Info Bar */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-16">
          <div className="flex flex-col items-center text-center">
            <Calendar className="text-gray-500 mb-4" size={24} />
            <h5 className="text-white font-bold uppercase tracking-wider mb-2">Flexible Schedule</h5>
            <p className="text-sm text-gray-400">Classes running 7 days a week, morning to evening.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Users className="text-gray-500 mb-4" size={24} />
            <h5 className="text-white font-bold uppercase tracking-wider mb-2">All Ages & Levels</h5>
            <p className="text-sm text-gray-400">From absolute beginners to advanced professionals.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <MapPin className="text-gray-500 mb-4" size={24} />
            <h5 className="text-white font-bold uppercase tracking-wider mb-2">Prime Locations</h5>
            <p className="text-sm text-gray-400">Studios in Mumbai (Andheri, Bandra) & Delhi NCR.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
