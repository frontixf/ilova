// --- Telegram Sozlamalari ---
const TG_TOKEN = "7953258414:AAH_XXXXXXXXXXXXXXX"; // O'z bot tokeningizni qo'ying
const CHAT_ID = "12345678"; // O'z chat ID-ingizni qo'ying

const translations = {
    uz: { web: "Web Saytlar", bot: "Telegram Botlar", welcome: "Salom" },
    ru: { web: "Веб-сайты", bot: "Телеграм боты", welcome: "Привет" },
    en: { web: "Web Sites", bot: "Telegram Bots", welcome: "Hello" }
};

function changeLang(lang) {
    document.getElementById('title-web').innerText = translations[lang].web;
    document.getElementById('title-bot').innerText = translations[lang].bot;
    document.getElementById('welcome-text').childNodes[0].textContent = translations[lang].welcome + ", ";
}

async function sendOrder(service) {
    const name = localStorage.getItem('f_name');
    const phone = localStorage.getItem('f_phone');
    
    const text = `🚀 *Yangi Buyurtma!*\n\n👤 Mijoz: ${name}\n📞 Tel: ${phone}\n🛠 Xizmat: ${service}\n\n#FrontixApp`;

    try {
        const res = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: CHAT_ID, text: text, parse_mode: "Markdown" })
        });
        if(res.ok) alert("Buyurtmangiz yuborildi! ✅");
        else alert("Xatolik! Bot tokenini tekshiring.");
    } catch (e) { alert("Internet aloqasi yo'q!"); }
}