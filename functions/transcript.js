const fs = require('fs');
const path = apath');
const db = require('../database');

async function createTranscript(ticketId, client) {
    const messages = db.prepare('SELECT * FROM messages WHERE ticket_id = ? ORDER BY created_at ASC').all(ticketId);
    if (messages.length === 0) {
        return null;
    }

    let html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Ticket Transcript</title>
            <style>
                body { font-family: sans-serif; }
                .message { margin-bottom: 10px; }
                .author { font-weight: bold; }
                .timestamp { color: #888; font-size: 0.8em; }
            </style>
        </head>
        <body>
            <h1>Ticket Transcript</h1>
    `;

    for (const message of messages) {
        const user = await client.users.fetch(message.user_id);
        html += `
            <div class="message">
                <span class="author">${user.tag}</span>
                <span class="timestamp">${new Date(message.created_at).toLocaleString()}</span>
                <div class="content">${message.message}</div>
            </div>
        `;
    }

    html += `
        </body>
        </html>
    `;

    const logsDir = path.join(__dirname, '../logs');
    if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir);
    }

    const filePath = path.join(logsDir, `transcript-${ticketId}.html`);
    fs.writeFileSync(filePath, html);

    return filePath;
}

module.exports = { createTranscript };
