import React from 'react';
import { motion } from 'framer-motion';
import { useParallax } from 'react-scroll-parallax';

export function ParallaxHero() {
  const parallax = useParallax<HTMLDivElement>({
    speed: -20,
    translateY: [0, 50],
  });

  return (
    <div className="relative h-screen">
      <div ref={parallax.ref} className="absolute inset-0">
        <div className="cosmic-bg w-full h-full" />
      </div>
      <div className="relative z-10 h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center px-4 max-w-4xl"
        >
          <h1 className="text-4xl md:text-7xl font-bold mb-6 text-celestial-accent">
            Unlock Your Cosmic Destiny
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Ancient Vedic wisdom for modern life guidance
          </p>
          <motion.a
            href="#contact"
            className="inline-block px-8 py-4 bg-gradient-cosmic rounded-full text-white font-semibold border border-celestial-accent/30 hover:border-celestial-accent/60"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Begin Your Journey
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}