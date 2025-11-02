import { CharacterAI } from "node_characterai";

// Forcer Puppeteer à utiliser son Chromium intégré
process.env.PUPPETEER_PRODUCT = "chrome";
process.env.PUPPETEER_SKIP_CHROMIUM_DOWNLOAD = "false";

console.log("Salut");
