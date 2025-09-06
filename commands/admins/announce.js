const { SlashCommandBuilder } = require('@discordjs/builders');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('announce')
        .setDescription('Make a formatted announcement')
        .addSubcommand(subcommand =>
            subcommand
                .setName('msg')
                .setDescription('Send a simple message to a channel')
                .addChannelOption(option =>
                    option.setName('channel')
                        .setDescription('The channel to send the message to')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('message')
                        .setDescription('The message to send')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('embed')
                .setDescription('Send a message with a JSON embed to a channel')
                .addChannelOption(option =>
                    option.setName('channel')
                        .setDescription('The channel to send the embed to')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('json')
                        .setDescription('The embed JSON')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('append')
                .setDescription('Append text to an existing message\'s embed')
                .addStringOption(option =>
                    option.setName('messageid')
                        .setDescription('The ID of the message to append to')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('text')
                        .setDescription('The text to append')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('edit')
                .setDescription('Edit an existing message\'s embed')
                .addStringOption(option =>
                    option.setName('messageid')
                        .setDescription('The ID of the message to edit')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('message')
                        .setDescription('The new message')
                        .setRequired(true))),
    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();

        if (subcommand === 'msg') {
            const channel = interaction.options.getChannel('channel');
            const message = interaction.options.getString('message');
            await channel.send(message);
            await interaction.reply({ content: 'Message sent!', ephemeral: true });
        } else if (subcommand === 'embed') {
            const channel = interaction.options.getChannel('channel');
            const json = interaction.options.getString('json');
            try {
                const embed = JSON.parse(json);
                await channel.send({ embeds: [embed] });
                await interaction.reply({ content: 'Embed sent!', ephemeral: true });
            } catch (error) {
                await interaction.reply({ content: 'Invalid JSON!', ephemeral: true });
            }
        } else if (subcommand === 'append') {
            const messageId = interaction.options.getString('messageid');
            const text = interaction.options.getString('text');
            try {
                const message = await interaction.channel.messages.fetch(messageId);
                const embed = message.embeds[0];
                const newEmbed = { ...embed, description: `${embed.description} ${text}` };
                await message.edit({ embeds: [newEmbed] });
                await interaction.reply({ content: 'Message appended!', ephemeral: true });
            } catch (error) {
                await interaction.reply({ content: 'Message not found!', ephemeral: true });
            }
        } else if (subcommand === 'edit') {
            const messageId = interaction.options.getString('messageid');
            const messageContent = interaction.options.getString('message');
            try {
                const message = await interaction.channel.messages.fetch(messageId);
                const embed = message.embeds[0];
                const newEmbed = { ...embed, description: messageContent };
                await message.edit({ embeds: [newEmbed] });
                await interaction.reply({ content: 'Message edited!', ephemeral: true });
            } catch (error) {
                await interaction.reply({ content: 'Message not found!', ephemeral: true });
            }
        }
    },
};
