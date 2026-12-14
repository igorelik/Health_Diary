import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

const schemaUrl = new URL("../prisma/schema.prisma", import.meta.url);
const migrationUrl = new URL(
  "../prisma/migrations/20261209000000_initial_schema/migration.sql",
  import.meta.url,
);
const permissionsMigrationUrl = new URL(
  "../prisma/migrations/20261209000100_app_read_permissions/migration.sql",
  import.meta.url,
);

describe("database schema", () => {
  it("defines the diary models and their relationships", async () => {
    const schema = await readFile(schemaUrl, "utf8");

    for (const model of [
      "UserEntry",
      "SleepEntry",
      "ActivityTypeEntry",
      "ExerciseEntry",
    ]) {
      expect(schema).toContain(`model ${model} {`);
    }

    expect(schema).toContain('@@map("Users")');
    expect(schema).toContain('@@map("Sleeps")');
    expect(schema).toContain('@@map("ActivityTypes")');
    expect(schema).toContain('@@map("Exercises")');
    expect(schema).toMatch(/id\s+String\s+@id @default\(uuid\(\)\) @db\.Uuid/);
    expect(schema).toMatch(/name\s+String\s+@db\.VarChar\(100\)/);
    expect(schema).toMatch(/createdAt\s+DateTime\s+@default\(now\(\)\)/);
    expect(schema).toMatch(/updatedAt\s+DateTime\s+@updatedAt/);
    expect(schema).toMatch(/userId\s+String\s+@db\.Uuid/);
    expect(schema).toMatch(/activityTypeId\s+Int/);
    expect(schema).toMatch(/duration\s+Int/);
    expect(schema).toMatch(/energyBurntCalories\s+Int/);
    expect(schema).toMatch(
      /@relation\(fields: \[userId\], references: \[id\], onDelete: Cascade\)/,
    );
    expect(schema).toMatch(
      /@relation\(fields: \[activityTypeId\], references: \[id\], onDelete: Restrict\)/,
    );
  });

  it("creates constrained tables and seeds the activity types", async () => {
    const migration = await readFile(migrationUrl, "utf8");

    for (const table of ["Users", "Sleeps", "ActivityTypes", "Exercises"]) {
      expect(migration).toContain(`CREATE TABLE "${table}"`);
    }

    expect(migration).toContain('"intensity" INTEGER NOT NULL');
    expect(migration).toContain('"name" VARCHAR(100) NOT NULL');
    expect(migration).toContain(
      '"createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP',
    );
    expect(migration).toContain('CHECK ("intensity" BETWEEN 0 AND 10)');
    expect(migration).not.toContain('CREATE SCHEMA IF NOT EXISTS "public"');
    expect(migration).toContain(
      'INSERT INTO "ActivityTypes" ("id", "label") VALUES',
    );
    expect(migration).toContain("Outdoor walk");
    expect(migration).toContain("Outdoor run");
    expect(migration).toContain("Indoor bike");
    expect(migration).toContain('FOREIGN KEY ("userId") REFERENCES "Users"');
    expect(migration).toContain(
      'FOREIGN KEY ("activityTypeId") REFERENCES "ActivityTypes"',
    );
  });

  it("grants the app role read access to diary tables and future tables", async () => {
    const migration = await readFile(permissionsMigrationUrl, "utf8");

    expect(migration).not.toContain(
      "GRANT USAGE ON SCHEMA public TO health_diary_app",
    );
    expect(migration).toMatch(
      /GRANT SELECT ON TABLE\s+public\."Users",\s+public\."Sleeps",\s+public\."ActivityTypes",\s+public\."Exercises"\s+TO health_diary_app;/,
    );
    expect(migration).toContain("ALTER DEFAULT PRIVILEGES IN SCHEMA public");
    expect(migration).not.toContain("FOR ROLE health_diary_admin");
    expect(migration).toContain("GRANT SELECT ON TABLES TO health_diary_app");
  });
});
