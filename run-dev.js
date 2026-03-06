import { spawn } from "node:child_process";
import path from "node:path";

const processes = [];

function run(name, scriptArgs) {
  const child = spawn(process.execPath, scriptArgs, { stdio: "inherit" });
  processes.push(child);

  child.on("error", (error) => {
    console.error(`${name} failed to start: ${error.message}`);
    stopAll();
    process.exit(1);
  });

  child.on("exit", (code) => {
    if (code && code !== 0) {
      console.error(`${name} exited with code ${code}`);
      stopAll();
      process.exit(code);
    }
  });
}

function stopAll() {
  for (const p of processes) {
    if (!p.killed) {
      p.kill();
    }
  }
}

process.on("SIGINT", () => {
  stopAll();
  process.exit(0);
});

process.on("SIGTERM", () => {
  stopAll();
  process.exit(0);
});

run("backend", [path.resolve("server/index.js")]);
run("frontend", [path.resolve("node_modules/vite/bin/vite.js")]);
