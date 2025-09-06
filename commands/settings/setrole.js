const { SlashCommandBuilder } = require('@discordjs/builders');
const db = require('../../database');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setrole')
        .setDescription('Update role key values')
        .addStringOption(option =>
            option.setName('type')
                .setDescription('The role key to modify')
                .setRequired(true)
                .addChoices(
                    { name: 'Admin Role', value: 'admin' },
                    { name: 'Mod Role', value: 'mod' },
                ))
        .addRoleOption(option =>
            option.setName('role')
                .setDescription('The role to set')
                .setRequired(true)),
    async execute(interaction) {
        const type = interaction.options.getString('type');
        const role = interaction.options.getRole('role');

        db.prepare('UPDATE config SET value = ? WHERE key = ?').run(role.id, `role_${type}`);
        await interaction.reply(`Successfully updated ${type} role to ${role}`);
    },
};
