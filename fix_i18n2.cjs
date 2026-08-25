const fs = require('fs');
let code = fs.readFileSync('src/i18n.js', 'utf8');

code = code.replace(/document\.documentElement\.dir = isRTL \? 'rtl' : 'ltr';/g, '');

const englishAdds = `
        stealth_evo: "Stealth Evolution",
        the_heart: "The Heart",
        heart_desc: "The European 3.2-liter evolution. An engineering masterpiece pushing 100 horsepower per liter naturally aspirated.",
        curated_heritage: "Curated Heritage | 1995-1999",
        flawless_balance: "Flawless Balance",
        explore_internals: "Explore Internals",
        click_here: "Click Here",`;

const arabicAdds = `
        stealth_evo: "التطور الخفي",
        the_heart: "القلب",
        heart_desc: "التطور الأوروبي سعة 3.2 لتر. تحفة هندسية تدفع 100 حصان لكل لتر بالسحب الطبيعي.",
        curated_heritage: "تراث منتقى | 1995-1999",
        flawless_balance: "توازن لا تشوبه شائبة",
        explore_internals: "اكتشف الأجزاء الداخلية",
        click_here: "اضغط هنا",`;

code = code.replace(/en: {/g, 'en: {' + englishAdds);
code = code.replace(/ar: {/g, 'ar: {' + arabicAdds);

fs.writeFileSync('src/i18n.js', code);
