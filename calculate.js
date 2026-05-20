// ========== calculate.js ==========
// Hisobot tugmasi bosilganda barcha shakllar bo‘yicha hisob-kitoblar va jadval

// --- 1. Har bir shakl uchun hisoblash funksiyasi ---
function calculateForShape(shape) {
    const w = shape.params.kenglik || 0;
    const h = shape.params.balandlik || 0;
    const framuga = shape.params.framuga || 0;
    const doska = shape.params.doska || 0;
    const soni = shape.params.soni || 1;

    // Asosiy hisoblar (formulalarni o‘zgartirishingiz mumkin)
    const maydon_m2 = (w * h) / 1_000_000;
    const perimetr_m = (2 * (w + h)) / 1000;
    const framugaMaydoni = (w * framuga) / 1_000_000;
    const doskaMaydoni = (w * doska) / 1_000_000;

    return {
        maydon_m2: maydon_m2,
        perimetr_m: perimetr_m,
        framugaMaydoni_m2: framugaMaydoni,
        doskaMaydoni_m2: doskaMaydoni,
        umumiySoni: soni,
    };
}

// --- 2. Barcha shakllarni yig‘ib, hisobot yaratish ---
    function generateFullReport() {
        let shapesArray = window.shapes;
        if (!shapesArray || !shapesArray.length) {
            if (typeof shapes !== 'undefined' && shapes.length) {
                shapesArray = shapes;
            } else {
                alert("Hech qanday shakl mavjud emas. Avval shakl qo‘shing.");
                return;
            }
        }

        const shapeNames = window.shapeNames || {};
        const reportData = shapesArray.map(shape => {
            const calc = calculateForShape(shape);
            return {
                id: shape.id,
                type: shape.type,
                name: shapeNames[shape.type] || shape.type,
                params: { ...shape.params },
                calculations: calc
            };
        });

    // HTML jadval yaratish
    const htmlContent = `<!DOCTYPE html>
    <html>
    <head><meta charset="UTF-8"><title>AkfaRomchi - Hisobot</title>
    <style>
        *{margin:0;padding:0;box-sizing:border-box}
        body{font-family:'Segoe UI',Roboto,sans-serif;background:#eef2f5;padding:30px 20px}
        .container{max-width:1300px;margin:0 auto;background:white;border-radius:28px;padding:20px 24px 32px;box-shadow:0 8px 20px rgba(0,0,0,0.1)}
        h1{font-size:26px;color:#1f6392;border-left:5px solid #2d8ecf;padding-left:18px;margin-bottom:24px}
        .shape-card{margin-bottom:40px;border-bottom:1px solid #d4e0e8;padding-bottom:28px}
        .shape-title{font-size:20px;font-weight:700;color:#1e4a6e;background:#e9f2f8;display:inline-block;padding:6px 18px;border-radius:40px;margin-bottom:20px}
        table{width:100%;border-collapse:collapse;margin-bottom:20px}
        th{background:#2c7da0;color:white;padding:10px;text-align:left}
        td{border:1px solid #dde6ef;padding:8px 12px}
        .param-table td:first-child{background:#f4f9fc;width:30%}
        .calc-table td:first-child{background:#f9f3e8;width:35%}
        h3{font-size:18px;margin:16px 0 8px;color:#1f5e7e}
        .footer{text-align:center;font-size:12px;color:#6c8ea0;border-top:1px solid #d4e0e8;padding-top:20px;margin-top:10px}
        button{background:#2c7da0;border:none;color:white;padding:8px 24px;border-radius:30px;cursor:pointer;margin-top:10px}
        button:hover{background:#1f5e7e}
    </style>
    </head>
    <body>
    <div class="container">
        <h1>📊 Buyurtma bo‘yicha hisobot</h1>
        ${reportData.map((item, idx) => `
            <div class="shape-card">
                <div class="shape-title">${idx+1}. ID:${String(item.id).padStart(3,'0')} (${item.name} ${item.type})</div>

                

                <h3>📏 O‘lchamlar va parametrlar</h3>
                <table class="param-table">
                    <tr>
                        <th>Parametr</th>
                        <th>Qiymat</th>
                    </tr>
                    ${Object.entries(item.params).map(([key, val]) => `<tr><td>${key}</td><td>${val}</td></tr>`).join('')}
                </table>
                <h3>📐 Hisob-kitoblar</h3>
                <table class="calc-table">
                    <tr><th>Ko‘rsatkich</th><th>Qiymat</th></tr>
                    <tr><td>Maydon (m²)</td><td>${item.calculations.maydon_m2.toFixed(2)}</td></tr>
                    <tr><td>Perimetr (m)</td><td>${item.calculations.perimetr_m.toFixed(2)}</td></tr>
                    <tr><td>Framuga maydoni (m²)</td><td>${item.calculations.framugaMaydoni_m2.toFixed(2)}</td></tr>
                    <tr><td>Doska maydoni (m²)</td><td>${item.calculations.doskaMaydoni_m2.toFixed(2)}</td></tr>
                    <tr><td>Umumiy soni (dona)</td><td>${item.calculations.umumiySoni}</td></tr>
                </table>
            </div>
        `).join('')}
        <div style="text-align:center"><button onclick="window.close()">❌ Yopish</button></div>
        <div class="footer">🧮 Formulalar calculate.js ichida o‘zgartirilishi mumkin.</div>
    </div>
    </body>
    </html>`;

    // Yangi oynada ochish (agar popup bloker bo‘lsa, alternativ)
    const reportWindow = window.open("", "_blank");
    if (!reportWindow) {
        alert("Hisobot sahifasi ochilmadi. Iltimos, brauzeringizda qalqib chiquvchi oynalarni (popup) ruxsat eting.");
        return;
    }
    reportWindow.document.write(htmlContent);
    reportWindow.document.close();
}

// Funksiyani global qilish (kerak bo'lsa)
window.generateFullReport = generateFullReport;