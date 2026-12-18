if (!process.env.GAME_CONTENT_KEY) process.loadEnvFile(".env.game.local");
// A local invitation is printed once to the owner's terminal. Nothing is written to disk.
const { randomBytes, createHash } = require("node:crypto");
const { spawn } = require("node:child_process");
const key = () => randomBytes(32).toString("base64url");
const token = key();
const env = {
  ...process.env,
  GAME_OWNER_PREVIEW: "1",
  GAME_SESSION_SECRET: key(),
  GAME_INVITE_SHA256: createHash("sha256").update(token).digest("hex"),
  GAME_INVITE_EXPIRES: new Date(Date.now() + 8 * 3600000).toISOString(),
};
const child = spawn(
  process.execPath,
  [
    require.resolve("next/dist/bin/next"),
    process.argv.includes("--production") ? "start" : "dev",
    "--hostname",
    "127.0.0.1",
    "--port",
    "3188",
  ],
  { env, stdio: "inherit" },
);
child.on("exit", (code) => (process.exitCode = code ?? 1));
console.log("http://localhost:3188/proposals/game-training/access#" + token);
