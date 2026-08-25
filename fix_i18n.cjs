const fs = require('fs');
let code = fs.readFileSync('src/i18n.js', 'utf8');

code = code.replace(/nav_overview: "Overview",/g, 'click_here: "Click Here",\n        nav_overview: "Overview",');
code = code.replace(/nav_overview: "Überblick",/g, 'click_here: "Hier klicken",\n        nav_overview: "Überblick",');
code = code.replace(/nav_overview: "Aperçu",/g, 'click_here: "Cliquez ici",\n        nav_overview: "Aperçu",');
code = code.replace(/nav_overview: "نظرة عامة",/g, 'click_here: "اضغط هنا",\n        nav_overview: "نظرة عامة",');
code = code.replace(/nav_overview: "概要",/g, 'click_here: "ここをクリック",\n        nav_overview: "概要",');
code = code.replace(/nav_overview: "概览",/g, 'click_here: "点击这里",\n        nav_overview: "概览",');
code = code.replace(/nav_overview: "개요",/g, 'click_here: "여기를 클릭하십시오",\n        nav_overview: "개요",');
code = code.replace(/nav_overview: "Обзор",/g, 'click_here: "Нажмите здесь",\n        nav_overview: "Обзор",');
code = code.replace(/nav_overview: "Descripción",/g, 'click_here: "Haga clic aquí",\n        nav_overview: "Descripción",');
code = code.replace(/nav_overview: "Visão Geral",/g, 'click_here: "Clique aqui",\n        nav_overview: "Visão Geral",');
code = code.replace(/nav_overview: "अवलोकन",/g, 'click_here: "यहां क्लिक करें",\n        nav_overview: "अवलोकन",');

fs.writeFileSync('src/i18n.js', code);
