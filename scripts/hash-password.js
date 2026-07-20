// Genera el valor para AUTH_PASSWORD_HASH sin que la contraseña quede escrita
// en ningún archivo del repo. Uso:
//   node scripts/hash-password.js "tu-contraseña"
// Copiá la salida (salt:hash) a .env.local como AUTH_PASSWORD_HASH.

const { scryptSync, randomBytes } = require("node:crypto");

const password = process.argv[2];

if (!password) {
  console.error('Uso: node scripts/hash-password.js "tu-contraseña"');
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
const hash = scryptSync(password, salt, 64).toString("hex");

console.log(`${salt}:${hash}`);
