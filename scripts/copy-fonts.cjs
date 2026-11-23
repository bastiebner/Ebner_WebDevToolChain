const { copyFileSync, mkdirSync } = require("node:fs");
const { join } = require("node:path");

const root = join(__dirname, "..");
const packages = join(root, "node_modules");
const css = join(root, "dist", "css");
const fonts = join(css, "fonts");

mkdirSync(fonts, { recursive: true });
for (const name of ["bootstrap-icons.woff2", "bootstrap-icons.woff"]) {
  copyFileSync(join(packages, "bootstrap-icons", "font", "fonts", name), join(fonts, name));
}
copyFileSync(join(packages, "bootstrap-icons", "LICENSE"), join(fonts, "LICENSE.txt"));
copyFileSync(join(packages, "bootstrap", "LICENSE"), join(css, "bootstrap-LICENSE.txt"));
