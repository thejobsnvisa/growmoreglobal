
const { execFileSync } = require("child_process");

const PORT = 45678;

console.log(`Checking whether port ${PORT} is occupied...`);

try {
  execFileSync("fuser", ["-k", `${PORT}/tcp`], {
    stdio: "ignore",
  });

  console.log(`Released port ${PORT}.`);
} catch (error) {
  if (error.code === "ENOENT") {
    console.error("fuser command is unavailable on this system.");
    process.exit(1);
  }

  console.log(`Port ${PORT} is already free.`);
}
