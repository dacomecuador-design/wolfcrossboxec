const { getDb } = require('./api/queries/connection.cjs');

async function main() {
    console.log('Getting DB connection...');
    const db = getDb();
    console.log('DB connection established');

    console.log('Querying users...');
    const result = await db.select().from('users').limit(1);
    console.log('Result:', result);
}

main().catch(err => { console.error('Error:', err); process.exit(1); });
