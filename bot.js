const TelegramBot = require('node-telegram-bot-api');

const TOKEN = "8929585860:AAFWSHqOBZM0uAWCtKm6ymSxHENJrEBKF-k";
const MAIN_CHANNEL = "@linkdonifreei";
const LINK_CHANNEL = "@linkdonifreei";

// ربات با polling (مخصوص Worker)
const bot = new TelegramBot(TOKEN, { polling: true });

// چک عضویت
async function isMember(userId) {
    try {
        const res = await bot.getChatMember(MAIN_CHANNEL, userId);
        console.log("Member status:", res.status);
        return ["member", "administrator", "creator"].includes(res.status);
    } catch (e) {
        console.log("ERROR:", e.message);
        return false;
    }
}

// پیام‌ها
bot.on("message", async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (!msg.text || !msg.text.includes("http")) {
        return bot.sendMessage(chatId, "فقط لینک ارسال کنید.");
    }

    const member = await isMember(userId);
    if (!member) {
        return bot.sendMessage(
            chatId,
            `برای ارسال لینک باید عضو کانال زیر باشید:\n${MAIN_CHANNEL}`
        );
    }

    await bot.sendMessage(LINK_CHANNEL, `🔗 لینک جدید:\n${msg.text}`);
    bot.sendMessage(chatId, "لینک شما با موفقیت منتشر شد ✔️");
});