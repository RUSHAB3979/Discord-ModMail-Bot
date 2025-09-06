const { SlashCommandBuilder } = require('@discordjs/builders');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('dmall')
        .setDescription('Direct message all users in the server.')
        .addStringOption(option =>
            option.setName('message')
                .setDescription('The message to send')
                .setRequired(true)),
    async execute(interaction) {
        const message = interaction.options.getString('message');
        const members = await interaction.guild.members.fetch();
        members.forEach(member => {
            if (!member.user.bot) {
                member.send(message).catch(console.error);
            }
        });
        await interaction.reply({ content: 'DMing all users...', ephemeral: true });
    },
};
