// Founder's birth date → age is computed, so the site never goes stale.
const BIRTH = { y: 2006, m: 3, d: 20 }

export function founderAge(now = new Date()): number {
  let age = now.getFullYear() - BIRTH.y
  const before = now.getMonth() + 1 < BIRTH.m || (now.getMonth() + 1 === BIRTH.m && now.getDate() < BIRTH.d)
  return before ? age - 1 : age
}
