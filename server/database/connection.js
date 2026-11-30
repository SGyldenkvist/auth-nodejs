import { DatabaseSync } from 'node:sqlite';
import path from 'path';

const db = new DatabaseSync(path.resolve(import.meta.dirname, 'auth.db'));


export default db;

