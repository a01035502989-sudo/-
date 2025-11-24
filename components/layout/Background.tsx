import React from 'react';
import { motion } from 'framer-motion';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 bg-[#0F172A] overflow-hidden">
      {/* Aurora Effect 1 */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600 rounded-full mix-blend-screen filter blur-[100px] opacity-30"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* Aurora Effect 2 */}
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-cyan-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20"
        animate={{
          x: [0, -40, 0],
          y: [0, -60, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
       {/* Aurora Effect 3 */}
       <motion.div
        className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-blue-800 rounded-full mix-blend-screen filter blur-[120px] opacity-20"
        animate={{
          x: [0, 20, 0],
          y: [0, 20, 0],
          scale: [0.9, 1.1, 0.9],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default Background;