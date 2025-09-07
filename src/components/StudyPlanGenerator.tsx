import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, BookOpen, Target, Zap, Clock, TrendingUp } from 'lucide-react';

const StudyPlanGenerator: React.FC = () => {
  const [examName, setExamName] = useState('');
  const [prepDays, setPrepDays] = useState('');
  const [planOutput, setPlanOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const generateStudyPlan = async () => {
    if (!examName || !prepDays) {
      setPlanOutput(`<p class="text-red-500 text-center">ದಯವಿಟ್ಟು ಪರೀಕ್ಷೆಯ ಹೆಸರು ಮತ್ತು ದಿನಗಳ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.</p>`);
      return;
    }

    setIsLoading(true);
    setPlanOutput('');

    // For production, you would use these variables with actual API call:
    // const systemPrompt = `Act as an expert career counselor...`;
    // const userQuery = `Create a detailed study plan for exam "${examName}"...`;

    // For demo purposes, we'll simulate an API call with a timeout
    // In production, you would replace this with actual API call
    setTimeout(() => {
      const mockResponse = `
        <div class="space-y-4">
          <h3 class="text-xl font-bold text-stone-700">${examName} ಪರೀಕ್ಷೆಗಾಗಿ ${prepDays} ದಿನಗಳ ಅಧ್ಯಯನ ಯೋಜನೆ</h3>
          
          <div class="bg-blue-50 p-4 rounded-lg">
            <h4 class="font-bold text-stone-700 mb-2">ಪ್ರಥಮ ವಾರ (ದಿನ 1-7): ಮೂಲಭೂತ ಜ್ಞಾನ</h4>
            <ul class="list-disc list-inside space-y-1 text-sm">
              <li><strong>ದಿನ 1-2:</strong> ಪಠ್ಯಕ್ರಮ ಅಧ್ಯಯನ ಮತ್ತು ಯೋಜನೆ ತಯಾರಿಸುವುದು</li>
              <li><strong>ದಿನ 3-5:</strong> NCERT ಪುಸ್ತಕಗಳ ಮೂಲಭೂತ ಅಂಶಗಳು</li>
              <li><strong>ದಿನ 6-7:</strong> ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನಗಳ ಅಧ್ಯಯನ ಪ್ರಾರಂಭ</li>
            </ul>
          </div>

          <div class="bg-green-50 p-4 rounded-lg">
            <h4 class="font-bold text-stone-700 mb-2">ದ್ವಿತೀಯ ವಾರ (ದಿನ 8-14): ವಿಷಯ ತಿಳುವಳಿಕೆ</h4>
            <ul class="list-disc list-inside space-y-1 text-sm">
              <li><strong>ದಿನ 8-10:</strong> ಇತಿಹಾಸ ಮತ್ತು ಭೂಗೋಳ</li>
              <li><strong>ದಿನ 11-13:</strong> ರಾಜ್ಯಶಾಸ್ತ್ರ ಮತ್ತು ಅರ್ಥಶಾಸ್ತ್ರ</li>
              <li><strong>ದಿನ 14:</strong> ಮೊದಲ ಮಾಕ್ ಟೆಸ್ಟ್</li>
            </ul>
          </div>

          <div class="bg-yellow-50 p-4 rounded-lg">
            <h4 class="font-bold text-stone-700 mb-2">ಮುಂದಿನ ವಾರಗಳು: ಅಭ್ಯಾಸ ಮತ್ತು ಪುನರಾವರ್ತನೆ</h4>
            <ul class="list-disc list-inside space-y-1 text-sm">
              <li>ದಿನಪತ್ರಿಕೆ ಮತ್ತು ಮ್ಯಾಗಜೀನ್ ಓದುವುದು</li>
              <li>ಹಿಂದಿನ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳ ಅಭ್ಯಾಸ</li>
              <li>ನಿಯಮಿತ ಮಾಕ್ ಟೆಸ್ಟ್‌ಗಳು</li>
              <li>ದುರ್ಬಲ ಭಾಗಗಳನ್ನು ಬಲಪಡಿಸುವುದು</li>
            </ul>
          </div>

          <div class="bg-red-50 p-4 rounded-lg">
            <h4 class="font-bold text-stone-700 mb-2">ಅಂತಿಮ ವಾರ: ಪುನರಾವರ್ತನೆ</h4>
            <ul class="list-disc list-inside space-y-1 text-sm">
              <li>ಮುಖ್ಯ ಟಿಪ್ಪಣಿಗಳ ಪುನರಾವರ್ತನೆ</li>
              <li>ಅಂತಿಮ ಮಾಕ್ ಟೆಸ್ಟ್‌ಗಳು</li>
              <li>ಮಾನಸಿಕ ತಯಾರಿ</li>
            </ul>
          </div>

          <p class="text-sm text-stone-600 italic">ಗಮನಿಸಿ: ಇದು ಸಾಮಾನ್ಯ ಯೋಜನೆಯಾಗಿದೆ. ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಯಿಸಿ.</p>
        </div>
      `;
      
      setPlanOutput(mockResponse);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <section id="study-plan-generator" className="mt-16">
      {/* Background decorations */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl transform -skew-y-1" />
        <div className="absolute top-10 left-10 opacity-20">
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
          >
            <BookOpen className="w-8 h-8 text-blue-500" />
          </motion.div>
        </div>
        <div className="absolute top-20 right-16 opacity-20">
          <motion.div
            animate={{ rotate: -360, y: [-10, 10, -10] }}
            transition={{ duration: 8, repeat: Infinity }}
          >
            <Target className="w-6 h-6 text-purple-500" />
          </motion.div>
        </div>
        
        <div className="relative z-10 p-8 md:p-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div 
              className="flex justify-center items-center mb-6"
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-30" />
                <Sparkles className="w-12 h-12 text-purple-600 relative z-10" />
              </div>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent mb-6">
              ಅಧ್ಯಯನ ಯೋಜನೆ ರಚನೆ ✨
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              ನಿಮ್ಮ ಆಯ್ಕೆಯ ಪರೀಕ್ಷೆ ಮತ್ತು ತಯಾರಿ ದಿನಗಳನ್ನು ನಮೂದಿಸಿ, AI ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಅಧ್ಯಯನ ಯೋಜನೆ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ
            </p>
            
            {/* Feature highlights */}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              {[
                { icon: Clock, text: 'ವೇಗವಾಗಿ ಸಿದ್ಧ' },
                { icon: Target, text: 'ವೈಯಕ್ತಿಕ ಯೋಜನೆ' },
                { icon: TrendingUp, text: 'ಪ್ರಗತಿ ಟ್ರ್ಯಾಕಿಂಗ್' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-white/50"
                >
                  <feature.icon className="w-4 h-4 text-purple-600 mr-2" />
                  <span className="text-sm text-stone-600">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl border border-white/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative"
              >
                <label
                  htmlFor="examName"
                  className="block text-lg font-semibold text-stone-700 mb-3 flex items-center"
                >
                  <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
                  ಪರೀಕ್ಷೆಯ ಹೆಸರು
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="examName"
                    value={examName}
                    onChange={(e) => setExamName(e.target.value)}
                    placeholder="UPSC, KAS, IBPS PO ಇತ್ಯಾದಿ"
                    className="w-full px-4 py-4 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg transition-all duration-300 placeholder:text-stone-400"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 transition-opacity duration-300 hover:opacity-10" />
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative"
              >
                <label
                  htmlFor="prepDays"
                  className="block text-lg font-semibold text-stone-700 mb-3 flex items-center"
                >
                  <Calendar className="w-5 h-5 mr-2 text-purple-600" />
                  ತಯಾರಿ ದಿನಗಳು
                </label>
                <div className="relative">
                  <input
                    type="number"
                    id="prepDays"
                    value={prepDays}
                    onChange={(e) => setPrepDays(e.target.value)}
                    placeholder="90, 120, 180 ಇತ್ಯಾದಿ"
                    className="w-full px-4 py-4 bg-gradient-to-r from-purple-50 to-orange-50 border-2 border-purple-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 text-lg transition-all duration-300 placeholder:text-stone-400"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 to-orange-500 opacity-0 transition-opacity duration-300 hover:opacity-10" />
                </div>
              </motion.div>
            </div>
            
            <motion.button
              onClick={generateStudyPlan}
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full relative overflow-hidden py-6 px-8 rounded-2xl text-xl font-bold text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center justify-center">
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-3"
                    >
                      <Zap className="w-6 h-6" />
                    </motion.div>
                    ಯೋಜನೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6 mr-3" />
                    ಅಧ್ಯಯನ ಯೋಜನೆ ರಚಿಸಿ ✨
                  </>
                )}
              </div>
              
              {/* Animated background effect */}
              <div className="absolute inset-0 opacity-30">
                <motion.div
                  animate={{
                    x: ["-100%", "100%"]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="h-full w-1/3 bg-white transform skew-x-12"
                />
              </div>
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-stone-50 to-stone-100 border-2 border-stone-200 min-h-[300px] relative overflow-hidden"
            >
              {/* Output decoration */}
              <div className="absolute top-4 right-4 opacity-20">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Target className="w-6 h-6 text-purple-500" />
                </motion.div>
              </div>
              
              {planOutput ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  dangerouslySetInnerHTML={{ __html: planOutput }}
                  className="relative z-10"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <motion.div
                    animate={{ 
                      y: [-5, 5, -5],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <BookOpen className="w-12 h-12 text-stone-400 mb-4" />
                  </motion.div>
                  <p className="text-lg text-stone-500">
                    ನಿಮ್ಮ ಅಧ್ಯಯನ ಯೋಜನೆಯನ್ನು ಇಲ್ಲಿ ರಚಿಸಲಾಗುತ್ತದೆ
                  </p>
                  <p className="text-sm text-stone-400 mt-2">
                    ಮೇಲೆ ವಿವರಗಳನ್ನು ಭರಿಸಿ ಮತ್ತು 'ರಚಿಸಿ' ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ
                  </p>
                </div>
              )}
              
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center"
                >
                  <div className="relative mb-4">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-blue-400 rounded-full"
                    />
                  </div>
                  <p className="text-xl font-semibold text-stone-700 mb-2">
                    ಯೋಜನೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...
                  </p>
                  <p className="text-sm text-stone-500">
                    AI ನಿಮಗಾಗಿ ವೈಯಕ್ತಿಕ ಯೋಜನೆ ತಯಾರಿಸುತ್ತಿದೆ
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StudyPlanGenerator;
