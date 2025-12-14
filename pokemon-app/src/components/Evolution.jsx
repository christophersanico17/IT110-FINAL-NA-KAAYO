import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Evolution = () => {
  const [currentStage, setCurrentStage] = useState(0);

  const stages = [
    { name: 'Charmander', level: 'Lv. 16 →', icon: '🔥' },
    { name: 'Charmeleon', level: 'Lv. 36 →', icon: '🔥' },
    { name: 'Charizard', level: 'Final Evolution', icon: '🔥' },
  ];

  const handleStageClick = (index) => {
    setCurrentStage(index);
  };

  return (
    <motion.section
      className="mb-16"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className="text-3xl font-bold text-center mb-8 text-green-600"
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        Pokémon Evolution
      </motion.h2>
      <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
        {stages.map((stage, index) => (
          <motion.div
            key={stage.name}
            className="bg-white p-4 rounded-lg shadow-md text-center cursor-pointer"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.1,
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              transition: { duration: 0.3 },
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleStageClick(index)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage === index ? 'active' : 'inactive'}
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -90 }}
                transition={{ duration: 0.5 }}
                className="text-4xl mb-2"
              >
                {stage.icon}
              </motion.div>
            </AnimatePresence>
            <h3 className="font-semibold">{stage.name}</h3>
            <p className="text-sm text-gray-600">{stage.level}</p>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="mt-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <p className="text-lg">Current Stage: <span className="font-bold text-green-600">{stages[currentStage].name}</span></p>
      </motion.div>
    </motion.section>
  );
};

export default Evolution;
