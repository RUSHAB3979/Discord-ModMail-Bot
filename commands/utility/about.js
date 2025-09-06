const { SlashCommandBuilder } = require('@discordjs/builders');
const config = require('../../config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('What is ModMail?'),
    async execute(interaction) {
        await interaction.reply({
            embeds: [{
                color: 4296191,
                description: config.messages.about,
            }],
        });
    },
};
