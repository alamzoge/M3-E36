const fs = require('fs');
let code = fs.readFileSync('src/i18n.js', 'utf8');

// Update English
code = code.replace(
    'Explore the internal architecture that made this generation\'s inline-6 a legend. An uncompromising blend of high-revving dynamics and relentless naturally aspirated performance.',
    'Explore the internal architecture that made the S50B32 an undisputed legend in automotive history. Featuring a robust cast-iron block paired with a lightweight aluminum cylinder head, it boasts a staggering 11.3:1 compression ratio. This uncompromising blend of high-revving dynamics, forged internals, and relentless naturally aspirated performance delivers 321 horsepower at 7,400 RPM, translating to roughly 100 horsepower per liter—a benchmark for naturally aspirated engines of its era.'
);

code = code.replace(
    'BMW\'s variable valve timing system dynamically alters camshaft phasing to dramatically flatten the torque curve. This provides immediate, savage pulling power at any RPM while maintaining a smooth idle and excellent low-end drivability.',
    'The revolutionary Double-VANOS (Variable Nockenwellen Steuerung) system is the beating heart of the engine\'s flexibility. Unlike its predecessor, it continuously and dynamically alters both intake and exhaust camshaft phasing. This advanced high-pressure system dramatically flattens the torque curve, ensuring that 80% of peak torque is available from just 3,250 RPM. The result is immediate, savage pulling power across the entire rev range, combined with a perfectly smooth idle and exceptional low-end drivability.'
);

code = code.replace(
    'A free-flowing intake architecture meticulously tuned to maximize airflow velocity. By optimizing the air path directly into the combustion chambers, it delivers the telepathic throttle response and intoxicating induction howl the M3 is famous for.',
    'A masterpiece of airflow engineering, the intake features Individual Throttle Bodies (ITBs) for each of the six cylinders. By placing the throttle plates mere inches from the intake valves, airflow velocity is maximized and restriction is virtually eliminated. This meticulously tuned architecture delivers the telepathic, razor-sharp throttle response the M3 is famous for, accompanied by a deeply intoxicating, mechanical induction howl that intensifies as the engine approaches its soaring 7,600 RPM redline.'
);

// Update Arabic
code = code.replace(
    'استكشف البنية الداخلية التي جعلت من هذا المحرك السداسي الأسطوانات أسطورة. مزيج لا هوادة فيه من ديناميكيات الدوران العالي والأداء القوي للسحب الطبيعي.',
    'استكشف البنية الداخلية التي جعلت محرك S50B32 أسطورة لا جدال فيها في تاريخ السيارات. بفضل كتلة المحرك المصنوعة من الحديد الزهر المتين ورأس الأسطوانة المصنوع من الألومنيوم خفيف الوزن، يتميز المحرك بنسبة انضغاط تبلغ 11.3:1. هذا المزيج الفريد من القطع الداخلية المطروقة والأداء القوي للسحب الطبيعي يولد قوة مذهلة تبلغ 321 حصاناً عند 7400 دورة في الدقيقة، وهو ما يعادل تقريباً 100 حصان لكل لتر - وهو معيار قياسي للمحركات ذات السحب الطبيعي في ذلك العصر.'
);

code = code.replace(
    'يغير نظام توقيت الصمامات المتغير من BMW طور عمود الكامات ديناميكياً لتسطيح منحنى عزم الدوران بشكل كبير. يوفر هذا قوة سحب فورية وشرسة عند أي عدد دورات مع الحفاظ على التباطؤ السلس والقيادة الممتازة في السرعات المنخفضة.',
    'نظام Double-VANOS الثوري هو القلب النابض لمرونة هذا المحرك. على عكس سابقه، يقوم هذا النظام بتغيير توقيت عمود الكامات للسحب والعادم بشكل مستمر وديناميكي. يعمل هذا النظام المتطور عالي الضغط على تسطيح منحنى عزم الدوران بشكل كبير، مما يضمن توفر 80٪ من أقصى عزم دوران بدءاً من 3250 دورة في الدقيقة فقط. والنتيجة هي قوة سحب فورية وشرسة في جميع نطاقات الدوران، بالإضافة إلى ثبات مثالي للمحرك أثناء التباطؤ واستجابة ممتازة في السرعات المنخفضة.'
);

code = code.replace(
    'بنية سحب خالية من العوائق تم ضبطها بدقة لزيادة سرعة تدفق الهواء. من خلال تحسين مسار الهواء مباشرة إلى غرف الاحتراق، فإنه يوفر استجابة خانق تخاطرية وصوت سحب مسكر تشتهر به M3.',
    'تحفة فنية في هندسة تدفق الهواء، حيث يتميز نظام السحب بصمامات خانق فردية (ITBs) لكل أسطوانة من الأسطوانات الست. من خلال وضع لوحات الخانق على بعد بوصات قليلة من صمامات السحب، يتم زيادة سرعة تدفق الهواء إلى أقصى حد وإزالة القيود تقريباً. تقدم هذه البنية المضبوطة بدقة استجابة خانق فورية وحادة للغاية تشتهر بها سيارة M3، مصحوبة بصوت سحب ميكانيكي آسر يزداد قوة كلما اقترب المحرك من الخط الأحمر البالغ 7600 دورة في الدقيقة.'
);

fs.writeFileSync('src/i18n.js', code);
