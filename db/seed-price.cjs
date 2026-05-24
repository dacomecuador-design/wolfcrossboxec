const mysql = require('mysql2/promise');

async function main() {
    const url = process.env.DATABASE_URL;
    const match = url.match(/mysql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(\w+)/);
    const [, user, password, host, port, dbName] = match;

    const conn = await mysql.createConnection({ host, port: parseInt(port), user, password, database: dbName });

    // Only insert price history
    await conn.execute(
        `INSERT INTO price_history (planId, oldPrice, newPrice, changedBy, reason) VALUES
         (4, 70.00, 65.00, NULL, 'Promocion de apertura')`
    );
    console.log('✓ Price history inserted');

    await conn.end();
}

main().catch(err => { console.error('Error:', err); process.exit(1); });
