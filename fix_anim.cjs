const fs = require('fs');
let code = fs.readFileSync('script.js', 'utf8');

code = code.replace(/gsap\.utils\.toArray\('\.anim-fade-up'\)\.forEach\(element => {[\s\S]*?}\);/m, 
`gsap.utils.toArray('.anim-fade-up').forEach(element => {
    gsap.fromTo(element, 
        { y: 60, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 2.5,
            ease: "power3.out",
            scrollTrigger: {
                trigger: element,
                start: "top 85%", 
                toggleActions: "play none none reverse"
            }
        }
    );
});`);

code = code.replace(/gsap\.utils\.toArray\('\.stagger-up'\)\.forEach\(container => {[\s\S]*?}\);/m, 
`gsap.utils.toArray('.stagger-up').forEach(container => {
    const children = container.children;
    gsap.fromTo(children,
        { y: 40, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 2.0,
            stagger: 0.4,
            ease: "power3.out",
            scrollTrigger: {
                trigger: container,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});`);

fs.writeFileSync('script.js', code);
