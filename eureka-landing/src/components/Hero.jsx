import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, Lightbulb, TrendingUp, Users } from 'lucide-react';
import { CONFIG } from '../config';

const Hero = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-600/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-600/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary-600/5 to-transparent rounded-full"></div>
      </div>

      <div className="relative z-10 container-custom flex items-center min-h-screen pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
            >
              <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
              <span className="text-white/90 text-sm font-medium">
                EUREKA! {CONFIG.event.year} • PITCHING COMPETITION
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
            >
              Pitch Your Idea.{' '}
              <span className="gradient-text bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                Get Expert Feedback.
              </span>{' '}
              Reach the Zonal Round.
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg lg:text-xl text-white/80 mb-8 max-w-2xl text-balance"
            >
              An opportunity for aspiring entrepreneurs and student innovators to pitch their startup ideas, 
              receive feedback from experienced mentors, and gain exposure to the entrepreneurial ecosystem.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-6"
            >
              <a
                href={CONFIG.registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center justify-center space-x-2 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4"
                aria-describedby="registration-deadline"
              >
                <span>Register Now</span>
                <ArrowRight size={20} aria-hidden="true" />
              </a>
              <button
                onClick={() => scrollToSection('#about')}
                className="btn-secondary inline-flex items-center justify-center space-x-2 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 text-white border-white/30 hover:bg-white hover:text-dark-900 focus:bg-white focus:text-dark-900"
                aria-label="Explore competition details"
              >
                <span>Explore Competition</span>
                <ArrowDown size={20} aria-hidden="true" />
              </button>
            </motion.div>

            {/* Important Notice */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xs sm:text-sm text-white/70 max-w-md text-center lg:text-left"
              id="registration-deadline"
            >
              <strong>Important:</strong> Eureka! registration using {CONFIG.placeholders.necId} referral required by {CONFIG.dates.eurekaDeadline}.
            </motion.p>
          </div>

          {/* Right Visual */}
          <div className="relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative"
            >
              {/* Central Circle */}
              <div className="w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
                <div className="w-64 h-64 lg:w-72 lg:h-72 bg-gradient-to-br from-primary-600/30 to-accent-600/30 rounded-full flex items-center justify-center">
                  <Lightbulb size={80} className="text-white/80" />
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-8 right-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-4"
              >
                <TrendingUp size={24} className="text-accent-400" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-4"
              >
                <Users size={24} className="text-primary-400" />
              </motion.div>

              {/* Orbiting Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-80 h-80 lg:w-96 lg:h-96"
              >
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-accent-400 rounded-full"></div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-primary-400 rounded-full"></div>
                <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-accent-300 rounded-full"></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-white/60"
        >
          <span className="text-xs mb-2">Scroll to explore</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;