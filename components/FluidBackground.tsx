
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const StarField = React.memo(() => {
  // Reduced star count slightly for mobile performance
  const stars = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 3 + 4, // Slower duration = less CPU updates
      delay: Math.random() * 2,
      opacity: Math.random() * 0.5 + 0.3
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white will-change-[opacity,transform]"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            transform: 'translateZ(0)' // Force GPU
          }}
          animate={{
            opacity: [star.opacity, 1, star.opacity],
            scale: [1, 1.2, 1], // Reduced scale range
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
});

const FluidBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#31326f]">
      {/* Base Gradient - Static */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#31326f] via-[#28295c] to-[#1f2048]" />
      
      <StarField />

      {/* 
        PERFORMANCE FIX: 
        Instead of using standard divs with high `filter: blur(40px)`, 
        we use radial-gradients. Rendering a gradient is much cheaper 
        for the browser than calculating a blur filter on every frame.
      */}

      {/* Blob 1: Mint */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] rounded-full mix-blend-screen opacity-20 will-change-transform"
        style={{ 
          background: 'radial-gradient(circle, rgba(168,251,211,0.8) 0%, rgba(168,251,211,0) 70%)',
          transform: 'translateZ(0)' 
        }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 20, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Blob 2: Teal */}
      <motion.div
        className="absolute top-[20%] right-[-20%] w-[90vw] h-[70vw] rounded-full mix-blend-screen opacity-15 will-change-transform"
        style={{ 
          background: 'radial-gradient(circle, rgba(79,183,179,0.8) 0%, rgba(79,183,179,0) 70%)',
          transform: 'translateZ(0)'
        }}
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 40, -20, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Blob 3: Periwinkle */}
      <motion.div
        className="absolute bottom-[-20%] left-[10%] w-[70vw] h-[70vw] rounded-full mix-blend-screen opacity-15 will-change-transform"
        style={{ 
          background: 'radial-gradient(circle, rgba(99,122,185,0.8) 0%, rgba(99,122,185,0) 70%)',
          transform: 'translateZ(0)'
        }}
        animate={{
          x: [0, 60, -60, 0],
          y: [0, -40, 40, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Static Grain Overlay - Use opacity to control intensity instead of blend mode on weak devices if needed */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none"></div>
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/10 to-black/60 pointer-events-none" />
    </div>
  );
};

// Memoize to prevent re-renders when parent state (like modal open) changes
export default React.memo(FluidBackground);
