import { scryptSync, timingSafeEqual } from "node:crypto";

// AUTH_PASSWORD_HASH tiene el formato "salt:hash" (ambos en hex),
// generado con scripts/hash-password.js. Nunca se guarda la contraseña en texto plano.
export function verifyPassword(password, storedHash) {
  if (!password || !storedHash) return false;
  const [salt, hash] = storedHash.split(":");
  if (!salt || !hash) return false;

  const hashBuffer = Buffer.from(hash, "hex");
  const derivedBuffer = scryptSync(password, salt, hashBuffer.length);

  if (derivedBuffer.length !== hashBuffer.length) return false;
  return timingSafeEqual(derivedBuffer, hashBuffer);
}
