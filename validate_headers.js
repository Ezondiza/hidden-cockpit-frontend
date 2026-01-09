import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const VALID_EXT = [".ts", ".tsx", ".js", ".css", ".html", ".md", ".sql"];

let failures = 0;

function scan(dir) {
  for (const item of fs.readdirSync(dir)) {
    if (["node_modules", "dist", ".git"].includes(item)) continue;

    const full = path.join(dir, item);
    const stat = fs.statSync(full);

    if (stat.isDirectory()) scan(full);
    else {
      const ext = path.extname(item);
      if (!VALID_EXT.includes(ext)) return;

      const txt = fs.readFileSync(full, "utf8");
      if (!txt.includes("Version:")) {
        console.error("Missing Version header:", path.relative(ROOT, full));
        failures++;
      }
    }
  }
}

scan(ROOT);

if (failures) {
  process.exit(1);
} else {
  console.log("Header validation passed");
}
