import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Calendar, 
  Target, 
  Newspaper, 
  FileText, 
  Brain, 
  Heart, 
  CheckCircle 
} from 'lucide-react';

const GeneralRoadmap: React.FC = () => {
  const steps = [
    {
      icon: BookOpen,
      title: 'ಪಠ್ಯಕ್ರಮವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ',
      description: 'ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ಪರೀಕ್ಷೆಯ ಸಂಪೂರ್ಣ ಪಠ್ಯಕ್ರಮವನ್ನು (Syllabus) ಮೊದಲು ವಿವರವಾಗಿ ಅಧ್ಯಯನ ಮಾಡಿ.',
      color: 'blue'
    },
    {
      icon: Calendar,
      title: 'ವೇಳಾಪಟ್ಟಿ ತಯಾರಿಸಿ',
      description: 'ಪಠ್ಯಕ್ರಮದ ಆಧಾರದ ಮೇಲೆ, ಪ್ರತಿದಿನ, ಪ್ರತಿ ವಾರ ಮತ್ತು ಪ್ರತಿ ತಿಂಗಳು ಏನು ಓದಬೇಕು ಎಂಬುದರ ಬಗ್ಗೆ ಒಂದು ವಾಸ್ತವಿಕ ವೇಳಾಪಟ್ಟಿಯನ್ನು (Timetable) ರಚಿಸಿಕೊಳ್ಳಿ.',
      color: 'purple'
    },
    {
      icon: Target,
      title: 'ಮೂಲಭೂತ ಜ್ಞಾನವನ್ನು ಬಲಪಡಿಸಿ',
      description: 'NCERT ಅಥವಾ ರಾಜ್ಯ ಪಠ್ಯಕ್ರಮದ 6 ರಿಂದ 12ನೇ ತರಗತಿಯವರೆಗಿನ ಸಮಾಜ ವಿಜ್ಞಾನ, ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತ ಪುಸ್ತಕಗಳನ್ನು ಓದುವುದರಿಂದ ನಿಮ್ಮ ಮೂಲಭೂತ ಜ್ಞಾನ ವೃದ್ಧಿಯಾಗುತ್ತದೆ.',
      color: 'green'
    },
    {
      icon: Newspaper,
      title: 'ದಿನಪತ್ರಿಕೆಗಳನ್ನು ಓದಿ',
      description: 'ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನಗಳಿಗಾಗಿ ಪ್ರತಿದಿನ ಕನಿಷ್ಟ ಒಂದು ಕನ್ನಡ (ಪ್ರಜಾವಾಣಿ/ವಿಜಯ ಕರ್ನಾಟಕ) ಮತ್ತು ಒಂದು ಇಂಗ್ಲಿಷ್ (The Hindu/Indian Express) ದಿನಪತ್ರಿಕೆಯನ್ನು ಓದುವ ಅಭ್ಯಾಸ ಮಾಡಿಕೊಳ್ಳಿ.',
      color: 'orange'
    },
    {
      icon: FileText,
      title: 'ಹಿಂದಿನ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ',
      description: 'ಪರೀಕ್ಷೆಯ ಸ್ವರೂಪ, ಪ್ರಶ್ನೆಗಳ ಕಠಿಣತೆ ಮತ್ತು ಪ್ರಮುಖ ವಿಷಯಗಳನ್ನು ತಿಳಿಯಲು ಹಿಂದಿನ 5-10 ವರ್ಷಗಳ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳನ್ನು ಬಿಡಿಸಿ.',
      color: 'indigo'
    },
    {
      icon: Brain,
      title: 'ಅಣಕು ಪರೀಕ್ಷೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ',
      description: 'ನಿಮ್ಮ ತಯಾರಿಯ ಮಟ್ಟವನ್ನು ಪರೀಕ್ಷಿಸಲು ಮತ್ತು ಸಮಯ ನಿರ್ವಹಣೆಯನ್ನು ಕಲಿಯಲು ನಿಯಮಿತವಾಗಿ ಅಣಕು ಪರೀಕ್ಷೆಗಳನ್ನು (Mock Tests) ತೆಗೆದುಕೊಳ್ಳಿ.',
      color: 'pink'
    },
    {
      icon: Heart,
      title: 'ಆರೋಗ್ಯವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ',
      description: 'ದೈಹಿಕ ಮತ್ತು ಮಾನಸಿಕ ಆರೋಗ್ಯವು ಯಶಸ್ಸಿಗೆ ಅಷ್ಟೇ ಮುಖ್ಯ. ಉತ್ತಮ ಆಹಾರ, ವ್ಯಾಯಾಮ ಮತ್ತು ಸಾಕಷ್ಟು ನಿದ್ರೆ ಮಾಡಲು ಮರೆಯದಿರಿ.',
      color: 'red'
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

  const stepVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  };

  return (
    <section id="general-roadmap" className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
          ಸಾಮಾನ್ಯ ತಯಾರಿ ಮಾರ್ಗಸೂಚಿ
        </h2>
        <p className="text-stone-600 max-w-3xl mx-auto text-lg">
          ಯಾವುದೇ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಯಶಸ್ಸು ಗಳಿಸಲು ಒಂದು ವ್ಯವಸ್ಥಿತ ಯೋಜನೆ ಅತ್ಯಗತ್ಯ. ಕೆಳಗಿನ ಹಂತಗಳು ನಿಮ್ಮ ತಯಾರಿಗೆ ಒಂದು ಉತ್ತಮ ಅಡಿಪಾಯವನ್ನು ಒದಗಿಸುತ್ತವೆ
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative"
      >
        {/* Timeline line */}
        <div className="absolute left-8 md:left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 opacity-30" />
        
        <div className="space-y-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            const colorClasses = {
              blue: 'bg-blue-500 text-blue-500 border-blue-200',
              purple: 'bg-purple-500 text-purple-500 border-purple-200',
              green: 'bg-green-500 text-green-500 border-green-200',
              orange: 'bg-orange-500 text-orange-500 border-orange-200',
              indigo: 'bg-indigo-500 text-indigo-500 border-indigo-200',
              pink: 'bg-pink-500 text-pink-500 border-pink-200',
              red: 'bg-red-500 text-red-500 border-red-200'
            };
            
            return (
              <motion.div
                key={index}
                variants={stepVariants}
                className="relative flex items-start"
              >
                {/* Step indicator */}
                <div className="relative z-10 flex-shrink-0">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className={`
                      w-16 h-16 md:w-20 md:h-20 rounded-full 
                      ${colorClasses[step.color as keyof typeof colorClasses].split(' ')[0]} 
                      text-white flex items-center justify-center shadow-lg
                      relative overflow-hidden
                    `}
                  >
                    <div className="absolute inset-0 bg-white opacity-20 transform -skew-x-12" />
                    <IconComponent className="w-8 h-8 md:w-10 md:h-10 relative z-10" />
                  </motion.div>
                  
                  {/* Step number */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-stone-800 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                </div>
                
                {/* Content */}
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="ml-6 md:ml-8 flex-1"
                >
                  <div className={`
                    bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300
                    border-l-4 ${colorClasses[step.color as keyof typeof colorClasses].split(' ')[2]} 
                  `}>
                    <h3 className="text-xl md:text-2xl font-bold text-stone-800 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-stone-600 leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Progress indicator */}
                    <div className="mt-4 flex items-center">
                      <CheckCircle className={`w-5 h-5 ${colorClasses[step.color as keyof typeof colorClasses].split(' ')[1]} mr-2`} />
                      <span className="text-sm text-stone-500">ಹಂತ {index + 1}</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default GeneralRoadmap;
