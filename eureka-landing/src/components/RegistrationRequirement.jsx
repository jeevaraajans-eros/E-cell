import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertTriangle, ExternalLink, UserCheck } from 'lucide-react';
import { CONFIG } from '../config';

const RegistrationRequirement = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section className="section-padding bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
      <div className="container-custom" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-5xl mx-auto"
        >
          {/* Warning Header */}
          <motion.div 
            variants={itemVariants}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center space-x-3 bg-yellow-100 border-2 border-yellow-300 rounded-2xl px-6 py-3 mb-6">
              <AlertTriangle className="text-yellow-600" size={24} />
              <span className="text-yellow-800 font-semibold text-lg">
                Important Registration Requirement
              </span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
              Eureka! Registration <span className="gradient-text">Required</span>
            </h2>
          </motion.div>

          {/* Main Content */}
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 lg:p-12 mb-8"
          >
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                <UserCheck size={40} />
              </div>
              <p className="text-lg lg:text-xl text-gray-700 leading-relaxed">
                All participating teams must register on the Eureka! platform by{' '}
                <strong className="text-red-600">{CONFIG.dates.eurekaDeadline}</strong>{' '}
                using our <strong className="text-primary-600">{CONFIG.placeholders.necId}</strong> as the referral.
              </p>
            </div>

            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-8">
              <p className="text-red-800 font-medium text-center">
                <strong>Warning:</strong> Teams that fail to register through the required referral will not be eligible for the further Eureka! evaluation process.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col lg:flex-row gap-4 justify-center">
              <a
                href={CONFIG.registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center justify-center space-x-2 text-lg px-8 py-4"
              >
                <span>Register for Competition</span>
                <ExternalLink size={20} />
              </a>
              <a
                href={CONFIG.eurekaRegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center space-x-2 text-lg px-8 py-4"
              >
                <span>Register on Eureka!</span>
                <ExternalLink size={20} />
              </a>
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div 
            variants={itemVariants}
            className="grid md:grid-cols-2 gap-6"
          >
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-3">
                Step 1: Competition Registration
              </h3>
              <p className="text-blue-700">
                Register for the college-level pitching competition using the form provided by your institution.
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-purple-900 mb-3">
                Step 2: Eureka! Registration
              </h3>
              <p className="text-purple-700">
                Complete your registration on the official Eureka! platform using the required referral code.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default RegistrationRequirement;