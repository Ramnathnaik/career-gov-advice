import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Clock, Info } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ExamTimeline: React.FC = () => {
  const options = {
    indexAxis: 'y' as const,
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      x: {
        min: 1,
        max: 12,
        stacked: false,
        ticks: {
          callback: function (value: any) {
            const months = [
              'ಜನ', 'ಫೆಬ್ರ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್',
              'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂ', 'ಅಕ್ಟೋ', 'ನವೆಂ', 'ಡಿಸೆಂ'
            ];
            return months[value - 1];
          },
        },
      },
      y: {
        stacked: false,
      },
    },
    plugins: {
      legend: {
        position: 'top' as const,
      },
      tooltip: {
        callbacks: {
          title: function (tooltipItems: any) {
            const item = tooltipItems[0];
            return item.chart.data.labels[item.dataIndex];
          },
          label: function (context: any) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            const months = [
              'ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್',
              'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್'
            ];
            const value = context.raw;
            if (value[0] > 0) {
              label += `${months[value[0] - 1]} - ${months[value[1] - 1]}`;
            } else {
              label = 'ಅನಿಶ್ಚಿತ (ಖಾಲಿ ಹುದ್ದೆಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ)';
            }
            return label;
          },
        },
      },
    },
  };

  const data = {
    labels: ['UPSC CSE', 'KPSC KAS', 'SSC CGL', 'IBPS PO', 'RRB NTPC'],
    datasets: [
      {
        label: 'ಅಧಿಸೂಚನೆ',
        data: [
          [1, 2],
          [10, 12],
          [3, 4],
          [7, 8],
          [0, 0],
        ],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderWidth: 1,
        borderColor: 'rgba(75, 192, 192, 1)',
      },
      {
        label: 'ಪೂರ್ವಭಾವಿ ಪರೀಕ್ಷೆ',
        data: [
          [4, 6],
          [2, 4],
          [6, 7],
          [9, 10],
          [5, 8],
        ],
        backgroundColor: 'rgba(255, 159, 64, 0.6)',
        borderWidth: 1,
        borderColor: 'rgba(255, 159, 64, 1)',
      },
      {
        label: 'ಮುಖ್ಯ ಪರೀಕ್ಷೆ',
        data: [
          [8, 10],
          [7, 9],
          [9, 11],
          [10, 11],
          [10, 12],
        ],
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderWidth: 1,
        borderColor: 'rgba(255, 99, 132, 1)',
      },
    ],
  };

  return (
    <section id="timeline-section" className="mt-16">
      {/* Background decorations */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 rounded-3xl transform -rotate-1" />
        <div className="absolute top-10 left-10 opacity-20">
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 15, repeat: Infinity }}
          >
            <Calendar className="w-10 h-10 text-indigo-500" />
          </motion.div>
        </div>
        <div className="absolute top-20 right-16 opacity-20">
          <motion.div
            animate={{ 
              y: [-10, 10, -10],
              rotate: [0, -10, 10, 0]
            }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <TrendingUp className="w-8 h-8 text-blue-500" />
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
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-lg opacity-30" />
                <Clock className="w-12 h-12 text-indigo-600 relative z-10" />
              </div>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              ಪರೀಕ್ಷೆಗಳ ವಾರ್ಷಿಕ ವೇಳಾಪಟ್ಟಿ
            </h2>
            <p className="text-xl text-stone-600 max-w-4xl mx-auto leading-relaxed mb-8">
              ಈ ವೇಳಾಪಟ್ಟಿಯು ಸಾಮಾನ್ಯ ಮಾದರಿಯಾಗಿದ್ದು, ಪ್ರತಿ ವರ್ಷ ಬದಲಾವಣೆಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ
            </p>
            
            {/* Info banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center bg-amber-50 border border-amber-200 rounded-2xl px-6 py-3 text-amber-800"
            >
              <Info className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">
                ನಿಖರವಾದ ದಿನಾಂಕಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಗಳನ್ನು ಗಮನಿಸಿ
              </span>
            </motion.div>
          </motion.div>
          
          {/* Chart Container */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Chart background */}
            <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl" />
            <div className="absolute inset-0 bg-gradient-to-br from-white to-indigo-50 rounded-3xl" />
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full opacity-30" />
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full opacity-30" />
            
            <div className="relative z-10 p-8 md:p-12">
              {/* Chart header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-stone-800 mb-2">
                  ಪರೀಕ್ಷೆಗಳ ಸಮಯಸೂಚಿ
                </h3>
                <p className="text-stone-600">
                  ಪ್ರಮುಖ ಸರ್ಕಾರಿ ಪರೀಕ್ಷೆಗಳ ಮಾಸವಾರಿ ವೇಳಾಪಟ್ಟಿ
                </p>
              </div>
              
              <div className="relative w-full max-w-5xl mx-auto h-96 md:h-[500px] bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-white/50">
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="w-full h-full"
                >
                  <Bar data={data} options={options} />
                </motion.div>
              </div>
              
              {/* Legend */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-wrap justify-center gap-6 mt-8"
              >
                {[
                  { color: 'bg-teal-500', label: 'ಅಧಿಸೂಚನೆ' },
                  { color: 'bg-orange-500', label: 'ಪೂರ್ವಭಾವಿ ಪರೀಕ್ಷೆ' },
                  { color: 'bg-pink-500', label: 'ಮುಖ್ಯ ಪರೀಕ್ಷೆ' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center bg-white/70 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg border border-white/50"
                  >
                    <div className={`w-4 h-4 ${item.color} rounded-full mr-2`} />
                    <span className="text-sm font-medium text-stone-700">{item.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExamTimeline;
