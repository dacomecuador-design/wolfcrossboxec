const mysql = require('mysql2/promise');

async function main() {
    const url = process.env.DATABASE_URL;
    const match = url.match(/mysql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(\w+)/);
    const [, user, password, host, port, dbName] = match;

    const conn = await mysql.createConnection({ host, port: parseInt(port), user, password, database: dbName });
    console.log('Connected. Inserting seed data...');

    // Categories
    await conn.execute(
        `INSERT INTO media_categories (name, slug, description, sortOrder) VALUES
         ('Entrenamientos', 'entrenamientos', 'Fotos y videos de entrenamientos', 1),
         ('Eventos', 'eventos', 'Eventos y competencias', 2),
         ('Instalaciones', 'instalaciones', 'Nuestras instalaciones', 3),
         ('Comunidad', 'comunidad', 'Momentos de la comunidad', 4)`
    );
    console.log('✓ Categories inserted');

    // Schedules - weekdays
    const days = ['monday','tuesday','wednesday','thursday','friday'];
    const times = [
        { start: '07:00', end: '08:00', type: 'CrossFit', sort: 1 },
        { start: '16:00', end: '17:00', type: 'CrossFit', sort: 2 },
        { start: '17:00', end: '18:00', type: 'Weightlifting', sort: 3 },
        { start: '18:00', end: '19:00', type: 'CrossFit', sort: 4 },
        { start: '19:00', end: '20:00', type: 'Gymnastics', sort: 5 },
        { start: '20:00', end: '21:00', type: 'CrossFit', sort: 6 },
    ];
    for (const day of days) {
        for (const t of times) {
            await conn.execute(
                `INSERT INTO schedules (dayOfWeek, startTime, endTime, classType, trainer, capacity, sortOrder)
                 VALUES (?, ?, ?, ?, 'Coach', 20, ?)`,
                [day, t.start, t.end, t.type, t.sort]
            );
        }
    }
    // Saturday
    await conn.execute(
        `INSERT INTO schedules (dayOfWeek, startTime, endTime, classType, trainer, capacity, notes, sortOrder)
         VALUES ('saturday', '09:00', '10:00', 'CrossFit', 'Coach', 20, 'Confirmar disponibilidad', 1)`
    );
    console.log('✓ Schedules inserted (31 rows)');

    // Membership plans
    await conn.execute(
        `INSERT INTO membership_plans
         (name, slug, description, duration, sessionsPerWeek, includesPersonalTraining, includesNutrition, currentPrice, isPopular, sortOrder)
         VALUES
         ('Clase Drop-In', 'drop-in', 'Una clase individual', 'daily', NULL, false, false, 10.00, false, 1),
         ('Plan Semanal', 'semanal', 'Acceso por una semana', 'weekly', NULL, false, false, 25.00, false, 2),
         ('Plan Basico Mensual', 'basico-mensual', '3 clases por semana', 'monthly', 3, false, false, 45.00, false, 3),
         ('Plan Elite Mensual', 'elite-mensual', 'Clases ilimitadas', 'monthly', NULL, false, false, 65.00, true, 4),
         ('Plan Premium Mensual', 'premium-mensual', 'Ilimitado + PT + Nutricion', 'monthly', NULL, true, true, 120.00, false, 5),
         ('Plan Trimestral', 'trimestral', '3 meses ilimitado', 'quarterly', NULL, false, false, 165.00, false, 6),
         ('Plan Semestral', 'semestral', '6 meses ilimitado', 'biannual', NULL, false, false, 300.00, false, 7),
         ('Plan Anual', 'anual', '1 ano ilimitado - Mejor valor', 'annual', NULL, false, false, 540.00, false, 8)`
    );
    console.log('✓ Membership plans inserted (8 rows)');

    // Site content
    await conn.execute(
        `INSERT INTO site_content (\`key\`, section, value, label) VALUES
         ('hero_title', 'hero', 'WolfcrossBox - El Lobo de Duran', 'Titulo principal'),
         ('hero_subtitle', 'hero', 'Transforma tu cuerpo, fortalece tu mente. Unete a la manada.', 'Subtitulo'),
         ('about_title', 'about', 'Sobre Nosotros', 'Titulo seccion'),
         ('about_text', 'about', 'WolfcrossBox nacio en Duran con la mision de transformar vidas a traves del fitness funcional.', 'Texto about'),
         ('contact_phone', 'contact', '+593 96 858 6950', 'Telefono'),
         ('contact_address', 'contact', 'Cdla. El Recreo, Duran, Ecuador', 'Direccion'),
         ('footer_copyright', 'footer', '2025 WolfcrossBox. Todos los derechos reservados.', 'Copyright')`
    );
    console.log('✓ Site content inserted (7 rows)');

    // Price history for popular plan
    await conn.execute(
        `INSERT INTO price_history (planId, oldPrice, newPrice, changedBy, reason) VALUES
         (4, 70.00, 65.00, NULL, 'Promocion de apertura')`
    );
    console.log('✓ Price history inserted');

    console.log('\nSeed complete!');
    await conn.end();
}

main().catch(err => { console.error('Error:', err); process.exit(1); });
