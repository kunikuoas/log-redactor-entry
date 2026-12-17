// Log secret redactor: mask API keys, emails and card numbers, in that
// exact order, leaving every other byte of the log untouched.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'utf8');

// The order is part of the spec: keys first (a key inside an email is
// masked before the email pattern can see it), then emails, then cards
// (a card touching an email's last letter becomes visible only once the
// email is [EMAIL] and ']' gives it a word boundary).
const KEYS = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAILS = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARDS = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

const out = text
  .replace(KEYS, '[KEY]')
  .replace(EMAILS, '[EMAIL]')
  .replace(CARDS, '[CARD]');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + name.slice(0, -3) + '.out', out);
