import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Clock, MessageCircle } from 'lucide-react';

const PitchFormat = () => {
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
        duration: 0.6
      }
    }
  };

  return (
    <section className="section-padding bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900">
      <div className="container-custom" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl lg:text-5xl font-bold text-white mb-6"
          >
            5 Minutes. One Big{' '}
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              Opportunity.
            </span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8 mb-12"
        >
          {/* 2 MIN Pitch */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 h-full">
              <div className="flex items-center justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center">
                  <Clock size={40} className="text-white" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-6xl lg:text-7xl font-bold text-white mb-2">
                  02
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-accent-400 mb-6">
                  MIN
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Startup Pitch
                </h3>
              </div>
            </div>
          </motion.div>

          {/* 3 MIN Q&A */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 h-full">
              <div className="flex items-center justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
                  <MessageCircle size={40} className="text-white" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-6xl lg:text-7xl font-bold text-white mb-2">
                  03
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-primary-400 mb-6">
                  MIN
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Jury Q&A
                </h3>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 max-w-4xl mx-auto">
            <p className="text-lg lg:text-xl text-white/90">
              Keep your pitch focused, clear and impactful. Present your problem, solution, 
              market opportunity, business model and vision within the given time.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PitchFormat;