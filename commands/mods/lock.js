const { SlashCommandBuilder } = require('@discordjs/builders');
const db = require('../../database');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('lock')
        .setDescription('Toggle ModMail ticketing system'),
    async execute(interaction) {
        const enabled = db.prepare('SELECT value FROM config WHERE key = ?').get('modmail_enabled').value;
        const newValue = enabled === 'true' ? 'false' : 'true';
        db.prepare('UPDATE config SET value = ? WHERE key = ?').run(newValue, 'modmail_enabled');
        await interaction.reply(`ModMail has been ${newValue === 'true' ? 'unlocked' : 'locked'}.`);
    },
};
