const { Events, ChannelType } = require('discord.js');
const { createTicket } = require('../functions/ticket');
const db = require('../database');
const config = require('../config');

module.exports = {
    name: Events.MessageCreate,
    async execute(message) {
        if (message.author.bot) return;

        if (message.channel.type === ChannelType.DM) {
            const isBlocked = db.prepare('SELECT * FROM blocked_users WHERE user_id = ?').get(message.author.id);
            if (isBlocked) {
                return message.reply('You are blocked from using ModMail.');
            }
            const modmailEnabled = db.prepare('SELECT value FROM config WHERE key = ?').get('modmail_enabled').value === 'true';
            if (!modmailEnabled) {
                return message.reply('ModMail is currently disabled.');
            }

            const guild = message.client.guilds.cache.get(config.modmail.guild);
            if (!guild) {
                return console.error('Guild not found. Please set it up in the config.');
            }

            const ticket = db.prepare('SELECT * FROM tickets WHERE user_id = ? AND status = ?').get(message.author.id, 'open');
            if (ticket) {
                const ticketChannel = guild.channels.cache.get(ticket.channel_id);
                if (ticketChannel) {
                    ticketChannel.send(`**${message.author.username}**: ${message.content}`);
                    db.prepare('INSERT INTO messages (ticket_id, user_id, message) VALUES (?, ?, ?)').run(ticket.id, message.author.id, message.content);
                }
            } else {
                await createTicket(message.author, message.content, { guild, user: message.author, reply: (msg) => message.reply(msg) });
            }
        } else if (message.channel.name.startsWith(`${message.author.username.toLowerCase()}-`)) {
            const ticket = db.prepare('SELECT * FROM tickets WHERE channel_id = ? AND status = ?').get(message.channel.id, 'open');
            if (ticket) {
                const user = await message.client.users.fetch(ticket.user_id);
                if (user) {
                    user.send(`**${message.author.username}**: ${message.content}`);
                    db.prepare('INSERT INTO messages (ticket_id, user_id, message) VALUES (?, ?, ?)').run(ticket.id, message.author.id, message.content);
                }
            }
        }
    },
};
