const fs = require('fs');
let htmlCode = fs.readFileSync('index.html', 'utf8');

// Update marquee text
htmlCode = htmlCode.replace(/E36 EVOLUTION/g, 'EFFICIENCY');
fs.writeFileSync('index.html', htmlCode);

let jsCode = fs.readFileSync('script.js', 'utf8');
// Slow down marquee speed
jsCode = jsCode.replace(/xPercent: -300,/g, 'xPercent: -40,');
fs.writeFileSync('script.js', jsCode);
