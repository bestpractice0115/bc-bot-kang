const requiredVersion = 20;
const currentVersion = process.versions.node;
const majorVersion = Number(currentVersion.split(".")[0]);

if (majorVersion < requiredVersion) {
  console.error("\n========================================");
  console.error(" ERROR: Unsupported Node.js version!");
  console.error("========================================");
  console.error(` Current version : v${currentVersion}`);
  console.error(` Required version: v${requiredVersion} or higher`);
  console.error("");
  console.error(" Please upgrade Node.js to version 20+.");
  console.error(" Download: https://nodejs.org/");
  console.error("========================================\n");

  process.exit(1);
}

console.log(`Node.js v${currentVersion} - Version check passed.`);