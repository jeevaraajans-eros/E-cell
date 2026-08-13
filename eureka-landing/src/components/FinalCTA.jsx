import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Rocket, Sparkles } from 'lucide-react';
import { CONFIG } from '../config';

const FinalCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  return (
    <section className="section-padding bg-gradient-to-br from-dark-900 via-primary-900 to-dark-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="w-96 h-96 border border-white/5 rounded-full"
          ></motion.div>
        </div>
      </div>

      <div className="container-custom relative z-10" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Floating Icons */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center space-x-8 mb-8"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0 }}
              className="w-16 h-16 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center"
            >
              <Rocket className="text-accent-400" size={32} />
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="w-16 h-16 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center"
            >
              <Sparkles className="text-primary-400" size={32} />
            </motion.div>
          </motion.div>

          {/* Main Heading */}
          <motion.h2 
            variants={itemVariants}
            className="text-4xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Your Idea Deserves a{' '}
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              Stage.
            </span>
          </motion.h2>

          {/* Supporting Text */}
          <motion.p 
            variants={itemVariants}
            className="text-xl lg:text-2xl text-white/90 mb-12 text-balance"
          >
            Have a startup idea? Don't just talk about it.{' '}
            <strong className="text-accent-400">Pitch it.</strong>
          </motion.p>

          {/* CTA Button */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <motion.a
              href={CONFIG.registrationFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-3 bg-gradient-to-r from-accent-600 to-primary-600 hover:from-accent-700 hover:to-primary-700 text-white font-bold text-xl px-12 py-6 rounded-2xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-accent-300 shadow-2xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Register Now</span>
              <ArrowRight size={24} />
            </motion.a>
          </motion.div>

          {/* Deadline Notice */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-red-500/20 border border-red-400/30 rounded-xl px-6 py-3"
          >
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
            <span className="text-red-200 font-medium">
              Registration deadline: {CONFIG.dates.eurekaDeadline}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;