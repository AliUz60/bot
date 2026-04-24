const mineflayer = require('mineflayer');
const { Client, GatewayIntentBits } = require('discord.js');

// --- AYARLAR ---
const DISCORD_TOKEN = 'MTQ5NjUxODc1NDMyNTIzMzg5Nw.G6NWw7.HSBuDChnXn7xzBia8W1QZ6-AnAQrtYo7G79A9U';
const CHANNEL_ID = '1497141790019686541';
const MC_SETTINGS = {
    host: 'oyna.ejdermc.com.tr',
    username: 'Ali_afk',
    version: '1.21.1',
    auth: 'offline'
};

// --- DISCORD SETUP ---
const dcClient = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

let bot;

function createBot() {
    bot = mineflayer.createBot(MC_SETTINGS);

    bot.on('spawn', () => {
        sendToDiscord("✅ **Bot sunucuya girdi!**");
    });

    bot.on('message', (jsonMsg) => {
        const msg = jsonMsg.toString();
        if (msg.trim().length > 0) {
            sendToDiscord(`\`${msg}\``); // Sunucudaki her şeyi Discord'a yazar
        }
    });

    bot.on('kicked', (reason) => {
        sendToDiscord(`❌ **Atıldı:** ${reason}`);
        setTimeout(createBot, 5000);
    });
}

async function sendToDiscord(text) {
    const channel = await dcClient.channels.fetch(CHANNEL_ID);
    if (channel) channel.send(text);
}

// Discord'dan gelen mesajı oyuna ilet
dcClient.on('messageCreate', (message) => {
    if (message.author.bot || message.channel.id !== CHANNEL_ID) return;
    if (bot) {
        bot.chat(message.content); // Discord'a ne yazarsan oyuna gider
    }
});

dcClient.once('ready', () => {
    console.log("Discord aktif!");
    createBot();
});

dcClient.login(DISCORD_TOKEN);