# Discord Bot MVP

A simple Discord bot with basic command handling capabilities.

## Features

### Text Commands (Prefix: `!`)
- **Ping Command** (`!ping`) - Check bot latency and response time
- **Help Command** (`!help`) - Display all available commands
- **Info Command** (`!info`) - Show bot information and statistics

### Slash Commands
- **Badge Command** (`/badge`) - Learn how to claim the Discord Active Developer Badge

## Setup Instructions

### 1. Create a Discord Bot

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name
3. Navigate to the "Bot" section in the left sidebar
4. Click "Add Bot" (if you haven't already)
5. **Important**: Under "Privileged Gateway Intents", enable:
   - Message Content Intent ✅
   - Server Members Intent (optional)
   - Presence Intent (optional)

### 2. Get Your Bot Token

1. In the "Bot" section, under "Token", click "Reset Token"
2. Copy the token that appears (you'll only see it once!)
3. Add it to your Replit Secrets as `DISCORD_BOT_TOKEN`

⚠️ **Important**: Make sure you copy the **Bot Token**, not the Client Secret or OAuth2 token!

### 3. Invite the Bot to Your Server

1. Go to "OAuth2" → "URL Generator"
2. Select the following scopes:
   - `bot`
   - `applications.commands` (for slash commands)
3. Select the following bot permissions:
   - Send Messages
   - Read Messages/View Channels
   - Read Message History
   - Use Slash Commands
4. Copy the generated URL and open it in your browser
5. Select your server and authorize the bot

### 4. Run the Bot

The bot will automatically start when you run this Repl. Check the console for confirmation:
- ✅ Bot is online and ready!
- 📝 Logged in as [Your Bot Name]

## Troubleshooting

### "An invalid token was provided" Error

This usually means:
1. The token was copied incorrectly (missing characters or extra spaces)
2. The token has been regenerated/reset in the Discord Developer Portal
3. You're using the wrong type of token (make sure it's the **Bot Token**)

**Solution**: Go back to the Discord Developer Portal, reset your bot token, copy the new one carefully, and update `DISCORD_BOT_TOKEN` in Replit Secrets.

### Bot is online but doesn't respond to commands

1. Make sure "Message Content Intent" is enabled in the Discord Developer Portal
2. Restart the bot after enabling the intent
3. Check that you're using the correct prefix: `!`
4. Make sure the bot has permission to read and send messages in the channel

## Commands

### Text Commands (use `!` prefix)
- `!ping` - Check bot response time and API latency
- `!help` - Display all available commands
- `!info` - Show bot information (uptime, server count, versions)

### Slash Commands (use `/` prefix)
- `/badge` - Get information about claiming the Discord Active Developer Badge

## 🏆 Active Developer Badge

This bot includes a slash command that helps you qualify for Discord's **Active Developer Badge**! 

**How to get the badge:**
1. Use the `/badge` command in any server where your bot is present
2. Wait 24 hours after using the command
3. Visit the [Active Developer Portal](https://discord.com/developers/active-developer)
4. Select your application and claim your badge!

The badge will appear on your Discord profile once claimed.

## Next Steps

This is an MVP! You can extend it with:
- More custom commands
- Role management
- Welcome messages for new members
- Moderation features
- Music playback
- Database integration
- And much more!

## Tech Stack

- **Node.js** 20
- **Discord.js** v14.16.3
- **Replit** for hosting and secrets management
