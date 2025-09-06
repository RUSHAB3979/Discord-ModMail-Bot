const { SlashCommandBuilder } = require('@discordjs/builders');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('discord')
        .setDescription('Check Discord server status'),
    async execute(interaction) {
        const req = await fetch("https://srhpyqt94yxb.statuspage.io/api/v2/status.json");
        const resp = await req.json();
        await interaction.reply(resp.status.description == "All Systems Operational" && resp.status.indicator == "none" ? resp.status.description : `There seems to be a problem with the Discord server(s).\n\`\`\`${resp.status.description}\`\`\``);
    },
};
