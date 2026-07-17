'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Leaf, Instagram, Twitter, Menu } from 'lucide-react';

import heroImg from '@/src/assets/images/hero_floral_cinematic_1784265816569.jpg';
import post1Img from '@/src/assets/images/post_white_orchid_1784265827328.jpg';
import post2Img from '@/src/assets/images/post_pink_peony_1784265838104.jpg';
import post3Img from '@/src/assets/images/post_blue_wildflower_1784265849351.jpg';

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-[#0B0D0B] text-[#E0E2DF] overflow-hidden" ref={containerRef}>
      {/* Navigation - Glassmorphism */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-0 inset-x-0 z-50 h-20 flex items-center justify-between px-10 border-b border-white/5 bg-black/20 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 text-white">
          <Leaf className="w-5 h-5" />
          <span className="text-xs tracking-[0.4em] font-light uppercase">Aura</span>
        </div>
        <div className="hidden md:flex gap-10 text-[10px] tracking-[0.3em] font-medium uppercase text-white/50">
          <a href="#gallery" className="text-white border-b border-white pb-1">Gallery</a>
          <a href="#editorials" className="hover:text-white transition-colors">Editorials</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
        </div>
        <button className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
          <Menu className="w-4 h-4 text-white/80" />
        </button>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <Image
            src={heroImg}
            alt="Cinematic Dahlia"
            fill
            className="object-cover opacity-40"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1c1a]/50 to-[#0B0D0B]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0B] via-transparent to-transparent" />
        </motion.div>

        <div className="relative z-10 p-10 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-2xl flex flex-col items-center text-center px-8 py-12 md:px-16 mt-20 mx-4 max-w-3xl">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[9px] tracking-[0.4em] uppercase bg-white/10 px-3 py-1 rounded-full">Featured Series</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="font-serif text-5xl md:text-7xl font-light leading-tight mb-6 tracking-tight text-white"
          >
            Ephemeral
            <br />
            <span className="italic text-white/60">Beauty</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-sm text-white/60 leading-relaxed max-w-lg mb-8"
          >
            A cinematic exploration of floral architecture and botanical grace. A study of light, texture, and the passing of seasons.
          </motion.p>
          <button className="px-8 py-3 bg-white text-black text-[10px] font-bold tracking-[0.2em] uppercase rounded-full hover:bg-opacity-90 transition-all">
            Explore Series
          </button>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 mix-blend-difference text-white"
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-white/30 overflow-hidden relative">
            <motion.div 
              animate={{ y: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute inset-0 bg-white"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Editorials */}
      <section id="editorials" className="relative z-20 py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <div className="text-[10px] tracking-[0.5em] uppercase opacity-30 mb-6">Latest Journal Entries</div>
            <h2 className="font-serif text-4xl md:text-6xl text-white font-light">Latest <br/><span className="text-white/40 italic">Editorials</span></h2>
          </div>
          <p className="text-xs text-white/40 max-w-sm leading-relaxed">
            Discover our curated collection of botanical studies. Each piece is a masterclass in composition, lighting, and natural form.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Post 1 */}
          <motion.article 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="group cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden mb-8 rounded-none">
              <Image
                src={post1Img}
                alt="White Orchid Arrangement"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
            </div>
            <div className="flex justify-between items-end mb-3">
              <span className="text-[9px] tracking-widest text-[#8A9A8A] font-medium">MAY 12</span>
              <span className="text-[9px] tracking-widest opacity-30 uppercase">Ikebana</span>
            </div>
            <h3 className="font-serif text-xl font-light mb-2 group-hover:text-white text-[#E0E2DF] transition-colors">The Stillness of White Orchids</h3>
            <p className="text-xs text-white/40 leading-relaxed line-clamp-2">A minimalist study exploring the delicate balance and negative space inherent in traditional arrangements.</p>
          </motion.article>

          {/* Post 2 */}
          <motion.article 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group cursor-pointer flex flex-col mt-0 md:mt-20 lg:mt-32"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden mb-8 rounded-none">
              <Image
                src={post2Img}
                alt="Pink Peony"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
            </div>
            <div className="flex justify-between items-end mb-3">
              <span className="text-[9px] tracking-widest text-[#8A9A8A] font-medium">MAY 08</span>
              <span className="text-[9px] tracking-widest opacity-30 uppercase">Macro</span>
            </div>
            <h3 className="font-serif text-xl font-light mb-2 group-hover:text-white text-[#E0E2DF] transition-colors">Dew on Pale Peonies</h3>
            <p className="text-xs text-white/40 leading-relaxed line-clamp-2">Capturing the morning moisture and the soft, velvet textures of blooming peonies in dramatic light.</p>
          </motion.article>

          {/* Post 3 */}
          <motion.article 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="group cursor-pointer flex flex-col md:col-span-2 lg:col-span-1 mt-0 md:mt-10 lg:mt-0"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden mb-8 rounded-none">
              <Image
                src={post3Img}
                alt="Wild Blue Cornflowers"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
            </div>
            <div className="flex justify-between items-end mb-3">
              <span className="text-[9px] tracking-widest text-[#8A9A8A] font-medium">APR 24</span>
              <span className="text-[9px] tracking-widest opacity-30 uppercase">Abstract</span>
            </div>
            <h3 className="font-serif text-xl font-light mb-2 group-hover:text-white text-[#E0E2DF] transition-colors">Whispers in the Wind</h3>
            <p className="text-xs text-white/40 leading-relaxed line-clamp-2">A long exposure capturing the ethereal movement of wild cornflowers as dusk approaches.</p>
          </motion.article>
        </div>
      </section>

      {/* Featured Single Image / Glassmorphism call to action */}
      <section className="relative py-32 px-6 md:px-12 flex items-center justify-center min-h-[80vh] overflow-hidden bg-[#0F110F]">
        <div className="absolute inset-0 z-0">
          <Image
            src={post1Img}
            alt="Background Abstract"
            fill
            className="object-cover opacity-10 blur-xl scale-110"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-4xl w-full p-10 md:p-16 rounded-2xl bg-white/5 backdrop-blur-3xl border border-white/10 flex flex-col md:flex-row items-center gap-12 shadow-2xl"
        >
          <div className="flex-1 space-y-6">
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light">Join the <br/><span className="italic text-white/50">Inner Circle</span></h2>
            <p className="text-xs text-white/40 leading-relaxed max-w-sm">
              Subscribe to receive curated galleries, exclusive print releases, and musings on the art of botanical photography delivered directly to your inbox.
            </p>
            <div className="flex gap-4 w-full max-w-sm mt-8">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="flex-1 bg-transparent border-b border-white/20 focus:border-white/60 text-white placeholder:text-white/30 text-xs tracking-widest outline-none pb-2 transition-colors"
              />
              <button className="flex items-center justify-center px-6 py-2 rounded-full bg-white text-black hover:bg-opacity-90 transition-colors text-[10px] font-bold tracking-[0.2em] uppercase">
                Join
              </button>
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-[4/5] relative rounded-none overflow-hidden hidden md:block border border-white/10">
             <Image
                src={heroImg}
                alt="Highlight"
                fill
                className="object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-10 px-10 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#0B0D0B]">
        <div className="text-[9px] tracking-[0.3em] uppercase opacity-40">
          © {new Date().getFullYear()} Aura Floral Blog
        </div>
        <div className="flex gap-4">
          <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity text-white">
            <Instagram className="w-3 h-3" />
          </a>
          <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity text-white">
            <Twitter className="w-3 h-3" />
          </a>
        </div>
      </footer>
    </div>
  );
}
