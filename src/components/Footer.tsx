import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <a href="#" className="text-3xl font-serif font-bold tracking-wider text-white mb-6 block">
              THE DANCE<span className="text-[#FF3366]">WORX</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Empowering dancers across India since 1998. Join our community and discover the joy of movement, expression, and discipline.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#FF3366] hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#FF3366] hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#FF3366] hover:text-white transition-all">
                <Youtube size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#FF3366] hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-[#FF3366] transition-colors text-sm uppercase tracking-wider">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#FF3366] transition-colors text-sm uppercase tracking-wider">Our Instructors</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#FF3366] transition-colors text-sm uppercase tracking-wider">Class Schedule</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#FF3366] transition-colors text-sm uppercase tracking-wider">Pricing & Packages</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#FF3366] transition-colors text-sm uppercase tracking-wider">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="text-[#FF3366] shrink-0 mt-0.5" />
                <span>123 Dance Avenue, Andheri West, Mumbai, Maharashtra 400053</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={18} className="text-[#FF3366] shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={18} className="text-[#FF3366] shrink-0" />
                <span>hello@thedanceworx.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get the latest news, updates, and special offers.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF3366] transition-colors"
                required
              />
              <button 
                type="submit" 
                className="bg-[#FF3366] hover:bg-[#E62E5C] text-white px-4 py-3 rounded-lg text-sm font-semibold transition-colors uppercase tracking-wider"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs uppercase tracking-wider">
            © {new Date().getFullYear()} The Danceworx. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white text-xs uppercase tracking-wider transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs uppercase tracking-wider transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
