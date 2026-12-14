// Basic comment hygiene: strip HTML and control characters, enforce
// length limits, and reject links, email addresses and a short list of
// profanity and slurs. Rejected text is never stored.

const LINK = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|co|me|ru|xyz|info|biz|top|link|app|dev|gg|ly|cn|tk|us|uk)\b)/i
const EMAIL = /[^\s@]+@[^\s@]+\.[a-z]{2,}/i
// Matched on word boundaries after normalizing common character swaps.
const BAD = ['fuck', 'fucking', 'shit', 'bitch', 'cunt', 'asshole', 'dick', 'pussy', 'whore', 'slut', 'bastard', 'faggot', 'fag', 'nigger', 'nigga', 'retard', 'kike', 'spic', 'chink', 'tranny']

export function cleanText(s, max) {
  return String(s ?? '')
    .replace(/<[^>]*>?/g, '')
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/[<>]/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max)
}

function normalize(s) {
  return s.toLowerCase().replace(/[@4]/g, 'a').replace(/3/g, 'e').replace(/[1!|]/g, 'i').replace(/0/g, 'o').replace(/[$5]/g, 's').replace(/7/g, 't')
}

export function checkText(text) {
  if (LINK.test(text) || EMAIL.test(text)) return 'Links and email addresses are not allowed in comments.'
  const n = normalize(text)
  for (const w of BAD) if (new RegExp('\\b' + w + 's?\\b').test(n)) return 'Please keep comments free of profanity and slurs.'
  return null
}

export const LIMITS = { nameMax: 40, textMin: 3, textMax: 500 }
