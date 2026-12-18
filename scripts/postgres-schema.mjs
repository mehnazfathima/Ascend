// Writes prisma/schema.postgres.prisma from prisma/schema.prisma.
// Your computer uses SQLite and the hosted site uses Postgres. Prisma can't
// switch provider from an env var, so schema.prisma stays the only one we edit.
import { readFileSync, writeFileSync } from "node:fs";

const sqlite = /provider = "sqlite"(\r?\n\s*)url( *)= env\("DATABASE_URL"\)/;
const source = readFileSync("prisma/schema.prisma", "utf8");
if (!sqlite.test(source)) throw new Error("SQLite datasource not found in prisma/schema.prisma");

writeFileSync(
  "prisma/schema.postgres.prisma",
  source.replace(
    sqlite,
    'provider = "postgresql"$1url$2= env("DATABASE_URL")$1directUrl = env("DATABASE_URL_UNPOOLED")'
  )
);
console.log("Wrote prisma/schema.postgres.prisma");
