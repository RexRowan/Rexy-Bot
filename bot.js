import { Client, GatewayIntentBits } from 'discord.js';

let connectionSettings;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=discord',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Discord not connected');
  }
  return accessToken;
}

async function createDiscordBot() {
  const token = await getAccessToken();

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
**Discord.js Version:** ${require('discord.js').version}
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
