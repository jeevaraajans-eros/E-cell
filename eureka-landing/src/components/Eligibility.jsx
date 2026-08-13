import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Rocket, Users, AlertCircle } from 'lucide-react';

const Eligibility = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categories = [
    {
      icon: <GraduationCap size={40} />,
      title: "Student Innovators",
      description: "Students with innovative startup ideas are welcome to participate."
    },
    {
      icon: <Rocket size={40} />,
      title: "Early-Stage Startups",
      description: "Existing startups looking for feedback, exposure and growth opportunities can participate."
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
    <section id="eligibility" className="section-padding bg-gradient-to-br from-gray-50 to-white">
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
            Who Can <span className="gradient-text">Participate?</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Whether you are building a startup or simply have a promising idea, you can participate.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8 mb-12"
        >
          {categories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 card-hover"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center text-white mb-6">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-lg">
                  {category.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center space-y-6"
        >
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center space-x-3 bg-primary-50 border border-primary-200 rounded-2xl px-8 py-4"
          >
            <Users className="text-primary-600" size={24} />
            <span className="text-lg font-semibold text-primary-900">
              Team Size: 1–7 Members
            </span>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 max-w-3xl mx-auto"
          >
            <div className="flex items-start space-x-3">
              <AlertCircle className="text-yellow-600 mt-1 flex-shrink-0" size={20} />
              <div className="text-left">
                <p className="text-yellow-800 font-medium mb-2">
                  Important Registration Requirement
                </p>
                <p className="text-yellow-700">
                  Participants must register for both the college-level competition and Eureka! using the required NEC referral.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Eligibility;