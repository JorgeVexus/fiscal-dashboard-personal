import { spawnSync } from "node:child_process";

const isVercel = process.env.VERCEL === "1";
const schema = isVercel ? "prisma/schema.prisma" : "prisma/schema.sqlite.prisma";

if (isVercel) {
  const pushResult = spawnSync("npx", ["prisma", "db", "push", "--schema", schema, "--skip-generate"], {
    stdio: "inherit",
    shell: process.platform === "win32"
  });

  if (pushResult.status !== 0) {
    process.exit(pushResult.status ?? 1);
  }
}

const generateResult = spawnSync("npx", ["prisma", "generate", "--schema", schema], {
  stdio: "inherit",
  shell: process.platform === "win32"
});

process.exit(generateResult.status ?? 1);
