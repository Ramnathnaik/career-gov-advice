import React from 'react';
import { motion } from 'framer-motion';
import { Building2, MapPin, Banknote, ChevronRight, Star } from 'lucide-react';
import type { CategoryKey } from '../types/examTypes';

interface ExamCategoriesProps {
  onCategorySelect: (category: CategoryKey) => void;
  activeCategory: CategoryKey | null;
}

const ExamCategories: React.FC<ExamCategoriesProps> = ({ onCategorySelect, activeCategory }) => {
  const categories = [
    { 
      key: 'central' as CategoryKey, 
      name: 'ಕೇಂದ್ರ ಸರ್ಕಾರದ ಪರೀಕ್ಷೆಗಳು',
      icon: Building2,
      gradient: 'from-blue-500 to-blue-700',
      bgGradient: 'from-blue-50 to-blue-100',
      description: 'UPSC, SSC ಮತ್ತು ಇತರೆ',
      examCount: '25+'
    },
    { 
      key: 'state' as CategoryKey, 
      name: 'ರಾಜ್ಯ ಸರ್ಕಾರದ ಪರೀಕ್ಷೆಗಳು',
      icon: MapPin,
      gradient: 'from-purple-500 to-purple-700',
      bgGradient: 'from-purple-50 to-purple-100',
      description: 'KAS, FDA, SDA ಮತ್ತು ಇತರೆ',
      examCount: '15+'
    },
    { 
      key: 'banking' as CategoryKey, 
      name: 'ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಇತರೆ ಪರೀಕ್ಷೆಗಳು',
      icon: Banknote,
      gradient: 'from-orange-500 to-orange-700',
      bgGradient: 'from-orange-50 to-orange-100',
      description: 'IBPS, RRB ಮತ್ತು ಇತರೆ',
      examCount: '20+'
    },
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  };

  return (
    <section id="exam-categories" className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
          ನಿಮ್ಮ ಆಸಕ್ತಿಯ ಕ್ಷೇತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ
        </h2>
        <p className="text-stone-600 max-w-2xl mx-auto">
          ವಿವಿಧ ಸರ್ಕಾರಿ ಪರೀಕ್ಷೆಗಳ ಬಗ್ಗೆ ವಿಸ್ತೃತ ಮಾಹಿತಿ ಪಡೆಯಿರಿ
        </p>
      </motion.div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {categories.map((category, index) => {
          const IconComponent = category.icon;
          const isActive = activeCategory === category.key;
          
          return (
            <motion.div
              key={category.key}
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                transition: { duration: 0.3 } 
              }}
              whileTap={{ scale: 0.98 }}
              className={`relative group cursor-pointer`}
              onClick={() => onCategorySelect(category.key)}
            >
              {/* Background card */}
              <div className={`
                relative overflow-hidden rounded-2xl p-8 h-full
                bg-gradient-to-br ${category.bgGradient}
                border-2 transition-all duration-300
                ${isActive 
                  ? `border-gradient bg-gradient-to-r ${category.gradient} shadow-2xl shadow-${category.gradient.split('-')[1]}-500/25` 
                  : 'border-white/50 hover:border-white shadow-lg hover:shadow-xl'
                }
              `}>
                
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className={`w-full h-full bg-gradient-to-br ${category.gradient}`} />
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 opacity-20">
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 8, 
                      repeat: Infinity,
                      delay: index * 2
                    }}
                  >
                    <Star className="w-4 h-4" />
                  </motion.div>
                </div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div 
                    className={`
                      inline-flex p-4 rounded-2xl mb-6
                      bg-gradient-to-br ${category.gradient}
                      text-white shadow-lg
                    `}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [0, -5, 5, 0],
                      transition: { duration: 0.3 }
                    }}
                  >
                    <IconComponent className="w-8 h-8" />
                  </motion.div>
                  
                  {/* Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className={`
                        text-xl font-bold mb-2 transition-colors
                        ${isActive ? 'text-white' : 'text-stone-800'}
                      `}>
                        {category.name}
                      </h3>
                      <p className={`
                        text-sm transition-colors
                        ${isActive ? 'text-white/80' : 'text-stone-600'}
                      `}>
                        {category.description}
                      </p>
                    </div>
                    
                    {/* Stats */}
                    <div className="flex items-center justify-between">
                      <div className={`
                        inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
                        ${isActive ? 'bg-white/20 text-white' : 'bg-white/70 text-stone-700'}
                      `}>
                        {category.examCount} ಪರೀಕ್ಷೆಗಳು
                      </div>
                      
                      <motion.div
                        className={`
                          flex items-center transition-all duration-300
                          ${isActive ? 'text-white' : 'text-stone-500 group-hover:text-stone-700'}
                        `}
                        animate={{
                          x: isActive ? 5 : 0
                        }}
                      >
                        <span className="text-sm mr-1">ವಿವರಗಳು</span>
                        <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </div>
                </div>
                
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-2 h-2 bg-white rounded-full"
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ExamCategories;
