const { SlashCommandBuilder } = require('@discordjs/builders');
const config = require('../../config');
const { version } = require('../../package.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('bot')
        .setDescription('General & technical bot information'),
    async execute(interaction) {
        await interaction.reply({
            embeds: [{
                color: 4296191,
                author: {
                    name: "AnthonyVTdev & Jules",
                    icon_url: "https://i.imgur.com/GhivChe.gif",
                    url: "https://github.com/AnthonyVTdev",
                },
                description: "Bot by [AnthonyVTdev](https://github.com/AnthonyVTdev) and enhanced by Jules. Join Our Discord Server For Support Or Help [https://discord.gg/ZAzGRFTv59](https://discord.gg/ZAzGRFTv59). Made with [Discord.js](https://discord.js.org)\n\n**Thanks You:**\n[AnIdiots.guide](https://anidiots.guide)\n[Discordjs.guide](https://anidiots.guide)\n[Discordjs Support Server](https://discord.gg/djs)\n[AnthonyVTdev](https://github.com/AnthonyVTdev)",
                fields: [
                    {
                        name: "Prefix",
                        value: `\`${config.prefix}\``,
                        inline: true,
                    },
                    {
                        name: "Version",
                        value: `\`${version}\``,
                        inline: true,
                    },
                    {
                        name: "Config File Version",
                        value: `\`${config.version}\``,
                        inline: true,
                    },
                    {
                        name: "Docs",
                        value: "https://github.com/AnthonyVTdev/Discord-ModMail-Bot/blob/master/README.md",
                    },
                ],
            }],
        });
    },
};
