import { Client, GatewayIntentBits, REST, Routes, version as discordVersion } from 'discord.js';

async function registerSlashCommands(client, token) {
  const commands = [
    {
      name: 'badge',
      description: 'Learn how to get the Discord Active Developer Badge'
    }
  ];

  const rest = new REST({ version: '10' }).setToken(token);

  try {
    console.log('🔄 Registering slash commands...');
    
    await rest.put(
      Routes.applicationCommands(client.user.id),
      { body: commands }
    );
    
    console.log('✅ Slash commands registered successfully!');
  } catch (error) {
    console.error('❌ Error registering slash commands:', error);
  }
}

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

  client.once('ready', async () => {
    console.log(`✅ Bot is online and ready!`);
    console.log(`📝 Logged in as ${client.user.tag}`);
    console.log(`🤖 Bot is in ${client.guilds.cache.size} server(s)`);
    console.log(`💬 Command prefix: ${PREFIX}`);
    
    await registerSlashCommands(client, token);
  });

  client.on('interactionCreate', async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'badge') {
      await interaction.reply({
        embeds: [{
          color: 0x5865F2,
          title: '🏆 Active Developer Badge',
          description: 'Congratulations on building your Discord bot!\n\nYou can now claim the **Active Developer Badge** on Discord.',
          fields: [
            {
              name: '📋 How to Claim',
              value: '1. Go to [Discord Developer Portal](https://discord.com/developers/active-developer)\n2. Select your application\n3. Click "Claim Badge"\n4. The badge will appear on your profile!',
              inline: false
            },
            {
              name: '✅ Requirements',
              value: '• Have an active bot with slash commands\n• Use the slash command in a server\n• Wait 24 hours after command usage',
              inline: false
            },
            {
              name: '💡 Tip',
              value: 'This bot already has slash commands! Just use `/badge` and wait 24 hours, then claim your badge.',
              inline: false
            }
          ],
          footer: {
            text: 'Built with Discord.js',
            icon_url: 'https://discord.js.org/static/logo.svg'
          },
          timestamp: new Date().toISOString()
        }]
      });
    }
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
