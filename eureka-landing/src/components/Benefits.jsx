import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageSquare, Eye, Users, Presentation, Target } from 'lucide-react';

const Benefits = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const benefits = [
    {
      icon: <MessageSquare size={32} />,
      title: "Expert Feedback",
      description: "Get valuable insights from experienced entrepreneurs and mentors"
    },
    {
      icon: <Eye size={32} />,
      title: "Startup Exposure",
      description: "Showcase your idea to industry professionals and potential investors"
    },
    {
      icon: <Users size={32} />,
      title: "Mentor Interaction",
      description: "Connect with founders and entrepreneurship ecosystem leaders"
    },
    {
      icon: <Presentation size={32} />,
      title: "Pitching Experience",
      description: "Develop essential presentation and communication skills"
    },
    {
      icon: <Target size={32} />,
      title: "Opportunity for Zonal Evaluation",
      description: "Outstanding teams advance to Eureka! Zonal Round evaluation"
    }
  ];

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
    <section className="section-padding bg-white">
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
            Why You Should <span className="gradient-text">Participate</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group p-6 bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl card-hover"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <div className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200 rounded-3xl p-8 max-w-3xl mx-auto">
            <p className="text-xl lg:text-2xl font-medium text-primary-900 mb-4">
              "Your idea doesn't need to be perfect."
            </p>
            <p className="text-lg text-primary-700">
              It needs the right platform to grow.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;