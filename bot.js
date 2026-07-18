require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEB_APP_URL = process.env.WEBAPP_URL || 'https://okeanmarket.app';

// --- 1. ADMINLAR ID RO'YXATI (Sizniki va sherigingizniki) ---
const ADMIN_IDS = [
    1332582307, 
    8146600957
];

// --- 2. KURYERLAR ID RO'YXATI (YANGI) ---
// Bu yerga kuryerlarning ID raqamlarini vergul bilan yozing
const COURIER_IDS = [
    7487725350,
];

if (!BOT_TOKEN || BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE') {
  console.warn('⚠️ BOT_TOKEN is not set in .env. Please provide a valid token.');
}

const bot = new Telegraf(BOT_TOKEN || 'DUMMY_TOKEN');

// 3. Menu Button (Chat pastidagi doimiy tugma)
const setupMenuButton = async () => {
    try {
        await bot.telegram.setChatMenuButton({
            menuButton: {
                type: 'web_app',
                text: 'Market 🛒',
                web_app: { url: WEB_APP_URL }
            }
        });
        console.log('✅ Menu tugmasi sozlandi');
    } catch (error) {
        console.error('❌ Menu tugmasini sozlashda xato:', error.message);
    }
};

// 4. /start komandasi logikasi
bot.start(async (ctx) => {
  const name = ctx.from.first_name || 'foydalanuvchi';
  const userId = ctx.from.id;

  // Foydalanuvchi rolini tekshiramiz
  const isAdmin = ADMIN_IDS.includes(userId);
  const isCourier = COURIER_IDS.includes(userId);
  
  let welcomeMessage = `👋 *Salom, ${name}!*\n\n*OkeanMarket* — qulay va tezkor xaridlar platformasi.`;
  
  // Asosiy tugma (Hamma uchun chiqadi)
  let buttons = [
      [Markup.button.webApp('🚀 Okean Marketni ochish', WEB_APP_URL)]
  ];

  // AGAR ADMIN BO'LSA
  if (isAdmin) {
      welcomeMessage += `\n\n🕵️‍♂️ *Siz Adminsiz.* Boshqaruv paneliga kirishingiz mumkin.`;
      buttons.push([
          Markup.button.webApp('⚙️ Admin Panel', `${WEB_APP_URL}/admin`)
      ]);
  }

  // AGAR KURYER BO'LSA (YANGI)
  if (isCourier) {
      welcomeMessage += `\n\n🛵 *Siz Kuryersiz.* Buyurtmalarni qabul qilish uchun panelga o'ting.`;
      buttons.push([
          Markup.button.webApp('🛵 Kuryer Paneli', `${WEB_APP_URL}/courier`)
      ]);
  }

  // Agar oddiy foydalanuvchi bo'lsa
  if (!isAdmin && !isCourier) {
      welcomeMessage += `\nMarketni ochish uchun pastdagi tugmani bosing! 🌊`;
  }

  return ctx.replyWithMarkdown(
    welcomeMessage,
    Markup.inlineKeyboard(buttons)
  );
});

// 5. Boshqa xabarlar uchun (fallback)
bot.on('message', (ctx) => {
    const userId = ctx.from.id;
    const isAdmin = ADMIN_IDS.includes(userId);
    const isCourier = COURIER_IDS.includes(userId);

    let buttons = [
        [Markup.button.webApp('🚀 Okean Marketni ochish', WEB_APP_URL)]
    ];

    if (isAdmin) {
        buttons.push([Markup.button.webApp('⚙️ Admin Panel', `${WEB_APP_URL}/admin`)]);
    }

    if (isCourier) {
        buttons.push([Markup.button.webApp('🛵 Kuryer Paneli', `${WEB_APP_URL}/courier`)]);
    }

    return ctx.reply('Quyidagi tugmalar orqali davom eting:', 
        Markup.inlineKeyboard(buttons)
    );
});

// Botni ishga tushirish
setupMenuButton();

bot.launch()
  .then(() => console.log('🚀 OkeanMarket Bot is live!'))
  .catch((err) => console.error('Failed to launch bot:', err));

// Graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));