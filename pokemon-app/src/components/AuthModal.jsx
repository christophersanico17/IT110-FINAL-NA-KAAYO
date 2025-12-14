import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AuthModal = ({ show, onClose, type }) => {
  const isLogin = type === 'login';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.h3
              className="text-2xl font-bold mb-4"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {isLogin ? 'Login' : 'Register'}
            </motion.h3>
            <form>
              {!isLogin && (
                <motion.div
                  className="mb-4"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block text-gray-700 mb-2">Name</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-lg" placeholder="Enter your name" />
                </motion.div>
              )}
              <motion.div
                className="mb-4"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: isLogin ? 0.1 : 0.3 }}
              >
                <label className="block text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full px-3 py-2 border rounded-lg" placeholder="Enter your email" />
              </motion.div>
              <motion.div
                className="mb-4"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: isLogin ? 0.2 : 0.4 }}
              >
                <label className="block text-gray-700 mb-2">Password</label>
                <input type="password" className="w-full px-3 py-2 border rounded-lg" placeholder="Enter your password" />
              </motion.div>
              {!isLogin && (
                <motion.div
                  className="mb-4"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <label className="block text-gray-700 mb-2">Confirm Password</label>
                  <input type="password" className="w-full px-3 py-2 border rounded-lg" placeholder="Confirm your password" />
                </motion.div>
              )}
              <motion.button
                type="submit"
                className={`w-full py-2 rounded-lg hover:bg-opacity-90 ${isLogin ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-green-600 text-white hover:bg-green-700'}`}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: isLogin ? 0.3 : 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLogin ? 'Login' : 'Register'}
              </motion.button>
            </form>
            <motion.p
              className="mt-4 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: isLogin ? 0.4 : 0.7 }}
            >
              {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
              <span className="text-blue-600 cursor-pointer hover:underline">
                {isLogin ? 'Register' : 'Login'}
              </span>
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
