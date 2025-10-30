import { Client, GatewayIntentBits, version as discordVersion } from 'discord.js';

async function createDiscordBot() {
  const token = process.env.DISCORD_BOT_TOKEN;
  
  if (!token) {
    throw new Error('DISCORD_BOT_TOKEN environment variable is not set');
  }

  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds, 
      GatewayIntentBits.GuildMessages, 
      GatewayIntentBits.MessageContent
    ]
  });

  const PREFIX = '!';

  client.once('ready', () => {
    console.log(`✅ Bot is online and ready!`);
    console.log(`📝 Logged in as ${client.user.tag}`);
    console.log(`🤖 Bot is in ${client.guilds.cache.size} server(s)`);
    console.log(`💬 Command prefix: ${PREFIX}`);
  });

  client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith(PREFIX)) return;

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    try {
      if (command === 'ping') {
        const sentMessage = await message.reply('🏓 Pinging...');
        const latency = sentMessage.createdTimestamp - message.createdTimestamp;
        await sentMessage.edit(`🏓 Pong! Latency: ${latency}ms | API Latency: ${Math.round(client.ws.ping)}ms`);
      }

      else if (command === 'help') {
        const helpMessage = `
**🤖 Discord Bot Commands**

\`${PREFIX}ping\` - Check bot latency and response time
\`${PREFIX}help\` - Show this help message
\`${PREFIX}info\` - Display information about the bot

More features coming soon!
        `;
        await message.reply(helpMessage.trim());
      }

      else if (command === 'info') {
        const uptime = Math.floor(client.uptime / 1000);
        const hours = Math.floor(uptime / 3600);
        const minutes = Math.floor((uptime % 3600) / 60);
        const seconds = uptime % 60;

        const infoMessage = `
**ℹ️ Bot Information**

**Bot Name:** ${client.user.username}
**Bot Tag:** ${client.user.tag}
**Servers:** ${client.guilds.cache.size}
**Uptime:** ${hours}h ${minutes}m ${seconds}s
**Discord.js Version:** ${discordVersion}
**Node.js Version:** ${process.version}

Built with ❤️ using Discord.js
        `;
        await message.reply(infoMessage.trim());
      }

      else {
        await message.reply(`❌ Unknown command. Use \`${PREFIX}help\` to see available commands.`);
      }
    } catch (error) {
      console.error(`Error executing command ${command}:`, error);
      await message.reply('❌ An error occurred while executing that command.').catch(console.error);
    }
  });

  client.on('error', (error) => {
    console.error('Discord client error:', error);
  });

  await client.login(token);
  
  return client;
}

console.log('🚀 Starting Discord bot...');
createDiscordBot().catch(console.error);
