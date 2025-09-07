import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import GeneralRoadmap from './components/GeneralRoadmap';
import ExamCategories from './components/ExamCategories';
import ExamDetails from './components/ExamDetails';
import ExamTimeline from './components/ExamTimeline';
import StudyPlanGenerator from './components/StudyPlanGenerator';
import type { CategoryKey } from './types/examTypes';
import { examData } from './data/examData';

function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(null);
  const [activeExam, setActiveExam] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Handle scroll to show/hide scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleCategorySelect = (category: CategoryKey) => {
    setActiveCategory(category);
    // Auto-select the first exam in the category
    const firstExamKey = Object.keys(examData[category].exams)[0];
    setActiveExam(firstExamKey);
    
    // Scroll to exam details section
    setTimeout(() => {
      const examDetailsSection = document.getElementById('exam-details-section');
      if (examDetailsSection) {
        examDetailsSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }, 100);
  };

  const handleExamSelect = (examKey: string) => {
    setActiveExam(examKey);
  };

  return (
    <div className="bg-gradient-to-br from-stone-50 via-blue-50/20 to-purple-50/20 text-stone-800 min-h-screen relative overflow-hidden">
      {/* Global background patterns */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23000" fill-opacity="0.4"><circle cx="30" cy="30" r="1"/></g></g></svg>')`,
               backgroundSize: '60px 60px'
             }}
        />
      </div>
      
      <div className="relative z-10">
        <div className="container mx-auto px-4 md:px-8">
          <Header />
          
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8 md:space-y-16"
          >
            <GeneralRoadmap />
            
            <ExamCategories 
              onCategorySelect={handleCategorySelect}
              activeCategory={activeCategory}
            />
            
            <AnimatePresence mode="wait">
              {activeCategory && (
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5 }}
                >
                  <ExamDetails 
                    activeCategory={activeCategory}
                    activeExam={activeExam}
                    onExamSelect={handleExamSelect}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            
            <ExamTimeline />
            
            <StudyPlanGenerator />
          </motion.main>
          
          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 py-12 text-center border-t border-stone-200"
          >
            <div className="space-y-4">
              <p className="text-stone-600">
                ಸರ್ಕಾರಿ ನೌಕರಿ ಆವೃತ್ತಿಯ ಸುವರ್ಣ ಆಗ್ಗ!
              </p>
              <p className="text-sm text-stone-500">
                © 2024 ವಿಸ್ತೃತ ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶಿ - ಎಲ್ಲಾ ಹಕ್ಕುಗಳೂ ರಕ್ಷಿತವಾಗಿವೆ
              </p>
            </div>
          </motion.footer>
        </div>
      </div>
      
      {/* Scroll to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl shadow-blue-500/25 flex items-center justify-center transition-all duration-300 hover:shadow-blue-500/40"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App
