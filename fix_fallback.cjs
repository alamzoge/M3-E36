const fs = require('fs');
let code = fs.readFileSync('src/i18n.js', 'utf8');

code = code.replace(/if \(t\[key\]\) {/g, "if (t[key] || translations['en'][key]) {\n            el.textContent = t[key] || translations['en'][key];\n        } else if (false) {");

fs.writeFileSync('src/i18n.js', code);
