const { Events } = require('discord.js');
const db = require('../database');
const { createTranscript } = require('../functions/transcript');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction) {
        if (interaction.isButton()) {
            if (interaction.customId === 'close-ticket') {
                const ticket = db.prepare('SELECT * FROM tickets WHERE channel_id = ?').get(interaction.channel.id);
                if (ticket) {
                    const transcriptPath = await createTranscript(ticket.id, interaction.client);
                    const logChannelId = db.prepare('SELECT value FROM config WHERE key = ?').get('channel_log').value;
                    const logChannel = interaction.guild.channels.cache.get(logChannelId);
                    if (logChannel) {
                        await logChannel.send({
                            content: `Transcript for ticket #${ticket.id} closed by ${interaction.user.tag}`,
                            files: [transcriptPath],
                        });
                    }
                    const user = await interaction.client.users.fetch(ticket.user_id);
                    await user.send({
                        content: 'Your ticket has been closed. Here is a transcript of the conversation.',
                        files: [transcriptPath],
                    });
                    db.prepare('UPDATE tickets SET status = ? WHERE id = ?').run('closed', ticket.id);
                    await interaction.channel.delete();
                }
            } else if (interaction.customId === 'block-user') {
                const ticket = db.prepare('SELECT * FROM tickets WHERE channel_id = ?').get(interaction.channel.id);
                if (ticket) {
                    db.prepare('INSERT INTO blocked_users (user_id) VALUES (?)').run(ticket.user_id);
                    db.prepare('UPDATE tickets SET status = ? WHERE id = ?').run('closed', ticket.id);
                    await interaction.channel.delete();
                    const user = await interaction.client.users.fetch(ticket.user_id);
                    await user.send('Your ticket has been closed and you have been blocked from using ModMail.');
                }
            }
            return;
        }

        if (!interaction.isChatInputCommand()) return;

        const command = interaction.client.commands.get(interaction.commandName);

        if (!command) {
            console.error(`No command matching ${interaction.commandName} was found.`);
            return;
        }

        try {
            await command.execute(interaction);
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
