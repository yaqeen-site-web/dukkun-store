const REDACT = new Set(["password", "otp", "token", "sid", "csrf", "authorization", "cookie", "secret", "signature"]);
function clean(v, k) {
  if (REDACT.has(String(k).toLowerCase())) return "[redacted]";
  if (k === "phone" && typeof v === "string") return v.slice(0, 3) + "*****" + v.slice(-2);
  return v;
}
export function log(level, msg, fields = {}) {
  if (process.env.LOG_LEVEL === "silent") return;
  const out = { ts: new Date().toISOString(), level, msg };
  for (const [k, v] of Object.entries(fields)) out[k] = clean(v, k);
  (level === "error" || level === "alert" ? process.stderr : process.stdout).write(JSON.stringify(out) + "\n");
}
