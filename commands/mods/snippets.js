const { SlashCommandBuilder } = require('@discordjs/builders');
const db = require('../../database');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('snippets')
        .setDescription('View, create, and delete snippets')
        .addSubcommand(subcommand =>
            subcommand
                .setName('create')
                .setDescription('Create a new snippet')
                .addStringOption(option =>
                    option.setName('name')
                        .setDescription('The name of the snippet')
                        .setRequired(true))
                .addStringOption(option =>
                    option.setName('content')
                        .setDescription('The content of the snippet')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('delete')
                .setDescription('Delete a snippet')
                .addStringOption(option =>
                    option.setName('name')
                        .setDescription('The name of the snippet to delete')
                        .setRequired(true)))
        .addSubcommand(subcommand =>
            subcommand
                .setName('list')
                .setDescription('List all snippets')),
    async execute(interaction) {
        const subcommand = interaction.options.getSubcommand();

        if (subcommand === 'create') {
            const name = interaction.options.getString('name');
            const content = interaction.options.getString('content');
            db.prepare('INSERT INTO snippets (name, content) VALUES (?, ?)').run(name, content);
            await interaction.reply(`Snippet \`${name}\` created.`);
        } else if (subcommand === 'delete') {
            const name = interaction.options.getString('name');
            db.prepare('DELETE FROM snippets WHERE name = ?').run(name);
            await interaction.reply(`Snippet \`${name}\` deleted.`);
        } else if (subcommand === 'list') {
            const snippets = db.prepare('SELECT * FROM snippets').all();
            if (snippets.length === 0) {
                return interaction.reply('No snippets found.');
            }
            const snippetList = snippets.map(s => `**${s.name}**: ${s.content}`).join('\n');
            await interaction.reply({
                embeds: [{
                    title: 'Snippets',
                    description: snippetList,
                }],
            });
        }
    },
};
