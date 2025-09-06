const { SlashCommandBuilder } = require('@discordjs/builders');
const db = require('../../database');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setprefix')
        .setDescription('Change the server prefix (mention will always work)')
        .addStringOption(option =>
            option.setName('newprefix')
                .setDescription('The new prefix to set')
                .setRequired(true)),
    async execute(interaction) {
        const newPrefix = interaction.options.getString('newprefix');
        const currentPrefix = db.prepare('SELECT value FROM config WHERE key = ?').get('prefix').value;

        if (currentPrefix !== newPrefix) {
            db.prepare('UPDATE config SET value = ? WHERE key = ?').run(newPrefix, 'prefix');
            await interaction.reply(`Successfully updated prefix to \`${newPrefix}\``);
        } else {
            await interaction.reply({ content: 'That already is the current prefix!', ephemeral: true });
        }
    },
};
