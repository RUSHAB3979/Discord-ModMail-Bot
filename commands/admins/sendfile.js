const { SlashCommandBuilder } = require('@discordjs/builders');
const { AttachmentBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('sendfile')
        .setDescription('Send a file as the bot')
        .addStringOption(option =>
            option.setName('url')
                .setDescription('The URL of the file to send')
                .setRequired(true)),
    async execute(interaction) {
        const url = interaction.options.getString('url');
        try {
            const attachment = new AttachmentBuilder(url);
            await interaction.channel.send({ files: [attachment] });
            await interaction.reply({ content: 'File sent!', ephemeral: true });
        } catch (error) {
            await interaction.reply({ content: 'Invalid URL or file type!', ephemeral: true });
        }
    },
};
