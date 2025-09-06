const Database = require('better-sqlite3');
const db = new Database('./modmail.db');

function setup() {
    db.exec(`
        CREATE TABLE IF NOT EXISTS tickets (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            channel_id TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'open',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            closed_at DATETIME
        );
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ticket_id INTEGER NOT NULL,
            user_id TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (ticket_id) REFERENCES tickets(id)
        );
        CREATE TABLE IF NOT EXISTS config (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS blocked_users (
            user_id TEXT PRIMARY KEY
        );
        CREATE TABLE IF NOT EXISTS snippets (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            content TEXT NOT NULL
        );
    `);
}

function loadConfig() {
    const config = {};
    const rows = db.prepare('SELECT * FROM config').all();
    for (const row of rows) {
        config[row.key] = row.value;
    }
    return config;
}

function setupConfig() {
    const defaultConfig = require('./config.js');
    const existingConfig = db.prepare('SELECT * FROM config').all();
    if (existingConfig.length === 0) {
        const stmt = db.prepare('INSERT INTO config (key, value) VALUES (?, ?)');
        for (const [key, value] of Object.entries(defaultConfig)) {
            if (typeof value === 'object') {
                for (const [subKey, subValue] of Object.entries(value)) {
                    stmt.run(`${key}_${subKey}`, subValue.toString());
                }
            } else {
                stmt.run(key, value.toString());
            }
        }
    }
}


setup();
setupConfig();

module.exports = { db, loadConfig };
