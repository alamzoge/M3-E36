const fs = require('fs');
let content = fs.readFileSync('src/i18n.js', 'utf8');
content = content.replace('    }\n};\n    ko: {', '    },\n    ko: {');
fs.writeFileSync('src/i18n.js', content);
