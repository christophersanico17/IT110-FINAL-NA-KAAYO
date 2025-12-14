import React from 'react';
import { motion } from 'framer-motion';

const Regions = () => {
  const regions = [
    { name: 'Kanto', description: 'The original region', icon: '🏔️' },
    { name: 'Johto', description: 'Home to many new Pokémon', icon: '🌳' },
    { name: 'Hoenn', description: 'Tropical islands and contests', icon: '🏖️' },
    { name: 'Sinnoh', description: 'Snowy mountains and myths', icon: '❄️' },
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
        className="text-3xl font-bold text-center mb-8 text-purple-600"
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        Pokémon Regions
      </motion.h2>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {regions.map((region, index) => (
          <motion.div
            key={region.name}
            className="bg-white p-4 rounded-lg shadow-md text-center cursor-pointer"
            variants={{
              hidden: { opacity: 0, y: 50, scale: 0.8 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              transition: { duration: 0.3 },
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="text-4xl mb-2"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              {region.icon}
            </motion.div>
            <h3 className="font-semibold">{region.name}</h3>
            <p className="text-sm text-gray-600">{region.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Regions;
