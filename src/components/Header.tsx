import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, BookOpen, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-orange-500 opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-stone-900/5 to-transparent" />
      
      {/* Floating elements */}
      <div className="absolute top-10 left-10 opacity-20">
        <motion.div
          animate={{ 
            y: [-10, 10, -10],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <BookOpen className="w-8 h-8 text-blue-600" />
        </motion.div>
      </div>
      
      <div className="absolute top-20 right-20 opacity-20">
        <motion.div
          animate={{ 
            y: [10, -10, 10],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          <Target className="w-6 h-6 text-purple-600" />
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/4 opacity-20">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        >
          <Sparkles className="w-5 h-5 text-orange-500" />
        </motion.div>
      </div>
      
      <div className="relative z-10 text-center py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center items-center mb-6"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="mr-4"
          >
            <GraduationCap className="w-12 h-12 md:w-16 md:h-16 text-blue-600" />
          </motion.div>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent mb-6"
        >
          ವಿಸ್ತೃತ ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶಿ
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-stone-600 max-w-4xl mx-auto leading-relaxed mb-8"
        >
          ಬಿ.ಎ. ಪದವೀಧರರಿಗಾಗಿ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳ ಸಂಪೂರ್ಣ ಮಾಹಿತಿ
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <div className="flex items-center text-stone-600">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-sm md:text-base">ಸಂಪೂರ್ಣ ಮಾಹಿತಿ</span>
          </div>
          <div className="flex items-center text-stone-600">
            <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
            <span className="text-sm md:text-base">AI ಚಾಲಿತ ಯೋಜನೆ</span>
          </div>
          <div className="flex items-center text-stone-600">
            <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
            <span className="text-sm md:text-base">ಉಚಿತ ಸಲಹೆ</span>
          </div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-stone-400 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-stone-400 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
