import db from './connection.js';
import { hashPassword } from '../util/passwordUtil.js';

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
`);


const email = 'test@example.com';

const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);

if (!existingUser) {
    const passwordHash = await hashPassword('hunter12');

    db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)').run(email, passwordHash);
}