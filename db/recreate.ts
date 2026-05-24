import { getDb } from "../api/queries/connection";

async function main() {
  // Get the database connection - we need to connect to mysql db first
  const db = getDb();
  
  // Execute raw SQL to drop and recreate
  await db.execute("DROP DATABASE IF EXISTS 19e50ec8" as any);
  await db.execute("CREATE DATABASE 19e50ec8" as any);
  
  console.log("Database recreated successfully");
}

main().catch(console.error);
