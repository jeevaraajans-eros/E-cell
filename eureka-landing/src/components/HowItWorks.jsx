import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { UserPlus, Lightbulb, Presentation, Award, ArrowRight } from 'lucide-react';

const HowItWorks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: "01",
      icon: <UserPlus size={32} />,
      title: "Register",
      description: "Complete the competition registration and register on Eureka! using the NEC ID referral."
    },
    {
      number: "02",
      icon: <Lightbulb size={32} />,
      title: "Prepare",
      description: "Refine your idea and prepare a concise startup pitch."
    },
    {
      number: "03",
      icon: <Presentation size={32} />,
      title: "Pitch",
      description: "2-minute pitch followed by a 3-minute Q&A with the jury."
    },
    {
      number: "04",
      icon: <Award size={32} />,
      title: "Get Evaluated",
      description: "Judges evaluate the teams and select the top-performing startups."
    }
  ];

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
    <section id="how-it-works" className="section-padding bg-white">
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
            From Idea to <span className="gradient-text">Pitch</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative"
            >
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 card-hover h-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-bold text-gray-200">
                    {step.number}
                  </span>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center text-white">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 flex-grow">
                  {step.description}
                </p>
              </div>
              
              {/* Arrow connector for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="text-gray-300" size={24} />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Next Step */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <div className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-primary-900 mb-4">
              What Happens Next?
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-4 text-lg">
              <span className="font-semibold text-primary-800">Top 3 Teams</span>
              <ArrowRight className="text-primary-600 rotate-90 md:rotate-0" size={20} />
              <span className="font-semibold text-primary-800">Pitch Deck Submission</span>
              <ArrowRight className="text-primary-600 rotate-90 md:rotate-0" size={20} />
              <span className="font-semibold text-primary-800">Opportunity for Eureka! Zonal Evaluation</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;