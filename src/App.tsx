/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Styles from './components/Styles';
import Classes from './components/Classes';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#FF3366] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Styles />
        <Classes />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
