const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

// 1. Move 3D container to left and remove the flashing hotspot
const old3DContainer = `<div class="fixed top-24 right-4 md:right-8 w-32 h-32 md:w-48 md:h-48 z-[60] group/model pointer-events-auto">
        <canvas id="car-canvas" class="w-full h-full pointer-events-none"></canvas>
        
        <!-- Engine Hotspot Indicator -->
        <button onclick="openModal()" class="absolute top-[40%] right-[30%] w-6 h-6 rounded-full bg-white/20 border border-white/40 flex items-center justify-center cursor-pointer hover:bg-white/40 transition-colors group z-50">
            <span class="w-2 h-2 bg-white rounded-full animate-ping absolute"></span>
            <span class="w-1.5 h-1.5 bg-white rounded-full"></span>
            <span class="absolute right-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-[10px] tracking-widest uppercase bg-black/80 px-2 py-1 rounded border border-white/10 text-white"><span data-i18n="engine_hotspot">Engine Specs</span></span>
        </button>
    </div>`;

const new3DContainer = `<div class="fixed top-24 left-4 md:left-8 w-32 h-32 md:w-48 md:h-48 z-[60] group/model pointer-events-none">
        <canvas id="car-canvas" class="w-full h-full"></canvas>
    </div>`;

code = code.replace(old3DContainer, new3DContainer);

// 2. Add static "Click here" indicator to the engine image, and remove the flashing if any.
const oldEngineTrigger = `<div id="engine-trigger" class="relative w-full max-w-5xl mx-auto anim-fade-up drop-shadow-[0_35px_35px_rgba(0,0,0,0.8)] z-10 cursor-pointer group">
                <img src="s50b32_engine_stealth.jpg" alt="BMW M3 S50B32 Engine" class="w-full h-auto rounded-xl shadow-2xl shadow-black border border-white/10 mix-blend-lighten transition-transform duration-700 group-hover:scale-[1.02]" />
                
                <!-- Overlay glow to integrate with background -->
                <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent group-hover:via-black/40 transition-all duration-500"></div>
                
                <!-- Hover Prompt -->
                <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div class="bg-black/80 backdrop-blur-md border border-brand-accent/50 text-white px-6 py-3 rounded-full uppercase tracking-widest text-xs font-bold shadow-[0_0_30px_rgba(231,34,46,0.3)] flex items-center space-x-2 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        <span>Explore Internals</span>
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                    </div>
                </div>
            </div>`;

const newEngineTrigger = `<div id="engine-trigger" class="relative w-full max-w-5xl mx-auto anim-fade-up drop-shadow-[0_35px_35px_rgba(0,0,0,0.8)] z-10 cursor-pointer group">
                <img src="s50b32_engine_stealth.jpg" alt="BMW M3 S50B32 Engine" class="w-full h-auto rounded-xl shadow-2xl shadow-black border border-white/10 mix-blend-lighten transition-transform duration-700 group-hover:scale-[1.02]" />
                
                <!-- Overlay glow to integrate with background -->
                <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent group-hover:via-black/40 transition-all duration-500"></div>
                
                <!-- Static Click Here Indicator at Top Right/Side -->
                <div class="absolute top-6 right-6 md:top-8 md:right-8 bg-black/90 backdrop-blur-md border border-brand-accent/30 text-white px-4 py-2 rounded uppercase tracking-widest text-[10px] font-bold shadow-xl flex items-center space-x-2 z-20">
                    <span data-i18n="click_here">Click Here</span>
                    <svg class="w-3 h-3 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </div>
            </div>`;

code = code.replace(oldEngineTrigger, newEngineTrigger);
fs.writeFileSync('index.html', code);
