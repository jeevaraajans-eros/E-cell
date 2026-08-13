import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { CONFIG } from '../config';

const Timeline = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const timelineEvents = [
    {
      date: CONFIG.dates.eurekaDeadline,
      title: "Eureka! Registration Deadline",
      description: `Register on ecell.in/eureka using the ${CONFIG.placeholders.necId} as referral.`,
      icon: <AlertCircle size={24} />,
      highlight: true,
      color: "from-red-500 to-red-600"
    },
    {
      date: CONFIG.dates.competitionDate,
      title: "Pitching Competition",
      description: "The competition must be conducted by this date.",
      icon: <Calendar size={24} />,
      highlight: false,
      color: "from-primary-500 to-primary-600"
    },
    {
      date: CONFIG.dates.submissionDeadline,
      title: "Final Submission",
      description: "Participant list, event report, photos and top-entry details must be submitted.",
      icon: <CheckCircle size={24} />,
      highlight: false,
      color: "from-accent-500 to-accent-600"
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
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="timeline" className="section-padding bg-gradient-to-br from-gray-50 to-white">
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
            Mark Your <span className="gradient-text">Calendar</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative flex items-start space-x-6 pb-12 ${
                index === timelineEvents.length - 1 ? 'pb-0' : ''
              }`}
            >
              {/* Timeline Line */}
              {index < timelineEvents.length - 1 && (
                <div className="absolute left-8 top-16 w-0.5 h-full bg-gray-200"></div>
              )}

              {/* Icon */}
              <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${event.color} rounded-2xl flex items-center justify-center text-white z-10`}>
                {event.icon}
              </div>

              {/* Content */}
              <div className="flex-grow">
                <div className={`p-6 rounded-2xl border ${
                  event.highlight 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-white border-gray-200'
                } card-hover`}>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-3">
                    <h3 className={`text-xl font-bold ${
                      event.highlight ? 'text-red-900' : 'text-gray-900'
                    }`}>
                      {event.title}
                    </h3>
                    <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium ${
                      event.highlight 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-primary-100 text-primary-800'
                    }`}>
                      <Clock size={16} />
                      <span>{event.date}</span>
                    </div>
                  </div>
                  <p className={`${
                    event.highlight ? 'text-red-700' : 'text-gray-600'
                  }`}>
                    {event.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;