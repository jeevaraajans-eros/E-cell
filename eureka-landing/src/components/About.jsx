import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lightbulb, MessageSquare, Trophy } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: <Lightbulb size={32} />,
      title: "Pitch Your Idea",
      description: "Present your startup or innovative idea to an experienced jury."
    },
    {
      icon: <MessageSquare size={32} />,
      title: "Get Expert Feedback",
      description: "Receive valuable insights from mentors, founders and entrepreneurship professionals."
    },
    {
      icon: <Trophy size={32} />,
      title: "Reach the Next Stage",
      description: "Outstanding teams get an opportunity to advance towards the Eureka! Zonal Round."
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
    <section id="about" className="section-padding bg-white">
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
            Turn Your Idea Into an{' '}
            <span className="gradient-text">Opportunity</span>
          </motion.h2>
          
          <motion.div 
            variants={itemVariants}
            className="max-w-4xl mx-auto space-y-6 text-lg text-gray-600"
          >
            <p>
              Entrepreneurship thrives when innovative ideas are given the right platform to grow. 
              The Eureka! Pitching Competition gives students and aspiring entrepreneurs an opportunity 
              to present their concepts, receive valuable feedback, and connect with experienced mentors and founders.
            </p>
            <p>
              Outstanding teams will also get an opportunity to fast-track their evaluation for 
              Eureka! 2026 and advance directly towards the Zonal Round.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 card-hover group"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;