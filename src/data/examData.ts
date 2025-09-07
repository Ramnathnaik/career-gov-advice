import type { ExamData } from '../types/examTypes';

export const examData: ExamData = {
  central: {
    name: "ಕೇಂದ್ರ ಸರ್ಕಾರದ ಪರೀಕ್ಷೆಗಳು",
    exams: {
      upsc: {
        title: "UPSC ನಾಗರಿಕ ಸೇವೆಗಳ ಪರೀಕ್ಷೆ (CSE)",
        content: `
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷೆಯ ಅವಲೋಕನ</h4>
          <p class="mb-4">ಇದು ಭಾರತದ ಅತ್ಯುನ್ನತ ಸರ್ಕಾರಿ ಹುದ್ದೆಗಳಾದ IAS, IPS, IFS ಇತ್ಯಾದಿಗಳ ನೇಮಕಾತಿಗಾಗಿ ನಡೆಸುವ ಪರೀಕ್ಷೆ. ಇದು ಮೂರು ಹಂತಗಳಲ್ಲಿ ನಡೆಯುತ್ತದೆ: ಪೂರ್ವಭಾವಿ, ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಮತ್ತು ಸಂದರ್ಶನ.</p>
          
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಅರ್ಹತಾ ಮಾನದಂಡ</h4>
          <ul class="list-disc list-inside mb-4 space-y-2">
              <li><strong>ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ:</strong> ಮಾನ್ಯತೆ ಪಡೆದ ವಿಶ್ವವಿದ್ಯಾಲಯದಿಂದ ಯಾವುದೇ ಪದವಿ.</li>
              <li><strong>ವಯೋಮಿತಿ:</strong> 21 ರಿಂದ 32 ವರ್ಷಗಳು (ವರ್ಗಾನುಸಾರ ವಯೋಮಿತಿ ಸಡಿಲಿಕೆ ಇರುತ್ತದೆ).</li>
          </ul>

          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷಾ ಮಾದರಿ</h4>
          <p><strong>1. ಪೂರ್ವಭಾವಿ ಪರೀಕ್ಷೆ (Prelims):</strong> ವಸ್ತುನಿಷ್ಠ ಮಾದರಿ (Objective). ಇದರಲ್ಲಿ ಎರಡು ಪತ್ರಿಕೆಗಳಿರುತ್ತವೆ.</p>
          <table class="w-full border-collapse mt-4 mb-4">
              <thead><tr class="bg-stone-100"><th class="border border-stone-300 p-2">ಪತ್ರಿಕೆ</th><th class="border border-stone-300 p-2">ಅಂಕಗಳು</th><th class="border border-stone-300 p-2">ಸಮಯ</th><th class="border border-stone-300 p-2">ಸ್ವರೂಪ</th></tr></thead>
              <tbody>
                  <tr><td class="border border-stone-300 p-2">ಸಾಮಾನ್ಯ ಅಧ್ಯಯನ ಪತ್ರಿಕೆ-I</td><td class="border border-stone-300 p-2">200</td><td class="border border-stone-300 p-2">2 ಗಂಟೆಗಳು</td><td class="border border-stone-300 p-2">Rank ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ</td></tr>
                  <tr><td class="border border-stone-300 p-2">ಸಾಮಾನ್ಯ ಅಧ್ಯಯನ ಪತ್ರಿಕೆ-II (CSAT)</td><td class="border border-stone-300 p-2">200</td><td class="border border-stone-300 p-2">2 ಗಂಟೆಗಳು</td><td class="border border-stone-300 p-2">ಅರ್ಹತಾ ಪತ್ರಿಕೆ (33% ಅಂಕ ಕಡ್ಡಾಯ)</td></tr>
              </tbody>
          </table>
          <p><strong>2. ಮುಖ್ಯ ಪರೀಕ್ಷೆ (Mains):</strong> ವಿವರಣಾತ್ಮಕ ಮಾದರಿ (Descriptive). ಒಟ್ಟು 9 ಪತ್ರಿಕೆಗಳು.</p>
          <p><strong>3. ಸಂದರ್ಶನ (Interview):</strong> 275 ಅಂಕಗಳು.</p>

          <h4 class="text-xl font-bold mt-4 mb-3 text-stone-700">ವಿಸ್ತೃತ ತಯಾರಿ ಮಾರ್ಗದರ್ಶಿ</h4>
          <ul class="list-disc list-inside space-y-2">
              <li><strong>ಮೂಲಭೂತ ಜ್ಞಾನ:</strong> 6-12ನೇ ತರಗತಿಯ NCERT ಪುಸ್ತಕಗಳನ್ನು (ಇತಿಹಾಸ, ಭೂಗೋಳ, ರಾಜ್ಯಶಾಸ್ತ್ರ, ಅರ್ಥಶಾಸ್ತ್ರ) ಸಂಪೂರ್ಣವಾಗಿ ಓದಿ.</li>
              <li><strong>ಪ್ರಮಾಣಿತ ಪುಸ್ತಕಗಳು:</strong> 'ಇಂಡಿಯನ್ ಪಾಲಿಟಿ' (ಲಕ್ಷ್ಮೀಕಾಂತ್), 'ಮಾಡರ್ನ್ ಇಂಡಿಯಾ' (ಸ್ಪೆಕ್ಟ್ರಮ್), 'ಇಂಡಿಯನ್ ಎಕಾನಮಿ' (ರಮೇಶ್ ಸಿಂಗ್) ನಂತಹ ಪುಸ್ತಕಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಿ.</li>
              <li><strong>ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನಗಳು:</strong> ದಿನಪತ್ರಿಕೆಗಳ ಜೊತೆಗೆ, 'ಯೋಜನಾ' ಮತ್ತು 'ಕುರುಕ್ಷೇತ್ರ' ನಿಯತಕಾಲಿಕೆಗಳನ್ನು ಓದಿ.</li>
              <li><strong>ಉತ್ತರ ಲೇಖನ ಅಭ್ಯಾಸ:</strong> ಮುಖ್ಯ ಪರೀಕ್ಷೆಗಾಗಿ ಪ್ರತಿದಿನ ಉತ್ತರ ಬರೆಯುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಇದು ನಿಮ್ಮ ವೇಗ ಮತ್ತು ವಿಷಯ ಮಂಡನೆಯನ್ನು ಸುಧಾರಿಸುತ್ತದೆ.</li>
           </ul>
        `,
      },
      ssc: {
        title: "SSC ಸಂಯೋಜಿತ ಪದವಿ ಮಟ್ಟದ ಪರೀಕ್ಷೆ (CGL)",
        content: `
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷೆಯ ಅವಲೋಕನ</h4>
          <p class="mb-4">ಕೇಂದ್ರ ಸರ್ಕಾರದ ವಿವಿಧ ಸಚಿವಾಲಯಗಳು ಮತ್ತು ಇಲಾಖೆಗಳಲ್ಲಿ ಗ್ರೂಪ್ 'ಬಿ' ಮತ್ತು 'ಸಿ' ಹುದ್ದೆಗಳ ನೇಮಕಾತಿಗಾಗಿ ಈ ಪರೀಕ್ಷೆಯನ್ನು ನಡೆಸಲಾಗುತ್ತದೆ.</p>
          
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಅರ್ಹತಾ ಮಾನದಂಡ</h4>
          <ul class="list-disc list-inside mb-4 space-y-2">
              <li><strong>ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ:</strong> ಮಾನ್ಯತೆ ಪಡೆದ ವಿಶ್ವವಿದ್ಯಾಲಯದಿಂದ ಯಾವುದೇ ಪದವಿ.</li>
              <li><strong>ವಯೋಮಿತಿ:</strong> ಹುದ್ದೆಗಳಿಗೆ ಅನುಗುಣವಾಗಿ 18 ರಿಂದ 32 ವರ್ಷಗಳು.</li>
          </ul>

          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷಾ ಮಾದರಿ (ಟಯರ್-I)</h4>
           <table class="w-full border-collapse mt-4 mb-4">
              <thead><tr class="bg-stone-100"><th class="border border-stone-300 p-2">ವಿಷಯ</th><th class="border border-stone-300 p-2">ಪ್ರಶ್ನೆಗಳು</th><th class="border border-stone-300 p-2">ಗರಿಷ್ಠ ಅಂಕಗಳು</th><th class="border border-stone-300 p-2">ಒಟ್ಟು ಸಮಯ</th></tr></thead>
              <tbody>
                  <tr><td class="border border-stone-300 p-2">General Intelligence & Reasoning</td><td class="border border-stone-300 p-2">25</td><td class="border border-stone-300 p-2">50</td><td class="border border-stone-300 p-2" rowspan="4">60 ನಿಮಿಷಗಳು</td></tr>
                  <tr><td class="border border-stone-300 p-2">General Awareness</td><td class="border border-stone-300 p-2">25</td><td class="border border-stone-300 p-2">50</td></tr>
                  <tr><td class="border border-stone-300 p-2">Quantitative Aptitude</td><td class="border border-stone-300 p-2">25</td><td class="border border-stone-300 p-2">50</td></tr>
                  <tr><td class="border border-stone-300 p-2">English Comprehension</td><td class="border border-stone-300 p-2">25</td><td class="border border-stone-300 p-2">50</td></tr>
              </tbody>
          </table>
          <p>ಟಯರ್-II, III, ಮತ್ತು IV ಪರೀಕ್ಷೆಗಳು ಹುದ್ದೆಗೆ ಅನುಗುಣವಾಗಿ ಇರುತ್ತವೆ.</p>
          
          <h4 class="text-xl font-bold mt-4 mb-3 text-stone-700">ವಿಸ್ತೃತ ತಯಾರಿ ಮಾರ್ಗದರ್ಶಿ</h4>
          <ul class="list-disc list-inside space-y-2">
              <li><strong>ಗಣಿತ (Quantitative Aptitude):</strong> ಶಾರ್ಟ್‌ಕಟ್ ತಂತ್ರಗಳನ್ನು ಕಲಿಯಿರಿ. ಅರಿತ್ಮೆಟಿಕ್ ಮತ್ತು ಅಡ್ವಾನ್ಸ್ಡ್ ಗಣಿತದ ಮೇಲೆ ಗಮನಹರಿಸಿ. R.S. ಅಗರ್ವಾಲ್ ಅವರ ಪುಸ್ತಕ ಉಪಯುಕ್ತ.</li>
              <li><strong>ಇಂಗ್ಲಿಷ್:</strong> ವ್ಯಾಕರಣ ನಿಯಮಗಳನ್ನು ಚೆನ್ನಾಗಿ ತಿಳಿದುಕೊಳ್ಳಿ. ಪ್ರತಿದಿನ ಹೊಸ ಶಬ್ದಗಳನ್ನು ಕಲಿಯಿರಿ. ಎಸ್.ಪಿ. ಬಕ್ಷಿ ಅವರ ಪುಸ್ತಕವನ್ನು ಓದಬಹುದು.</li>
              <li><strong>ರೀಸನಿಂಗ್:</strong> ತಾರ್ಕಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ವೇಗವಾಗಿ ಬಿಡಿಸಲು ಅಭ್ಯಾಸ ಮಾಡಿ.</li>
              <li><strong>ಸಮಯ ನಿರ್ವಹಣೆ:</strong> ಹಿಂದಿನ ವರ್ಷಗಳ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳನ್ನು ಮತ್ತು ಆನ್‌ಲೈನ್ ಮಾಕ್ ಟೆಸ್ಟ್‌ಗಳನ್ನು ಸಮಯವಿಟ್ಟು ಬಿಡಿಸುವುದು ಅತ್ಯಗತ್ಯ.</li>
          </ul>
        `,
      },
    },
  },
  state: {
    name: "ರಾಜ್ಯ ಸರ್ಕಾರದ ಪರೀಕ್ಷೆಗಳು (KPSC)",
    exams: {
      kas: {
        title: "KPSC ಗೆಜೆಟೆಡ್ ಪ್ರೊಬೇಷನರಿ ಹುದ್ದೆಗಳು (KAS)",
        content: `
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷೆಯ ಅವಲೋಕನ</h4>
          <p class="mb-4">ಕರ್ನಾಟಕ ಆಡಳಿತ ಸೇವೆ (KAS) ಅಡಿಯಲ್ಲಿ ಬರುವ ಗ್ರೂಪ್ 'ಎ' ಮತ್ತು 'ಬಿ' ಹುದ್ದೆಗಳ ನೇಮಕಾತಿಗಾಗಿ KPSC ಈ ಪರೀಕ್ಷೆಯನ್ನು ನಡೆಸುತ್ತದೆ. ಇದು UPSC ಮಾದರಿಯಲ್ಲೇ ಮೂರು ಹಂತಗಳಲ್ಲಿ ನಡೆಯುತ್ತದೆ.</p>
          
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಅರ್ಹತಾ ಮಾನದಂಡ</h4>
          <ul class="list-disc list-inside mb-4 space-y-2">
              <li><strong>ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ:</strong> ಮಾನ್ಯತೆ ಪಡೆದ ವಿಶ್ವವಿದ್ಯಾಲಯದಿಂದ ಯಾವುದೇ ಪದವಿ.</li>
              <li><strong>ವಯೋಮಿತಿ:</strong> 21 ರಿಂದ 35 ವರ್ಷಗಳು (ವರ್ಗಾನುಸಾರ ವಯೋಮಿತಿ ಸಡಿಲಿಕೆ ಇರುತ್ತದೆ).</li>
          </ul>

          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷಾ ಮಾದರಿ (ಪೂರ್ವಭಾವಿ)</h4>
          <table class="w-full border-collapse mt-4 mb-4">
              <thead><tr class="bg-stone-100"><th class="border border-stone-300 p-2">ಪತ್ರಿಕೆ</th><th class="border border-stone-300 p-2">ಅಂಕಗಳು</th><th class="border border-stone-300 p-2">ಸಮಯ</th></tr></thead>
              <tbody>
                  <tr><td class="border border-stone-300 p-2">ಪತ್ರಿಕೆ 1: ಸಾಮಾನ್ಯ ಅಧ್ಯಯನ (ರಾಷ್ಟ್ರೀಯ ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ)</td><td class="border border-stone-300 p-2">200</td><td class="border border-stone-300 p-2">2 ಗಂಟೆಗಳು</td></tr>
                  <tr><td class="border border-stone-300 p-2">ಪತ್ರಿಕೆ 2: ಸಾಮಾನ್ಯ ಅಧ್ಯಯನ (ರಾಜ್ಯದ ಮಹತ್ವ) ಮತ್ತು CSAT</td><td class="border border-stone-300 p-2">200</td><td class="border border-stone-300 p-2">2 ಗಂಟೆಗಳು</td></tr>
              </tbody>
          </table>
          <p>ಮುಖ್ಯ ಪರೀಕ್ಷೆಯು 7 ವಿವರಣಾತ್ಮಕ ಪತ್ರಿಕೆಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ.</p>

          <h4 class="text-xl font-bold mt-4 mb-3 text-stone-700">ವಿಸ್ತೃತ ತಯಾರಿ ಮಾರ್ಗದರ್ಶಿ</h4>
           <ul class="list-disc list-inside space-y-2">
              <li><strong>ಕರ್ನಾಟಕಕ್ಕೆ ವಿಶೇಷ ಗಮನ:</strong> ಕರ್ನಾಟಕದ ಇತಿಹಾಸ (ಡಾ. ಪಾ. ಬಾ. ದೇಸಾಯಿ), ಭೂಗೋಳ (ಡಾ. ರಂಗನಾಥ್), ಆರ್ಥಿಕ ಸಮೀಕ್ಷೆ, ಮತ್ತು ಸರ್ಕಾರದ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಆಳವಾಗಿ ಅಧ್ಯಯನ ಮಾಡಿ.</li>
              <li><strong>ರಾಜ್ಯ ಪಠ್ಯಪುಸ್ತಕಗಳು:</strong> DSERT ಪಠ್ಯಪುಸ್ತಕಗಳು ಮತ್ತು ಕರ್ನಾಟಕ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳ ಪದವಿ ಪುಸ್ತಕಗಳು ಬಹಳ ಉಪಯುಕ್ತ.</li>
              <li><strong>ಕನ್ನಡ ಭಾಷೆ:</strong> ಮುಖ್ಯ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಕನ್ನಡ ಭಾಷಾ ಪತ್ರಿಕೆ ನಿರ್ಣಾಯಕವಾಗಿರುತ್ತದೆ. ಕನ್ನಡ ವ್ಯಾಕರಣ ಮತ್ತು ಬರವಣಿಗೆಯನ್ನು ಚೆನ್ನಾಗಿ ಅಭ್ಯಾಸ ಮಾಡಿ.</li>
              <li><strong>UPSC ತಯಾರಿ ಜೊತೆ ಸಮನ್ವಯ:</strong> KAS ಪಠ್ಯಕ್ರಮವು UPSCಯನ್ನು ಹೋಲುವುದರಿಂದ, ಎರಡೂ ಪರೀಕ್ಷೆಗಳಿಗೆ ಒಟ್ಟಿಗೆ ತಯಾರಿ ನಡೆಸಬಹುದು. ಆದರೆ ಕರ್ನಾಟಕ ಸಂಬಂಧಿತ ವಿಷಯಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ಸಮಯ ಮೀಸಲಿಡಿ.</li>
           </ul>
        `,
      },
      fda_sda: {
        title: "ಪ್ರಥಮ ದರ್ಜೆ ಸಹಾಯಕ (FDA) / ದ್ವಿತೀಯ ದರ್ಜೆ ಸಹಾಯಕ (SDA)",
        content: `
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷೆಯ ಅವಲೋಕನ</h4>
          <p class="mb-4">ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ವಿವಿಧ ಇಲಾಖೆಗಳಲ್ಲಿನ ಸಹಾಯಕ ಹುದ್ದೆಗಳಿಗಾಗಿ ಈ ಪರೀಕ್ಷೆಗಳನ್ನು ನಡೆಸಲಾಗುತ್ತದೆ.</p>
          
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಅರ್ಹತಾ ಮಾನದಂಡ</h4>
          <ul class="list-disc list-inside mb-4 space-y-2">
              <li><strong>FDA:</strong> ಯಾವುದೇ ಪದವಿ.</li>
              <li><strong>SDA:</strong> ಪಿಯುಸಿ ಅಥವಾ ತತ್ಸಮಾನ.</li>
              <li><strong>ವಯೋಮಿತಿ:</strong> 18 ರಿಂದ 35 ವರ್ಷಗಳು.</li>
          </ul>

          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷಾ ಮಾದರಿ</h4>
          <table class="w-full border-collapse mt-4 mb-4">
              <thead><tr class="bg-stone-100"><th class="border border-stone-300 p-2">ಪತ್ರಿಕೆ</th><th class="border border-stone-300 p-2">ಅಂಕಗಳು</th><th class="border border-stone-300 p-2">ಸಮಯ</th><th class="border border-stone-300 p-2">ಸ್ವರೂಪ</th></tr></thead>
              <tbody>
                  <tr><td class="border border-stone-300 p-2">ಪತ್ರಿಕೆ-1: ಕಡ್ಡಾಯ ಕನ್ನಡ</td><td class="border border-stone-300 p-2">150</td><td class="border border-stone-300 p-2">90 ನಿಮಿಷಗಳು</td><td class="border border-stone-300 p-2">ವಿವರಣಾತ್ಮಕ</td></tr>
                  <tr><td class="border border-stone-300 p-2">ಪತ್ರಿಕೆ-2: ಸಾಮಾನ್ಯ ಕನ್ನಡ/ಇಂಗ್ಲಿಷ್</td><td class="border border-stone-300 p-2">100</td><td class="border border-stone-300 p-2">90 ನಿಮಿಷಗಳು</td><td class="border border-stone-300 p-2">ವಸ್ತುನಿಷ್ಠ</td></tr>
                  <tr><td class="border border-stone-300 p-2">ಪತ್ರಿಕೆ-3: ಸಾಮಾನ್ಯ ಜ್ಞಾನ</td><td class="border border-stone-300 p-2">100</td><td class="border border-stone-300 p-2">90 ನಿಮಿಷಗಳು</td><td class="border border-stone-300 p-2">ವಸ್ತುನಿಷ್ಠ</td></tr>
              </tbody>
          </table>

          <h4 class="text-xl font-bold mt-4 mb-3 text-stone-700">ವಿಸ್ತೃತ ತಯಾರಿ ಮಾರ್ಗದರ್ಶಿ</h4>
          <ul class="list-disc list-inside space-y-2">
              <li><strong>ಭಾಷಾ ಸಾಮರ್ಥ್ಯ:</strong> ಪತ್ರಿಕೆ 1 ಮತ್ತು 2 ಯಶಸ್ಸಿಗೆ ಪ್ರಮುಖ. ಕನ್ನಡ ವ್ಯಾಕರಣ, ಗಾದೆಗಳು, ಸಮಾನಾರ್ಥಕ ಪದಗಳು ಮತ್ತು ಇಂಗ್ಲಿಷ್ ವ್ಯಾಕರಣದ ಮೇಲೆ ಸಂಪೂರ್ಣ ಹಿಡಿತ ಸಾಧಿಸಿ.</li>
              <li><strong>ಸಾಮಾನ್ಯ ಜ್ಞಾನ:</strong> ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನಗಳ ಜೊತೆಗೆ, ಭಾರತ ಮತ್ತು ಕರ್ನಾಟಕದ ಇತಿಹಾಸ, ಭೂಗೋಳ, ಸಂವಿಧಾನ ಮತ್ತು ವಿಜ್ಞಾನದ ಮೂಲಭೂತ ಅಂಶಗಳನ್ನು ಓದಿಕೊಳ್ಳಿ.</li>
              <li><strong>ಹಿಂದಿನ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು:</strong> ಕಳೆದ 10 ವರ್ಷಗಳ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳನ್ನು ಬಿಡಿಸುವುದರಿಂದ ಪ್ರಶ್ನೆಗಳ ಮಾದರಿಯ ಸ್ಪಷ್ಟ ಚಿತ್ರಣ ಸಿಗುತ್ತದೆ ಮತ್ತು ಆತ್ಮವಿಶ್ವಾಸ ಹೆಚ್ಚುತ್ತದೆ.</li>
          </ul>
        `,
      },
    },
  },
  banking: {
    name: "ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಇತರೆ ಪರೀಕ್ಷೆಗಳು",
    exams: {
      ibps_po: {
        title: "IBPS ಪ್ರೊಬೇಷನರಿ ಆಫೀಸರ್ (PO)",
        content: `
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷೆಯ ಅವಲೋಕನ</h4>
          <p class="mb-4">ಸಾರ್ವಜನಿಕ ವಲಯದ ಬ್ಯಾಂಕ್‌ಗಳಲ್ಲಿ ಮ್ಯಾನೇಜರ್ ಹಂತದ ಹುದ್ದೆಗಳಿಗೆ ಇದು ಪ್ರವೇಶ ದ್ವಾರ. ಈ ಪರೀಕ್ಷೆಯನ್ನು IBPS (Institute of Banking Personnel Selection) ನಡೆಸುತ್ತದೆ.</p>
          
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಅರ್ಹತಾ ಮಾನದಂಡ</h4>
          <ul class="list-disc list-inside mb-4 space-y-2">
              <li><strong>ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ:</strong> ಯಾವುದೇ ಪದವಿ.</li>
              <li><strong>ವಯೋಮಿತಿ:</strong> 20 ರಿಂದ 30 ವರ್ಷಗಳು.</li>
          </ul>

          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷಾ ಮಾದರಿ (ಪೂರ್ವಭಾವಿ)</h4>
           <table class="w-full border-collapse mt-4 mb-4">
              <thead><tr class="bg-stone-100"><th class="border border-stone-300 p-2">ವಿಷಯ</th><th class="border border-stone-300 p-2">ಪ್ರಶ್ನೆಗಳು</th><th class="border border-stone-300 p-2">ಅಂಕಗಳು</th><th class="border border-stone-300 p-2">ಸಮಯ</th></tr></thead>
              <tbody>
                  <tr><td class="border border-stone-300 p-2">English Language</td><td class="border border-stone-300 p-2">30</td><td class="border border-stone-300 p-2">30</td><td class="border border-stone-300 p-2">20 ನಿಮಿಷಗಳು</td></tr>
                  <tr><td class="border border-stone-300 p-2">Quantitative Aptitude</td><td class="border border-stone-300 p-2">35</td><td class="border border-stone-300 p-2">35</td><td class="border border-stone-300 p-2">20 ನಿಮಿಷಗಳು</td></tr>
                  <tr><td class="border border-stone-300 p-2">Reasoning Ability</td><td class="border border-stone-300 p-2">35</td><td class="border border-stone-300 p-2">35</td><td class="border border-stone-300 p-2">20 ನಿಮಿಷಗಳು</td></tr>
              </tbody>
          </table>
           <p>ಮುಖ್ಯ ಪರೀಕ್ಷೆ ಮತ್ತು ಸಂದರ್ಶನಗಳು ಮುಂದಿನ ಹಂತಗಳಾಗಿರುತ್ತವೆ.</p>

          <h4 class="text-xl font-bold mt-4 mb-3 text-stone-700">ವಿಸ್ತೃತ ತಯಾರಿ ಮಾರ್ಗದರ್ಶಿ</h4>
          <ul class="list-disc list-inside space-y-2">
              <li><strong>ವೇಗ ಮತ್ತು ನಿಖರತೆ:</strong> ಬ್ಯಾಂಕಿಂಗ್ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಪ್ರತಿ ಸೆಕೆಂಡ್ ಕೂಡ ಮುಖ್ಯ. ವೇಗವಾಗಿ ಲೆಕ್ಕ ಮಾಡಲು ವೇದ ಗಣಿತದಂತಹ ತಂತ್ರಗಳನ್ನು ಕಲಿಯಿರಿ.</li>
              <li><strong>ರೀಸನಿಂಗ್:</strong> ಪಝಲ್ಸ್ (Puzzles) ಮತ್ತು ಸೀಟಿಂಗ್ ಅರೇಂಜ್‌ಮೆಂಟ್ (Seating Arrangement) ಪ್ರಶ್ನೆಗಳನ್ನು ಪ್ರತಿದಿನ ಅಭ್ಯಾಸ ಮಾಡಿ.</li>
              <li><strong>ಬ್ಯಾಂಕಿಂಗ್ ಅರಿವು:</strong> ಮುಖ್ಯ ಪರೀಕ್ಷೆಗಾಗಿ, RBI ನ ನೀತಿಗಳು, ಇತ್ತೀಚಿನ ಬ್ಯಾಂಕಿಂಗ್ ಸುದ್ದಿಗಳು ಮತ್ತು ಆರ್ಥಿಕ ಪರಿಭಾಷೆಗಳನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ.</li>
              <li><strong>ಆನ್‌ಲೈನ್ ಅಭ್ಯಾಸ:</strong> ಬ್ಯಾಂಕಿಂಗ್ ಪರೀಕ್ಷೆಗಳು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಡೆಯುವುದರಿಂದ, ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಪರೀಕ್ಷೆ ಬರೆಯುವುದನ್ನು ಚೆನ್ನಾಗಿ ಅಭ್ಯಾಸ ಮಾಡಿ.</li>
          </ul>
        `,
      },
      rrb_ntpc: {
        title: "ರೈಲ್ವೆ ನೇಮಕಾತಿ ಮಂಡಳಿ (RRB) NTPC",
        content: `
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷೆಯ ಅವಲೋಕನ</h4>
          <p class="mb-4">ಭಾರತೀಯ ರೈಲ್ವೆಯಲ್ಲಿ ಸ್ಟೇಷನ್ ಮಾಸ್ಟರ್, ಗೂಡ್ಸ್ ಗಾರ್ಡ್, ಕಮರ್ಷಿಯಲ್ ಅಪ್ರೆಂಟಿಸ್ ಮುಂತಾದ ತಾಂತ್ರಿಕೇತರ ಜನಪ್ರಿಯ ವರ್ಗಗಳ (Non-Technical Popular Categories) ಹುದ್ದೆಗಳಿಗೆ ಈ ಪರೀಕ್ಷೆ ನಡೆಸಲಾಗುತ್ತದೆ.</p>
          
          <h4 class="text-xl font-bold mb-3 text-stone-700">ಅರ್ಹತಾ ಮಾನದಂಡ</h4>
          <ul class="list-disc list-inside mb-4 space-y-2">
              <li><strong>ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ:</strong> ಯಾವುದೇ ಪದವಿ.</li>
              <li><strong>ವಯೋಮಿತಿ:</strong> 18 ರಿಂದ 33 ವರ್ಷಗಳು.</li>
          </ul>

           <h4 class="text-xl font-bold mb-3 text-stone-700">ಪರೀಕ್ಷಾ ಮಾದರಿ (CBT ಹಂತ-1)</h4>
           <table class="w-full border-collapse mt-4 mb-4">
              <thead><tr class="bg-stone-100"><th class="border border-stone-300 p-2">ವಿಷಯ</th><th class="border border-stone-300 p-2">ಪ್ರಶ್ನೆಗಳು</th><th class="border border-stone-300 p-2">ಅಂಕಗಳು</th><th class="border border-stone-300 p-2">ಒಟ್ಟು ಸಮಯ</th></tr></thead>
              <tbody>
                  <tr><td class="border border-stone-300 p-2">Mathematics</td><td class="border border-stone-300 p-2">30</td><td class="border border-stone-300 p-2">30</td><td class="border border-stone-300 p-2" rowspan="3">90 ನಿಮಿಷಗಳು</td></tr>
                  <tr><td class="border border-stone-300 p-2">General Intelligence and Reasoning</td><td class="border border-stone-300 p-2">30</td><td class="border border-stone-300 p-2">30</td></tr>
                  <tr><td class="border border-stone-300 p-2">General Awareness</td><td class="border border-stone-300 p-2">40</td><td class="border border-stone-300 p-2">40</td></tr>
              </tbody>
          </table>
          <p>CBT ಹಂತ-2 ಮತ್ತು ಕೌಶಲ್ಯ ಪರೀಕ್ಷೆಗಳು ಮುಂದಿನ ಹಂತಗಳಾಗಿರುತ್ತವೆ.</p>

          <h4 class="text-xl font-bold mt-4 mb-3 text-stone-700">ವಿಸ್ತೃತ ತಯಾರಿ ಮಾರ್ಗದರ್ಶಿ</h4>
          <ul class="list-disc list-inside space-y-2">
              <li><strong>ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನಕ್ಕೆ ಒತ್ತು:</strong> RRB ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಭೌತಶಾಸ್ತ್ರ, ರಸಾಯನಶಾಸ್ತ್ರ ಮತ್ತು ಜೀವಶಾಸ್ತ್ರದ ಪ್ರಶ್ನೆಗಳು ಹೆಚ್ಚಾಗಿರುತ್ತವೆ. NCERT ವಿಜ್ಞಾನ ಪುಸ್ತಕಗಳನ್ನು ಓದಿ.</li>
              <li><strong>ಗಣಿತ ಮತ್ತು ರೀಸನಿಂಗ್:</strong> SSC CGL ಮಾದರಿಯಲ್ಲೇ ತಯಾರಿ ನಡೆಸಬಹುದು, ಆದರೆ ರೈಲ್ವೆ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಕೆಲವು ನಿರ್ದಿಷ್ಟ ಮಾದರಿಯ ಪ್ರಶ್ನೆಗಳು ಬರುತ್ತವೆ. ಹಿಂದಿನ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳನ್ನು ನೋಡಿ.</li>
              <li><strong>ಸಾಮಾನ್ಯ ಅರಿವು:</strong> ಇತಿಹಾಸ, ಭೂಗೋಳ, ರಾಜ್ಯಶಾಸ್ತ್ರದ ಜೊತೆಗೆ, ರೈಲ್ವೆಗೆ ಸಂಬಂಧಿಸಿದ ಜ್ಞಾನ, ಪ್ರಶಸ್ತಿಗಳು, ಕ್ರೀಡೆಗಳು ಇತ್ಯಾದಿಗಳನ್ನು ಓದಿಕೊಳ್ಳಿ.</li>
          </ul>
        `,
      },
    },
  },
};
