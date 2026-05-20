
// ========== SHAKL TURLARI VA NOMLARI ==========

const shapeTypes = Array.from({ length: 18 }, (_, i) => `grid${i + 1}`);
const shapeNames = Object.fromEntries(
  shapeTypes.map((key, i) => [key, `${i + 1}-shakl`])
);

// ========== SVG GENERATOR ==========
function createSVG(type) {
    const strokeC = "#2c5f7a";
    const fillC = "#c6e3ea";

    switch (type) {
        case "grid1":
            return `<svg viewBox="0 0 90 120" xmlns="http://www.w3.org/2000/svg">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                    </svg>`;
        case "grid2":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="45" y1="6" x2="45" y2="114" stroke="${strokeC}" stroke-width="5" stroke-linecap="round"/>
                    </svg>`;
        case "grid3":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="31" y1="6" x2="31" y2="114" stroke="${strokeC}" stroke-width="5" stroke-linecap="round"/>
                        <line x1="59" y1="6" x2="59" y2="114" stroke="${strokeC}" stroke-width="5" stroke-linecap="round"/>
                    </svg>`;
        case "grid4":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="6" y1="60" x2="84" y2="60" stroke="${strokeC}" stroke-width="5" stroke-linecap="round"/>
                    </svg>`;
        case "grid5":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="6" y1="41" x2="84" y2="41" stroke="${strokeC}" stroke-width="5" stroke-linecap="round"/>
                        <line x1="6" y1="79" x2="84" y2="79" stroke="${strokeC}" stroke-width="5" stroke-linecap="round"/>
                    </svg>`;
        case "grid6":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="45" y1="6" x2="45" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="6" y1="60" x2="84" y2="60" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid7":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="45" y1="40" x2="45" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="6" y1="40" x2="84" y2="40" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid8":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="31" y1="40" x2="31" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="59" y1="40" x2="59" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="6" y1="40" x2="84" y2="40" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid9":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="45" y1="4" x2="45" y2="40" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="31" y1="40" x2="31" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="59" y1="40" x2="59" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="6" y1="40" x2="84" y2="40" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid10":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="24" y1="40" x2="24" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="45" y1="4" x2="45" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="66" y1="40" x2="66" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="6" y1="40" x2="84" y2="40" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid11":
            return `<svg viewBox="0 0 120 150">
                        <rect x="4" y="4" width="112" height="142" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="4" y1="45" x2="116" y2="45" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="60" y1="4" x2="60" y2="45" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="27" y1="45" x2="27" y2="144" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="49" y1="45" x2="49" y2="144" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="71" y1="45" x2="71" y2="144" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="93" y1="45" x2="93" y2="144" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid12":
            return `<svg viewBox="0 0 120 150">
                        <rect x="4" y="4" width="112" height="142" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="4" y1="45" x2="116" y2="45" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="22" y1="45" x2="22" y2="144" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="41" y1="45" x2="41" y2="144" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="60" y1="4" x2="60" y2="144" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="79" y1="45" x2="79" y2="144" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="98" y1="45" x2="98" y2="144" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid13":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="4" y1="30" x2="84" y2="30" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="4" y1="90" x2="84" y2="90" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="45" y1="30" x2="45" y2="90" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid14":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="4" y1="30" x2="84" y2="30" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="4" y1="90" x2="84" y2="90" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="31" y1="30" x2="31" y2="90" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="59" y1="30" x2="59" y2="90" stroke="${strokeC}" stroke-width="5"/>
                        
                    </svg>`;
        case "grid15":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="4" y1="30" x2="84" y2="30" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="4" y1="90" x2="84" y2="90" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="45" y1="4" x2="45" y2="30" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="45" y1="90" x2="45" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="31" y1="30" x2="31" y2="90" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="59" y1="30" x2="59" y2="90" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid16":
            return `<svg viewBox="0 0 90 120">
                        <rect x="4" y="4" width="82" height="112" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="4" y1="30" x2="84" y2="30" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="4" y1="90" x2="84" y2="90" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="24" y1="30" x2="24" y2="90" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="45" y1="4" x2="45" y2="114" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="66" y1="30" x2="66" y2="90" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid17":
            return `<svg viewBox="0 0 120 150">
                        <rect x="4" y="4" width="112" height="142" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="4" y1="36" x2="116" y2="36" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="4" y1="116" x2="116" y2="116" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="60" y1="4" x2="60" y2="36" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="60" y1="116" x2="60" y2="146" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="27" y1="36" x2="27" y2="116" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="49" y1="36" x2="49" y2="116" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="71" y1="36" x2="71" y2="116" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="93" y1="36" x2="93" y2="116" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        case "grid18":
            return `<svg viewBox="0 0 120 150">
                        <rect x="4" y="4" width="112" height="142" fill="${fillC}" stroke="${strokeC}" stroke-width="5" rx="0"/>
                        <line x1="4" y1="36" x2="116" y2="36" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="4" y1="116" x2="116" y2="116" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="22" y1="36" x2="22" y2="116" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="41" y1="36" x2="41" y2="116" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="60" y1="4" x2="60" y2="144" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="79" y1="36" x2="79" y2="116" stroke="${strokeC}" stroke-width="5"/>
                        <line x1="98" y1="36" x2="98" y2="116" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
        default:
            return `<svg viewBox="0 0 90 120">
                        <rect width="90" height="120" fill="${fillC}" stroke="${strokeC}" stroke-width="5"/>
                    </svg>`;
    }
}

// Agar kerak bo‘lsa, global obyektga bog‘laymiz
window.shapeTypes = shapeTypes;
window.shapeNames = shapeNames;
window.createSVG = createSVG;