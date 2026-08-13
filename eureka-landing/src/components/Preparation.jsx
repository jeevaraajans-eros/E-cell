import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertCircle, Lightbulb, Target, BookOpen } from 'lucide-react';

const Preparation = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const preparationAreas = [
    {
      icon: <AlertCircle size={32} />,
      title: "Problem",
      description: "Clearly define the problem you are solving.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <Lightbulb size={32} />,
      title: "Solution",
      description: "Explain what makes your solution valuable and different.",
      color: "from-yellow-500 to-yellow-600"
    },
    {
      icon: <Target size={32} />,
      title: "Opportunity",
      description: "Show the market potential, business model and future vision.",
      color: "from-green-500 to-green-600"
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
            Prepare Your <span className="gradient-text">Pitch</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Participants will receive pitch preparation resources to help structure and refine their presentations.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8 mb-12"
        >
          {preparationAreas.map((area, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 card-hover h-full">
                <div className={`w-16 h-16 bg-gradient-to-br ${area.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {area.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {area.title}
                </h3>
                <p className="text-gray-600 text-lg">
                  {area.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Note */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <BookOpen className="text-blue-600" size={24} />
              <h3 className="text-xl font-bold text-blue-900">
                Post-Event Support
              </h3>
            </div>
            <p className="text-blue-700 text-lg">
              Post-event feedback sessions may also be provided to help participants improve their ideas and continue their entrepreneurial journey.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Preparation;