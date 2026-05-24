const mysql = require('mysql2/promise');

async function main() {
    const url = process.env.DATABASE_URL;
    const match = url.match(/mysql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(\w+)/);
    const [, user, password, host, port, dbName] = match;

    const conn = await mysql.createConnection({ host, port: parseInt(port), user, password, database: dbName });

    const tables = [
        'media_categories',
        'media_items',
        'schedules',
        'membership_plans',
        'site_content',
        'price_history',
        'activity_logs',
        'banners',
        'page_visits',
        'users',
        'special_schedules'
    ];

    for (const t of tables) {
        try {
            const [rows] = await conn.execute(`SELECT COUNT(*) as count FROM \`${t}\``);
            console.log(`${t}: ${rows[0].count} rows`);
        } catch (e) {
            console.log(`${t}: ERROR - ${e.message}`);
        }
    }

    // Show some sample data
    console.log('\n--- Sample: media_categories ---');
    const [cats] = await conn.execute('SELECT * FROM media_categories LIMIT 5');
    cats.forEach(r => console.log(r));

    console.log('\n--- Sample: membership_plans ---');
    const [plans] = await conn.execute('SELECT name, slug, duration, currentPrice FROM membership_plans LIMIT 5');
    plans.forEach(r => console.log(r));

    console.log('\n--- Sample: schedules ---');
    const [scheds] = await conn.execute('SELECT dayOfWeek, startTime, classType FROM schedules LIMIT 5');
    scheds.forEach(r => console.log(r));

    console.log('\n--- Sample: site_content ---');
    const [content] = await conn.execute('SELECT `key`, section, value FROM site_content LIMIT 5');
    content.forEach(r => console.log(r));

    await conn.end();
}

main().catch(err => { console.error('Error:', err.message); process.exit(1); });
