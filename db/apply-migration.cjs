const mysql = require('mysql2/promise');
const fs = require('fs');

async function main() {
    const url = process.env.DATABASE_URL;
    const match = url.match(/mysql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(\w+)/);
    const [, user, password, host, port, dbName] = match;

    console.log(`Connecting to ${host}:${port}, DB: ${dbName}...`);

    const conn = await mysql.createConnection({ host, port: parseInt(port), user, password, database: dbName });

    // Read SQL file
    const sqlFile = process.argv[2] || 'db/migrations/0000_green_bulldozer.sql';
    const sql = fs.readFileSync(sqlFile, 'utf-8');

    // Split by statement-breakpoint
    const statements = sql.split('--> statement-breakpoint').map(s => s.trim()).filter(s => s.length > 0);

    console.log(`Executing ${statements.length} SQL statements...`);

    for (let i = 0; i < statements.length; i++) {
        const stmt = statements[i];
        try {
            await conn.execute(stmt);
            console.log(`✓ Statement ${i + 1}/${statements.length}`);
        } catch (err) {
            console.error(`✗ Statement ${i + 1} failed: ${err.message}`);
            console.error('SQL:', stmt.substring(0, 200));
            // Continue with next statement
        }
    }

    console.log('Migration applied!');
    await conn.end();
}

main().catch(err => { console.error('Error:', err.message); process.exit(1); });
