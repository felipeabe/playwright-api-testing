const ENCODING = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; // Alphabet Crockford Base32 (exclui I, L, O, U)
const ENCODING_LEN = ENCODING.length;

/**
 * Codifica o timestamp de 48 bits em 10 caracteres Base32
 */
function encodeTime(now: number, len: number = 10): string {
  let str = "";
  for (let i = len; i > 0; i--) {
    const mod = now % ENCODING_LEN;
    str = ENCODING[mod] + str;
    now = Math.floor(now / ENCODING_LEN);
  }
  return str;
}

/**
 * Gera 80 bits de dados aleatórios criptograficamente seguros em 16 caracteres Base32
 */
function encodeRandom(len: number = 16): string {
  let str = "";
  const randomBytes = new Uint8Array(len);

  // Suporte para Node.js e Navegadores modernos
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(randomBytes);
  } else {
    // Fallback utilizando crypto no Node.js caso não esteja no escopo global
    const nodeCrypto = require("crypto");
    const bytes = nodeCrypto.randomBytes(len);
    randomBytes.set(bytes);
  }

  for (let i = 0; i < len; i++) {
    str += ENCODING[randomBytes[i] % ENCODING_LEN];
  }
  return str;
}

/**
 * Gera um ULID dinâmico (Universally Unique Lexicographically Sortable Identifier)
 *
 * @param seedTime Timestamp opcional em ms (padrão: Date.now())
 * @returns String de 26 caracteres no formato ULID
 */
export function generateULID(seedTime: number = Date.now()): string {
  if (isNaN(seedTime) || seedTime < 0 || seedTime > 281474976710655) {
    throw new Error("Timestamp inválido para geração de ULID");
  }

  const timePart = encodeTime(seedTime, 10);
  const randomPart = encodeRandom(16);

  return timePart + randomPart;
}
