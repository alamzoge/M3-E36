const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Add data-i18n to nav
html = html.replace('Overview</a>', '<span data-i18n="nav_overview">Overview</span></a>');
html = html.replace('Specs</a>', '<span data-i18n="nav_specs">Specs</span></a>');
html = html.replace('Gallery</a>', '<span data-i18n="nav_gallery">Gallery</span></a>');

// Hero
html = html.replace('Discover the pure driving essence of the iconic E36.', '<span data-i18n="hero_desc">Discover the pure driving essence of the iconic E36.</span>');
html = html.replace('Explore Engine', '<span data-i18n="hero_btn">Explore Engine</span>');

// Overview
html = html.replace('A masterpiece of German engineering.', '<span data-i18n="overview_desc">A masterpiece of German engineering.</span>');
html = html.replace('Blacked out trim, shadowline accents, and an aggressive lowered stance that commands respect.', '<span data-i18n="feat_stealth_desc">Blacked out trim, shadowline accents, and an aggressive lowered stance that commands respect.</span>');
html = html.replace('The legendary European-spec 3.2L inline-six delivering raw, naturally aspirated power.', '<span data-i18n="feat_heart_desc">The legendary European-spec 3.2L inline-six delivering raw, naturally aspirated power.</span>');
html = html.replace('Perfect 50:50 weight distribution ensuring razor-sharp handling on any corner.', '<span data-i18n="feat_balance_desc">Perfect 50:50 weight distribution ensuring razor-sharp handling on any corner.</span>');

// Specs
html = html.replace('>Engine<', '><span data-i18n="spec_engine">Engine</span><');
html = html.replace('DOHC 24V VANOS', '<span data-i18n="spec_engine_desc">DOHC 24V VANOS</span>');

html = html.replace('>Architecture<', '><span data-i18n="spec_arch">Architecture</span><');
html = html.replace('Naturally Aspirated', '<span data-i18n="spec_arch_desc">Naturally Aspirated</span>');

html = html.replace('>Transmission<', '><span data-i18n="spec_trans">Transmission</span><');
html = html.replace('Rear Wheel Drive', '<span data-i18n="spec_trans_desc">Rear Wheel Drive</span>');

html = html.replace('>Top Speed<', '><span data-i18n="spec_speed">Top Speed</span><');
html = html.replace('Electronically Limited', '<span data-i18n="spec_speed_desc">Electronically Limited</span>');

html = html.replace('>Power<', '><span data-i18n="spec_power">Power</span><');
html = html.replace('@ 7,400 RPM', '<span data-i18n="spec_power_desc">@ 7,400 RPM</span>');

html = html.replace('>Torque<', '><span data-i18n="spec_torque">Torque</span><');
html = html.replace('@ 3,250 RPM', '<span data-i18n="spec_torque_desc">@ 3,250 RPM</span>');

html = html.replace('>Acceleration<', '><span data-i18n="spec_accel">Acceleration</span><');
html = html.replace('Precision Launch', '<span data-i18n="spec_accel_desc">Precision Launch</span>');

html = html.replace('>Curb Weight<', '><span data-i18n="spec_weight">Curb Weight</span><');
html = html.replace('Lightweight Chassis', '<span data-i18n="spec_weight_desc">Lightweight Chassis</span>');

html = html.replace('A soaring redline paired with a lightweight valvetrain and forged internals built for high-revving durability and smooth power delivery.', '<span data-i18n="high_rev_desc">A soaring redline paired with a lightweight valvetrain and forged internals built for high-revving durability and smooth power delivery.</span>');

// Gallery
html = html.replace('A visual tribute to the stealthy silhouette of the E36.', '<span data-i18n="gal_desc">A visual tribute to the stealthy silhouette of the E36.</span>');

// Modal
html = html.replace('>Mechanical Deep Dive<', '><span data-i18n="mod_title">Mechanical Deep Dive</span><');
html = html.replace('>Mechanical Perfection<', '><span data-i18n="mod_perf">Mechanical Perfection</span><');
html = html.replace('Explore the internal architecture that made this generation\'s inline-6 a legend. An uncompromising blend of high-revving dynamics and relentless naturally aspirated performance.', '<span data-i18n="mod_perf_desc">Explore the internal architecture that made this generation\'s inline-6 a legend. An uncompromising blend of high-revving dynamics and relentless naturally aspirated performance.</span>');

html = html.replace('>Timing System<', '><span data-i18n="mod_timing">Timing System</span><');
html = html.replace('>VANOS Architecture<', '><span data-i18n="mod_vanos">VANOS Architecture</span><');
html = html.replace('BMW\'s variable valve timing system dynamically alters camshaft phasing to dramatically flatten the torque curve. This provides immediate, savage pulling power at any RPM while maintaining a smooth idle and excellent low-end drivability.', '<span data-i18n="mod_vanos_desc">BMW\'s variable valve timing system dynamically alters camshaft phasing to dramatically flatten the torque curve. This provides immediate, savage pulling power at any RPM while maintaining a smooth idle and excellent low-end drivability.</span>');

html = html.replace('>Air Intake<', '><span data-i18n="mod_intake">Air Intake</span><');
html = html.replace('>Precision Intake System<', '><span data-i18n="mod_prec">Precision Intake System</span><');
html = html.replace('A free-flowing intake architecture meticulously tuned to maximize airflow velocity. By optimizing the air path directly into the combustion chambers, it delivers the telepathic throttle response and intoxicating induction howl the M3 is famous for.', '<span data-i18n="mod_prec_desc">A free-flowing intake architecture meticulously tuned to maximize airflow velocity. By optimizing the air path directly into the combustion chambers, it delivers the telepathic throttle response and intoxicating induction howl the M3 is famous for.</span>');

// Add the language dropdown
const langDropdownHTML = `
        <div class="relative group cursor-pointer ml-4 md:ml-8 flex items-center z-[200]">
            <svg class="w-4 h-4 text-white/60 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <div class="absolute right-0 top-full mt-2 w-32 bg-black/90 backdrop-blur-md border border-white/10 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 overflow-hidden transform translate-y-2 group-hover:translate-y-0 text-[10px] uppercase font-bold tracking-widest flex flex-col">
                <button onclick="setLanguage('en')" class="text-left px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-colors">English</button>
                <button onclick="setLanguage('de')" class="text-left px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-colors">Deutsch</button>
                <button onclick="setLanguage('fr')" class="text-left px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-colors">Français</button>
                <button onclick="setLanguage('ar')" class="text-left px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-colors">العربية</button>
                <button onclick="setLanguage('ja')" class="text-left px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-colors">日本語</button>
                <button onclick="setLanguage('zh')" class="text-left px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-colors">中文</button>
                <button onclick="setLanguage('ko')" class="text-left px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-colors">한국어</button>
            </div>
        </div>
`;

// Insert the dropdown inside the flex container of the nav
html = html.replace('nav-link">Gallery</span></a>', 'nav-link">Gallery</span></a>' + langDropdownHTML);

fs.writeFileSync('index.html', html);
