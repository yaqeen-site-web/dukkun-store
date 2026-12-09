/* Creates (or resets) an admin with mandatory TOTP 2FA.
   ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run create-admin
   The 2FA secret is printed once; add it to an authenticator app. */
import { loadConfig } from "../lib/config.mjs";
import { openDb } from "../lib/db.mjs";
import { hashPassword, passwordProblem, newTotpSecret } from "../lib/security.mjs";

const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const pw = process.env.ADMIN_PASSWORD || "";
if (!/^[^@\s]+@[^@\s]+$/.test(email)) { console.error("ADMIN_EMAIL required"); process.exit(1); }
const problem = passwordProblem(pw);
if (problem) { console.error(problem + " (12+ chars, letters and digits)"); process.exit(1); }
const db = openDb(loadConfig().dbPath);
const secret = newTotpSecret();
db.prepare(`INSERT INTO users(email,pw_hash,role,totp_secret,totp_enabled) VALUES(?,?,'admin',?,1)
  ON CONFLICT(email) DO UPDATE SET pw_hash=excluded.pw_hash,totp_secret=excluded.totp_secret,totp_enabled=1,failed_logins=0,locked_until=0,last_totp_step=0`)
  .run(email, await hashPassword(pw), secret);
console.log(`admin ${email} ready`);
console.log(`2FA secret (shown once): ${secret}`);
console.log(`otpauth://totp/Dukkan:${encodeURIComponent(email)}?secret=${secret}&issuer=Dukkan`);
