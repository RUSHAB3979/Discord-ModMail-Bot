const { SlashCommandBuilder } = require('@discordjs/builders');
const { createTicket } = require('../../functions/ticket');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('open')
        .setDescription('Open a ticket for a user')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('The user to open a ticket for')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('reason')
                .setDescription('The reason for opening the ticket')
                .setRequired(true)),
    async execute(interaction) {
        const user = interaction.options.getUser('user');
        const reason = interaction.options.getString('reason');
        await createTicket(user, reason, interaction);
    },
};
