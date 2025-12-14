import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <motion.section
      className="text-center py-16 bg-gradient-to-r from-red-500 to-yellow-500 text-black rounded-lg mb-8 relative overflow-hidden"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Floating Sprites */}
      <motion.div
        className="absolute top-4 left-4 text-4xl"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ⚡
      </motion.div>
      <motion.div
        className="absolute top-8 right-8 text-4xl"
        animate={{
          y: [0, -15, 0],
          rotate: [0, -5, 5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        🔥
      </motion.div>
      <motion.div
        className="absolute bottom-4 left-1/4 text-4xl"
        animate={{
          y: [0, -12, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      >
        💧
      </motion.div>

      <motion.h2
        className="text-4xl font-bold mb-4 drop-shadow-lg"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        Welcome to the Pokémon World
      </motion.h2>
      <motion.p
        className="text-xl mb-8 drop-shadow-md"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        Discover, evolve, and build your ultimate team!
      </motion.p>
      <motion.button
        className="bg-white text-red-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Get Started
      </motion.button>
    </motion.section>
  );
};

export default Hero;
