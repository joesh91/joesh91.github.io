const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const requiredFiles = [
  "index.html",
  "assets/css/variables.css",
  "assets/css/style.css",
  "assets/css/responsive.css",
  "assets/js/data.js",
  "assets/js/main.js"
];
let failures = 0;

for (const file of requiredFiles) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) {
    console.error(`FAIL missing: ${file}`);
    failures++;
  } else {
    console.log(`PASS exists: ${file}`);
  }
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const sections = ["home", "about", "skills", "projects", "experience", "education", "contact"];
for (const id of sections) {
  if (!html.includes(`id="${id}"`)) {
    console.error(`FAIL missing section: ${id}`);
    failures++;
  } else {
    console.log(`PASS section: ${id}`);
  }
}

const localReferences = [
  "assets/css/variables.css",
  "assets/css/style.css",
  "assets/css/responsive.css",
  "assets/js/data.js",
  "assets/js/main.js"
];
for (const reference of localReferences) {
  if (!html.includes(reference)) {
    console.error(`FAIL HTML reference: ${reference}`);
    failures++;
  } else {
    console.log(`PASS HTML reference: ${reference}`);
  }
}

if (failures) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nAll project structure checks passed.");
