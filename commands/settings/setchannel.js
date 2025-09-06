const { SlashCommandBuilder } = require('@discordjs/builders');
const db = require('../../database');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setchannel')
        .setDescription('Update channel key values')
        .addStringOption(option =>
            option.setName('type')
                .setDescription('The channel key to modify')
                .setRequired(true)
                .addChoices(
                    { name: 'Log Channel', value: 'log' },
                ))
        .addChannelOption(option =>
            option.setName('channel')
                .setDescription('The channel to set')
                .setRequired(true)),
    async execute(interaction) {
        const type = interaction.options.getString('type');
        const channel = interaction.options.getChannel('channel');

        db.prepare('UPDATE config SET value = ? WHERE key = ?').run(channel.id, `channel_${type}`);
        await interaction.reply(`Successfully updated ${type} channel to ${channel}`);
    },
};
