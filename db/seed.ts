import { getDb } from "../api/queries/connection";
import * as schema from "./schema";

async function seed() {
  const db = getDb();
  console.log("Seeding database...");

  // Categories
  const cats = [
    { name: "Entrenamientos", slug: "entrenamientos", sortOrder: 1 },
    { name: "Eventos", slug: "eventos", sortOrder: 2 },
    { name: "Instalaciones", slug: "instalaciones", sortOrder: 3 },
    { name: "Comunidad", slug: "comunidad", sortOrder: 4 },
  ];
  for (const c of cats) await db.insert(schema.mediaCategories).values(c).onDuplicateKeyUpdate({ set: c });

  // Schedules
  const days = ["monday","tuesday","wednesday","thursday","friday"] as const;
  const times = [
    { start: "07:00", end: "08:00", type: "CrossFit", sort: 1 },
    { start: "16:00", end: "17:00", type: "CrossFit", sort: 2 },
    { start: "17:00", end: "18:00", type: "Weightlifting", sort: 3 },
    { start: "18:00", end: "19:00", type: "CrossFit", sort: 4 },
    { start: "19:00", end: "20:00", type: "Gymnastics", sort: 5 },
    { start: "20:00", end: "21:00", type: "CrossFit", sort: 6 },
  ];
  for (const day of days) {
    for (const t of times) {
      await db.insert(schema.schedules).values({
        dayOfWeek: day, startTime: t.start, endTime: t.end,
        classType: t.type, trainer: "Coach", capacity: 20, sortOrder: t.sort,
      }).onDuplicateKeyUpdate({ set: { startTime: t.start, endTime: t.end, classType: t.type } });
    }
  }
  await db.insert(schema.schedules).values({
    dayOfWeek: "saturday", startTime: "09:00", endTime: "10:00",
    classType: "CrossFit", trainer: "Coach", capacity: 20, notes: "Confirmar disponibilidad", sortOrder: 1,
  }).onDuplicateKeyUpdate({ set: { startTime: "09:00", endTime: "10:00" } });

  // Membership plans
  const plans = [
    { name: "Clase Drop-In", slug: "drop-in", description: "Una clase individual", duration: "daily" as const, currentPrice: "10.00", sortOrder: 1 },
    { name: "Plan Semanal", slug: "semanal", description: "Acceso por una semana", duration: "weekly" as const, currentPrice: "25.00", sortOrder: 2 },
    { name: "Plan Basico Mensual", slug: "basico-mensual", description: "3 clases por semana", duration: "monthly" as const, sessionsPerWeek: 3, currentPrice: "45.00", sortOrder: 3 },
    { name: "Plan Elite Mensual", slug: "elite-mensual", description: "Clases ilimitadas", duration: "monthly" as const, currentPrice: "65.00", isPopular: true, sortOrder: 4 },
    { name: "Plan Premium Mensual", slug: "premium-mensual", description: "Ilimitado + PT + Nutricion", duration: "monthly" as const, currentPrice: "120.00", includesPersonalTraining: true, includesNutrition: true, sortOrder: 5 },
    { name: "Plan Trimestral", slug: "trimestral", description: "3 meses ilimitado", duration: "quarterly" as const, currentPrice: "165.00", sortOrder: 6 },
    { name: "Plan Semestral", slug: "semestral", description: "6 meses ilimitado", duration: "biannual" as const, currentPrice: "300.00", sortOrder: 7 },
    { name: "Plan Anual", slug: "anual", description: "1 ano ilimitado - Mejor valor", duration: "annual" as const, currentPrice: "540.00", sortOrder: 8 },
  ];
  for (const p of plans) await db.insert(schema.membershipPlans).values(p).onDuplicateKeyUpdate({ set: p });

  // Site content
  const contents = [
    { key: "hero_title", section: "hero", value: "WolfcrossBox - El Lobo de Duran", label: "Titulo principal" },
    { key: "hero_subtitle", section: "hero", value: "Transforma tu cuerpo, fortalece tu mente. Unete a la manada.", label: "Subtitulo" },
    { key: "about_title", section: "about", value: "Sobre Nosotros", label: "Titulo seccion" },
    { key: "about_text", section: "about", value: "WolfcrossBox nacio en Duran con la mision de transformar vidas a traves del fitness funcional.", label: "Texto about" },
    { key: "contact_phone", section: "contact", value: "+593 96 858 6950", label: "Telefono" },
    { key: "contact_address", section: "contact", value: "Cdla. El Recreo, Duran, Ecuador", label: "Direccion" },
    { key: "footer_copyright", section: "footer", value: "2025 WolfcrossBox. Todos los derechos reservados.", label: "Copyright" },
  ];
  for (const c of contents) await db.insert(schema.siteContent).values(c).onDuplicateKeyUpdate({ set: c });

  console.log("Seed complete!");
}

seed().catch(console.error);
