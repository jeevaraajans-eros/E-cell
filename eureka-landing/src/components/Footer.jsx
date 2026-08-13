import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Mail, Phone, Globe, Instagram, Linkedin, Twitter } from 'lucide-react';
import { CONFIG } from '../config';

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const navigationLinks = [
    { name: 'About', href: '#about' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Eligibility', href: '#eligibility' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'FAQs', href: '#faq' },
  ];

  const socialLinks = [
    { name: 'Website', icon: <Globe size={20} />, href: CONFIG.social.website },
    { name: 'Instagram', icon: <Instagram size={20} />, href: CONFIG.social.instagram },
    { name: 'LinkedIn', icon: <Linkedin size={20} />, href: CONFIG.social.linkedin },
    { name: 'Twitter', icon: <Twitter size={20} />, href: CONFIG.social.twitter },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <footer className="bg-dark-900 text-white">
      {/* Main Footer Content */}
      <div className="container-custom py-16" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-4 gap-12"
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-bold gradient-text bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                E-Cell × Eureka! {CONFIG.event.year}
              </h3>
              <p className="text-lg text-accent-400 font-medium mt-2">
                Eureka! Pitching Competition
              </p>
            </div>
            <p className="text-white/70 text-lg leading-relaxed mb-6 max-w-md">
              Empowering the next generation of entrepreneurs through pitch competitions, 
              mentorship, and exposure to the startup ecosystem.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href={`mailto:${CONFIG.contact.email}`}
                className="flex items-center space-x-3 text-white/70 hover:text-accent-400 transition-colors"
              >
                <Mail size={18} />
                <span>{CONFIG.contact.email}</span>
              </a>
              <a 
                href={`tel:${CONFIG.contact.phone}`}
                className="flex items-center space-x-3 text-white/70 hover:text-accent-400 transition-colors"
              >
                <Phone size={18} />
                <span>{CONFIG.contact.phone}</span>
              </a>
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-accent-400 transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* External Links & Social */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold text-white mb-6">
              Connect & Register
            </h4>
            <div className="space-y-4">
              <a
                href={CONFIG.eurekaRegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-white/70 hover:text-accent-400 transition-colors"
              >
                <ExternalLink size={18} />
                <span>Eureka! 2026</span>
              </a>
              
              {/* Social Media Links */}
              <div className="pt-4">
                <h5 className="text-sm font-medium text-white/80 mb-3">Follow Us</h5>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white/10 hover:bg-accent-600 rounded-lg flex items-center justify-center transition-colors"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="border-t border-white/10"
      >
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-white/60">
            <p>
              © {CONFIG.event.year} E-Cell. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span>Built for entrepreneurial excellence</span>
              <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;