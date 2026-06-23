import { randomBytes, scryptSync, timingSafeEqual } from "crypto"

const SALT_LENGTH = 16
const KEY_LENGTH = 64

function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(SALT_LENGTH).toString("hex")
  const derivedKey = scryptSync(password, salt, KEY_LENGTH)
  return Promise.resolve(salt + ":" + derivedKey.toString("hex"))
}

async function comparePasswords(plain: string, hash: string): Promise<boolean> {
  const [salt, key] = hash.split(":")
  const derivedKey = scryptSync(plain, salt, KEY_LENGTH)
  return timingSafeEqual(Buffer.from(key, "hex"), derivedKey)
}

export { hashPassword, comparePasswords }
