const { SlashCommandBuilder } = require('@discordjs/builders');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('makeinv')
        .setDescription('Create an invite to a specified channel')
        .addChannelOption(option =>
            option.setName('channel')
                .setDescription('The channel to create an invite for')
                .setRequired(true)),
    async execute(interaction) {
        const channel = interaction.options.getChannel('channel');
        const invite = await channel.createInvite({
            maxAge: 0,
            reason: 'Bot \'makeinv\' command',
        });
        await interaction.reply(`> Your new invite bound to channel **#${channel.name}** has been created! https://discord.gg/${invite.code}`);
    },
};
