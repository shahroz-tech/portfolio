import crypto from "crypto";

const PASSWORD = process.env.ADMIN_PASSWORD;
const SECRET = process.env.ADMIN_SECRET;
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function getRequiredSecrets() {
  if (!PASSWORD || !SECRET) {
    throw new Error("ADMIN_PASSWORD and ADMIN_SECRET must be set");
  }
  return { password: PASSWORD, secret: SECRET };
}

function sign(password, secret, ts) {
  return crypto.createHmac("sha256", secret).update(`${password}|${ts}`).digest("hex");
}

export function makeToken() {
  const { password, secret } = getRequiredSecrets();
  const ts = Date.now().toString();
  const sig = sign(password, secret, ts);
  return `${sig}.${ts}`;
}

export function verifyToken(token) {
  try {
    const { password, secret } = getRequiredSecrets();

    if (!token) return false;
    const [sig, ts] = token.split(".");
    if (!sig || !ts) return false;

    const age = Date.now() - Number(ts);
    if (!Number.isFinite(age) || age < 0 || age > SESSION_MAX_AGE_MS) return false;

    const expected = sign(password, secret, ts);
    if (sig.length !== expected.length) return false;

    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export function isAdminPassword(password) {
  return Boolean(PASSWORD && password && password === PASSWORD);
}
