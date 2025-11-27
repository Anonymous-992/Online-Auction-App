import React from 'react';
import { motion } from 'framer-motion';
import { Gavel } from 'lucide-react';
import { hammerAnimation } from '../utils/animations';

const BiddingHammer = ({ isAnimating = false, size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  return (
    <motion.div
      className="flex items-center justify-center"
      initial={hammerAnimation.initial}
      animate={isAnimating ? hammerAnimation.animate : hammerAnimation.initial}
      transition={hammerAnimation.transition}
    >
      <motion.div
        className={`${sizeClasses[size]} text-yellow-600 drop-shadow-lg`}
        animate={isAnimating ? {
          filter: [
            "drop-shadow(0 0 0px rgba(251, 191, 36, 0))",
            "drop-shadow(0 0 20px rgba(251, 191, 36, 0.8))",
            "drop-shadow(0 0 0px rgba(251, 191, 36, 0))"
          ]
        } : {}}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        <Gavel className="w-full h-full" />
      </motion.div>
      
      {/* Impact effect */}
      {isAnimating && (
        <motion.div
          className="absolute inset-0 rounded-full bg-yellow-400 opacity-30"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 2, 0] }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      )}
    </motion.div>
  );
};

export default BiddingHammer;
