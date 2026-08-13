import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CONFIG } from '../config';

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Who can participate?",
      answer: "Students with startup ideas and existing startups can participate. Both student innovators and early-stage startups are welcome to join the competition."
    },
    {
      question: "How many members can be in a team?",
      answer: "Each Eureka! team can have 1–7 members. You can participate individually or as part of a team within this size limit."
    },
    {
      question: "How long is the pitch?",
      answer: "Each team gets 2 minutes to pitch followed by 3 minutes of Q&A with the jury panel. Make sure to keep your presentation concise and impactful."
    },
    {
      question: "Do I need to register on Eureka!?",
      answer: `Yes. Participants must register on Eureka! using the required ${CONFIG.placeholders.necId} referral by ${CONFIG.dates.eurekaDeadline}. This is mandatory for eligibility.`
    },
    {
      question: "Can the competition be conducted online?",
      answer: "Yes. Online mode is allowed if required, although offline execution is recommended for better interaction and engagement."
    },
    {
      question: "When is the competition?",
      answer: `The pitching competition must be conducted by ${CONFIG.dates.competitionDate}. Make sure to plan and register accordingly.`
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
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
        duration: 0.5
      }
    }
  };

  return (
    <section id="faq" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Frequently Asked <span className="gradient-text">Questions</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="mb-4"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 text-left hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0" aria-hidden="true">
                    {openIndex === index ? (
                      <ChevronUp className="text-primary-600" size={24} />
                    ) : (
                      <ChevronDown className="text-gray-400" size={24} />
                    )}
                  </div>
                </div>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{
                  duration: 0.3,
                  ease: 'easeInOut'
                }}
                className="overflow-hidden"
                id={`faq-answer-${index}`}
                aria-labelledby={`faq-question-${index}`}
                role="region"
              >
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2">
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Help */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-12"
        >
          <div className="bg-white border border-gray-200 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Contact our E-Cell team for additional support and clarification.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`mailto:${CONFIG.contact.email}`}
                className="btn-primary inline-flex items-center justify-center"
              >
                Contact Us
              </a>
              <a
                href={CONFIG.social.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center"
              >
                Visit Website
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;