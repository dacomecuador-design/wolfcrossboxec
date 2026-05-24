const mysql = require('mysql2/promise');

async function main() {
    // Parse DATABASE_URL
    const url = process.env.DATABASE_URL;
    if (!url) {
        console.error('DATABASE_URL not set');
        process.exit(1);
    }

    // Extract components: mysql://user:pass@host:port/db
    const match = url.match(/mysql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(\w+)/);
    if (!match) {
        console.error('Invalid DATABASE_URL format');
        process.exit(1);
    }

    const [, user, password, host, port, dbName] = match;
    console.log(`Connecting to ${host}:${port} as ${user}...`);

    // Connect to mysql default database
    const conn = await mysql.createConnection({
        host,
        port: parseInt(port),
        user,
        password,
        database: 'mysql'
    });

    console.log(`Dropping database ${dbName}...`);
    await conn.execute(`DROP DATABASE IF EXISTS \`${dbName}\``);

    console.log(`Creating database ${dbName}...`);
    await conn.execute(`CREATE DATABASE \`${dbName}\``);

    console.log('Database recreated successfully!');
    await conn.end();
}

main().catch(err => {
    console.error('Error:', err.message);
    process.exit(1);
});
