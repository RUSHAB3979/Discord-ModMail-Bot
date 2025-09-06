const { SlashCommandBuilder } = require('@discordjs/builders');
const db = require('../../database');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('history')
        .setDescription('View a user\'s ticket history')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('The user to view the history of')
                .setRequired(true)),
    async execute(interaction) {
        const user = interaction.options.getUser('user');
        const tickets = db.prepare('SELECT * FROM tickets WHERE user_id = ? ORDER BY created_at DESC').all(user.id);

        if (tickets.length === 0) {
            return interaction.reply({ content: 'This user has no ticket history.', ephemeral: true });
        }

        const ticketList = tickets.map(t => {
            const transcriptLink = t.status === 'closed' ? ` [Transcript](logs/transcript-${t.id}.html)` : '';
            return `**ID:** ${t.id} | **Status:** ${t.status} | **Created:** ${new Date(t.created_at).toLocaleDateString()}${transcriptLink}`;
        }).join('\n');

        await interaction.reply({
            embeds: [{
                title: `Ticket History for ${user.tag}`,
                description: ticketList,
            }],
            ephemeral: true,
        });
    },
};
