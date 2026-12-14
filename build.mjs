// Inserta dist/game.js dentro de src/index.html y genera dist/juego.html (un solo archivo).
import { readFileSync, writeFileSync } from "node:fs";
const html = readFileSync("src/index.html", "utf8");
const js = readFileSync("dist/game.js", "utf8");
writeFileSync("dist/juego.html", html.replace("<!--SCRIPT-->", () => "<script>" + js + "</script>"));
console.log("OK -> dist/juego.html");
