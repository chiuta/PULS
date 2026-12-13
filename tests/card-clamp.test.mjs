// PULS — cardul de urgență: câmpurile importate din fișier/copia locală sunt limitate (600 caractere). Rulare: node tests/card-clamp.test.mjs
import fs from "fs"; import os from "os"; import path from "path";
import {launch, check, summary} from "./_lib.mjs";
const {browser, page} = await launch({});
const errs = []; page.on("pageerror", e => errs.push(String(e)));
await page.waitForTimeout(800);
const f = path.join(os.tmpdir(), "puls-card-" + process.pid + ".json");
fs.writeFileSync(f, JSON.stringify({nume: "A".repeat(100000), alergii: "penicilină", note: 5}));
await page.setInputFiles("#cardImportFile", f); await page.waitForTimeout(400);
const v = await page.evaluate(() => ({n: document.getElementById("cardNume").value.length, a: document.getElementById("cardAlergii").value, note: document.getElementById("cardNote").value}));
check("nume trunchiat la 600", v.n === 600, v.n);
check("câmp normal păstrat", v.a === "penicilină", v.a);
check("câmp non-șir ignorat", v.note === "", v.note);
fs.unlinkSync(f);
check("fără erori JS", errs.length === 0, errs);
await browser.close(); summary();
