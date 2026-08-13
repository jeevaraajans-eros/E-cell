import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, Building, Star } from 'lucide-react';

const Judges = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Placeholder judges - replace with actual judges when available
  const judges = [
    {
      name: "Judge Name 1",
      role: "Startup Mentor & Founder",
      organization: "Company/Organization",
      image: null, // placeholder for judge photo
    },
    {
      name: "Judge Name 2", 
      role: "Venture Capitalist",
      organization: "Investment Firm",
      image: null,
    },
    {
      name: "Judge Name 3",
      role: "Entrepreneurship Professor",
      organization: "Business School",
      image: null,
    },
    {
      name: "Judge Name 4",
      role: "Serial Entrepreneur",
      organization: "Tech Startup",
      image: null,
    },
    {
      name: "Judge Name 5",
      role: "Industry Expert",
      organization: "Consulting Firm",
      image: null,
    },
    {
      name: "Judge Name 6",
      role: "Innovation Lead",
      organization: "Corporate Innovation",
      image: null,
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
    <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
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
            Meet the <span className="gradient-text">Jury</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Experienced startup mentors, founders and entrepreneurship professionals will evaluate the pitches.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {judges.map((judge, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 card-hover text-center"
            >
              {/* Judge Photo Placeholder */}
              <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                <User size={40} />
              </div>
              
              {/* Judge Info */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {judge.name}
              </h3>
              <p className="text-primary-600 font-medium mb-2">
                {judge.role}
              </p>
              <div className="flex items-center justify-center space-x-2 text-gray-500">
                <Building size={16} />
                <span className="text-sm">{judge.organization}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Note about judges */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <div className="bg-primary-50 border border-primary-200 rounded-2xl p-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Star className="text-primary-600" size={20} />
              <span className="text-primary-800 font-semibold">
                Expert Panel
              </span>
            </div>
            <p className="text-primary-700">
              Our distinguished jury panel brings years of entrepreneurial experience, 
              investment expertise, and mentorship to provide valuable feedback on your startup ideas.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Judges;