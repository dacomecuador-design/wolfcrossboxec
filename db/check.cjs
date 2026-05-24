const mysql = require('mysql2/promise');

async function main() {
    const url = process.env.DATABASE_URL;
    const match = url.match(/mysql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(\w+)/);
    const [, user, password, host, port, dbName] = match;

    const conn = await mysql.createConnection({ host, port: parseInt(port), user, password, database: dbName });

    const [rows] = await conn.execute('SHOW TABLES');
    console.log('Tables in DB:', rows.length);
    rows.forEach(r => console.log(' -', Object.values(r)[0]));

    // Check if media_categories has data
    try {
        const [cats] = await conn.execute('SELECT COUNT(*) as count FROM media_categories');
        console.log('media_categories rows:', cats[0].count);
    } catch(e) {
        console.log('media_categories table not found');
    }

    await conn.end();
}

main().catch(err => { console.error('Error:', err.message); process.exit(1); });
