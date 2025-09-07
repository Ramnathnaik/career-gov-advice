import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Users, Clock, Award, ChevronRight } from 'lucide-react';
import type { CategoryKey } from '../types/examTypes';
import { examData } from '../data/examData';

interface ExamDetailsProps {
  activeCategory: CategoryKey | null;
  activeExam: string | null;
  onExamSelect: (examKey: string) => void;
}

const ExamDetails: React.FC<ExamDetailsProps> = ({ activeCategory, activeExam, onExamSelect }) => {
  if (!activeCategory) return null;

  const category = examData[activeCategory];
  const examKeys = Object.keys(category.exams);

  const tabVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3 }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.section 
      id="exam-details-section" 
      className="mb-16"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Modern Tab Navigation */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-purple-50 to-orange-50 rounded-2xl" />
        <div className="relative z-10 p-6">
          <h3 className="text-2xl font-bold text-center text-stone-800 mb-6">
            {category.name} - ವಿಸ್ತೃತ ಮಾಹಿತಿ
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {examKeys.map((examKey, index) => {
              const isActive = activeExam === examKey;
              return (
                <motion.button
                  key={examKey}
                  variants={tabVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onExamSelect(examKey)}
                  className={`
                    relative px-6 py-4 rounded-2xl font-semibold transition-all duration-300
                    ${isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
                      : 'bg-white text-stone-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 shadow-md hover:shadow-lg'
                    }
                    border-2 ${isActive ? 'border-blue-500' : 'border-stone-200 hover:border-blue-300'}
                    group overflow-hidden
                  `}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  
                  {/* Background animation */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                  
                  <div className="relative z-10 flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    <span className="text-sm md:text-base whitespace-nowrap">
                      {category.exams[examKey].title}
                    </span>
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-2"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Content Area */}
      {activeExam && (
        <motion.div
          key={activeExam}
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          {/* Background decorations */}
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-20" />
          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-orange-200 to-purple-200 rounded-full opacity-20" />
          
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-100">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 p-6">
              <div className="flex items-center text-white">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold">
                    {category.exams[activeExam].title}
                  </h4>
                  <p className="text-white/80 mt-1">
                    ಸಂಪೂರ್ಣ ಮಾಹಿತಿ ಮತ್ತು ತಯಾರಿ ಮಾರ್ಗದರ್ಶನ
                  </p>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-8 md:p-12">
              <div className="flex items-center mb-6">
                <div className="flex items-center text-sm text-stone-500 mr-6">
                  <Users className="w-4 h-4 mr-1" />
                  <span>ಸರ್ಕಾರಿ ನೋಕರಿ</span>
                </div>
                <div className="flex items-center text-sm text-stone-500">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>ಸರಾಸರಿ 2-3 ಘಂಟೆಗಳು</span>
                </div>
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="prose prose-stone max-w-none"
                style={{ lineHeight: 1.8 }}
                dangerouslySetInnerHTML={{ __html: category.exams[activeExam].content }}
              />
            </div>
            
            {/* Footer */}
            <div className="bg-stone-50 px-8 py-6 border-t border-stone-100">
              <div className="flex items-center justify-between">
                <p className="text-sm text-stone-600">
                  ಅಧಿಕ ವಿವರಗಳಿಗಾಗಿ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ
                </p>
                <motion.div 
                  className="flex items-center text-blue-600 cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-sm font-medium mr-1">ಅಧಿಕ ವಿವರಗಳು</span>
                  <ChevronRight className="w-4 h-4" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.section>
  );
};

export default ExamDetails;
