# Discord Bot MVP

## Overview
A basic Discord bot with command handling capabilities. The bot connects to Discord using the Replit Discord integration and responds to user commands.

## Recent Changes
- **October 30, 2025**: Initial project setup and MVP completion
  - Installed Node.js 20
  - Created Discord bot with command handling system
  - Implemented three text commands: !ping, !help, !info
  - Fixed ESM module compatibility (replaced require() with import)
  - Added slash command support with /badge command
  - Added Active Developer Badge feature
  - Added comprehensive README with setup and troubleshooting instructions

## Project Architecture
- **Language**: Node.js 20 with ES modules
- **Framework**: Discord.js v14
- **Authentication**: Replit Discord connector integration
- **Command Prefix**: `!` (exclamation mark)

## Current Features
- Bot connection to Discord server
- Text command handling system (prefix: `!`)
  - `!ping` - Check latency
  - `!help` - Show available commands
  - `!info` - Display bot information
- Slash command support
  - `/badge` - Active Developer Badge information
- Message event handling
- Interaction handling for slash commands
- Error handling and logging

## Structure
- `bot.js`: Main bot file with client setup and command handlers
- `package.json`: Project dependencies and scripts
- `.gitignore`: Git ignore patterns for Node.js projects

## User Preferences
None specified yet.
