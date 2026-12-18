// Build used by Vercel (see vercel.json). Production builds also create/update
// the Postgres tables and load the course content. Accounts and progress are kept.
import { execSync } from "node:child_process";

const run = (command) => execSync(command, { stdio: "inherit" });
const isProduction = process.env.VERCEL_ENV === "production";

if (isProduction) {
  const isPostgres = (name) => /^postgres(ql)?:\/\//.test(process.env[name] ?? "");
  const problems = ["DATABASE_URL", "DATABASE_URL_UNPOOLED"]
    .filter((name) => !isPostgres(name))
    .map((name) => `${name} must be a Postgres address. Connect a Neon database in Vercel > Storage.`);
  if (!process.env.AUTH_SECRET) problems.push("AUTH_SECRET is missing. Add it in Vercel > Settings > Environment Variables.");
  if (problems.length) {
    console.error(`\nCan't deploy yet:\n- ${problems.join("\n- ")}\n`);
    process.exit(1);
  }
}

run("node scripts/postgres-schema.mjs");
run("npx prisma generate --schema prisma/schema.postgres.prisma");
run("npx next build");

// After the build, so a broken build never touches the live database.
if (isProduction) {
  run("npx prisma migrate deploy --schema prisma/schema.postgres.prisma");
  run("npm run db:seed");
}
