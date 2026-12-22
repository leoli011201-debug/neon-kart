// Neon Nacht Grand Prix — entry point.
// Runs directly on Node.js 22+ (native TypeScript type-stripping), no build step:
//   node main.ts            -> serves the game at http://localhost:8080
//   PORT=3000 node main.ts  -> serve on a custom port
// Alternatively just open index.html in a desktop browser — the game is a
// single self-contained file with no external requests.
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here: string = dirname(fileURLToPath(import.meta.url));
const port: number = Number(process.env.PORT ?? 8080);

const server = createServer(async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
  const url: string = req.url ?? "/";
  if (url === "/" || url === "/index.html" || url.startsWith("/?")) {
    try {
      const html: string = await readFile(join(here, "index.html"), "utf8");
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(html);
    } catch {
      res.writeHead(500, { "content-type": "text/plain" });
      res.end("index.html not found next to main.ts");
    }
    return;
  }
  res.writeHead(404, { "content-type": "text/plain" });
  res.end("Not found. Open / to play Neon Nacht Grand Prix.");
});

server.listen(port, (): void => {
  console.log(`Neon Nacht Grand Prix running at http://localhost:${port}`);
  console.log("Controls: WASD / arrow keys drive, Shift drift, Space use item, R restart.");
  console.log("Tip: open http://localhost:" + port + "/?demo=1 for autopilot demo mode.");
});
