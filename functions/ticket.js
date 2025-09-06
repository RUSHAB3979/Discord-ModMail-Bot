const { ChannelType, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const db = require('../database');
const config = require('../config');

async function createTicket(user, reason, interaction) {
    const guild = interaction.guild;
    const category = guild.channels.cache.find(c => c.name === config.modmail.category && c.type === ChannelType.GuildCategory);

    if (!category) {
        return interaction.reply({ content: 'ModMail category not found. Please set it up first.', ephemeral: true });
    }

    const channelName = `${user.username}-${user.discriminator}`;
    const existingChannel = guild.channels.cache.find(c => c.name === channelName);
    if (existingChannel) {
        return interaction.reply({ content: 'A ticket for this user already exists.', ephemeral: true });
    }

    const ticketChannel = await guild.channels.create({
        name: channelName,
        type: ChannelType.GuildText,
        parent: category,
        topic: `Ticket for ${user.tag} (${user.id})`,
        permissionOverwrites: [
            {
                id: guild.roles.everyone,
                deny: ['ViewChannel'],
            },
            {
                id: user.id,
                allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory', 'AttachFiles'],
            },
            {
                id: interaction.client.user.id,
                allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory', 'EmbedLinks', 'AttachFiles'],
            },
            // Add mod and admin roles from config
        ],
    });

    const ticket = db.prepare('INSERT INTO tickets (user_id, channel_id) VALUES (?, ?)').run(user.id, ticketChannel.id);
    db.prepare('INSERT INTO messages (ticket_id, user_id, message) VALUES (?, ?, ?)').run(ticket.lastInsertRowid, interaction.user.id, reason);

    await user.send({
        embeds: [{
            title: 'Ticket Created',
            description: `A ticket has been created for you in ${guild.name}.`,
            color: config.modmail.color,
        }],
    });

    const row = new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
                .setCustomId('close-ticket')
                .setLabel('Close')
                .setStyle(ButtonStyle.Danger),
            new ButtonBuilder()
                .setCustomId('block-user')
                .setLabel('Block')
                .setStyle(ButtonStyle.Secondary),
        );

    await ticketChannel.send({
        embeds: [{
            title: 'New Ticket',
            description: `Ticket created for ${user.tag} by ${interaction.user.tag}.\n\nReason: ${reason}`,
            color: config.modmail.color,
        }],
        components: [row],
    });

    return interaction.reply({ content: `Ticket created for ${user.tag} in ${ticketChannel}`, ephemeral: true });
}

module.exports = { createTicket };
