const { SlashCommandBuilder } = require('@discordjs/builders');
const db = require('../../database');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('block')
        .setDescription('Block or unblock a user from using ModMail')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('The user to block or unblock')
                .setRequired(true)),
    async execute(interaction) {
        const user = interaction.options.getUser('user');
        const isBlocked = db.prepare('SELECT * FROM blocked_users WHERE user_id = ?').get(user.id);

        if (isBlocked) {
            db.prepare('DELETE FROM blocked_users WHERE user_id = ?').run(user.id);
            await interaction.reply(`${user} has been unblocked.`);
        } else {
            db.prepare('INSERT INTO blocked_users (user_id) VALUES (?)').run(user.id);
            await interaction.reply(`${user} has been blocked.`);
        }
    },
};
