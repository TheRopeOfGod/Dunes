import fs from "node:fs";
import { build } from "esbuild";
const js = (
  await build({
    entryPoints: ["src/game.js"],
    bundle: true,
    write: false,
    minify: true,
    legalComments: "inline",
    target: "es2020",
  })
).outputFiles[0].text;
const page = fs
  .readFileSync("src/page.html", "utf8")
  .replace("GAME_SCRIPT", () => js.replaceAll("</script", "<\\/script"));
fs.writeFileSync(
  "index.html",
  page +
    "\n<!--\n" +
    fs.readFileSync("node_modules/three/LICENSE", "utf8") +
    "-->",
);
