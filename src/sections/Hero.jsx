import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { FaArrowDown } from "react-icons/fa";
import profileImg from "../assets/Nithish.png";

const Hero = ({ onContactClick }) => {
  const roles = [
    "Full Stack Developer",
    "AWS Serverless Developer",
    "Backend Developer (Node.js)",
    "Cloud Engineer"
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${profileImg})` }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col justify-center h-screen px-6 md:px-8">
        
        {/* Main Content - Centered */}
        <div className="max-w-4xl mx-auto text-center pt-48 md:pt-56 lg:pt-64">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-tight mb-4">
              Hi, I&apos;m <span className="text-accent">Nithish</span>
            </h1>
            
            {/* Rotating Roles */}
            <div className="mt-6 h-12 sm:h-14 md:h-16 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentRoleIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-white text-lg sm:text-xl md:text-2xl font-light"
                >
                  {roles[currentRoleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* About Content */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-muted text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8 mt-6"
            >
              I focus on building fast, elegant, and scalable products
              that help businesses grow their online presence.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <button 
                onClick={onContactClick}
                className="bg-accent px-8 py-3 rounded-lg text-black font-medium hover:opacity-90 transition-opacity"
              >
                Let&apos;s Work Together →
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
         
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FaArrowDown className="text-sm" />
          </motion.div>
        </motion.div>
       
      </div>
    </section>
  );
};

export default Hero;
