import { loadConfig } from "./lib/config.mjs";
import { createApp } from "./app.mjs";
import { log } from "./lib/log.mjs";

const config = loadConfig();
const app = createApp(config);
app.server.listen(config.port, config.host, () => log("info", "listening", { host: config.host, port: config.port, mode: config.mode }));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => app.close().then(() => process.exit(0)));
