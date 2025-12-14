import React from 'react';
import { motion } from 'framer-motion';

const Discover = () => {
  const cards = [
    { name: 'Pikachu', description: 'Electric type Pokémon known for its cuteness and power.', icon: '⚡' },
    { name: 'Charizard', description: 'Fire/Flying type Pokémon, a fan favorite.', icon: '🔥' },
    { name: 'Bulbasaur', description: 'Grass/Poison type, the starter Pokémon.', icon: '🌱' },
  ];

  return (
    <motion.section
      className="mb-16"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="text-3xl font-bold text-center mb-8 text-blue-600"
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        Discover Pokémon
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <motion.article
            key={card.name}
            className="bg-white p-6 rounded-lg shadow-md cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="text-4xl mb-2"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              {card.icon}
            </motion.div>
            <h3 className="text-xl font-semibold mb-2">{card.name}</h3>
            <p className="text-gray-600 mb-4">{card.description}</p>
            <motion.button
              className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              Learn More
            </motion.button>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
};

export default Discover;
