<p align="center">
<img src="https://i.imgur.com/CtK5GsY.png" alt="drawing" width="200"/>
</p>

# Discord ModMail Bot <!-- omit in toc -->

![Maintenance](https://img.shields.io/maintenance/yes/2023?style=plastic)
![GitHub package.json version](https://img.shields.io/github/package-json/v/AnthonyVTdev/Discord-ModMail-Bot)
![GitHub repo size](https://img.shields.io/github/repo-size/AnthonyVTdev/Discord-ModMail-Bot)
![GitHub package.json dependency version (prod)](https://img.shields.io/github/package-json/dependency-version/AnthonyVTdev/Discord-ModMail-Bot/discord.js)
![Discord Support](https://img.shields.io/discord/889487066440818690?label=Discord%20Support&labelColor=FFFFF&style=plastic&logo=Discord&link=https://discord.gg/ZAzGRFTv59&link=https://discord.gg/ZAzGRFTv59)

A futuristic modmail bot with enhanced features, originally by [AnthonyVTdev](https://twitter.com/AnthonyVTdev) and modernized by Jules.

# 1. Features
* Per user ticket channels
* Slash commands for all features
* Interactive buttons for ticket management
* Ticket transcripts (HTML)
* User history tracking
* Block users from using modmail
* Disable/enable modmail on command
* "Quick reply" snippets
* Fully database-driven

# 2. Commands
* Utility
  * `/about`: What is ModMail?
  * `/bot`: Bot info
  * `/discord`: Check Discord server status
* Mods
  * `/block`: Block or unblock a user from using ModMail.
  * `/history`: View a user's ticket history.
  * `/lock`: Toggle ModMail ticketing system.
  * `/open`: Open a ticket for a user.
  * `/say`: Repeats what the user said.
  * `/snippets`: View, create, and delete snippets.
* Admins
  * `/announce`: Make a formatted announcement.
  * `/dmall`: Direct message all users in the server.
  * `/makeinv`: Create an invite to a specified channel.
  * `/sendfile`: Send a file as the bot.
* Settings
  * `/setchannel`: Update channel key values.
  * `/setprefix`: Change the server prefix.
  * `/setrole`: Update role key values.

# 3. Requirements
* [NodeJS](https://node.js.org) v16.9.0 minimum
* [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git)

# 4. Documentation

## 4.1. Setup
1. Clone the repository `git clone https://github.com/AnthonyVTdev/Discord-ModMail-Bot.git`
2. Change your working directory `cd Discord-ModMail-Bot/`
3. Install NPM modules `npm install`
4. Create a `.env` file and add your bot token: `TOKEN=your_bot_token_here`
5. Run the bot with `node .` OR use [pm2](https://pm2.io) to keep it alive.
6. Run `node deploy-commands.js` to register the slash commands.
7. Invite your bot using the [Discord Permission Calculator](https://discordapi.com/permissions.html). You need your client ID which is found in your [Developer Portal](https://discord.com/developers/applications).

## 4.2. Database
The bot uses a SQLite database to store all its data. The database file `modmail.db` will be created automatically when you first run the bot. The default configuration will also be loaded into the database. You can use the `/set*` commands to change the configuration at runtime.
