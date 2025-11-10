import crypto from 'crypto';

const DEFAULT_CHARSET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const UPPERCASE = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijkmnopqrstuvwxyz';
const DIGITS = '0123456789';
const SYMBOLS = '!@#$%^&*';

function buildCharPool(options) {
  if (options.charset) {
    return options.charset;
  }

  let pool = '';
  if (options.includeUpper !== false) {
    pool += UPPERCASE;
  }
  if (options.includeLower) {
    pool += LOWERCASE;
  }
  if (options.includeDigits !== false) {
    pool += DIGITS;
  }
  if (options.includeSymbols) {
    pool += SYMBOLS;
  }

  return pool || DEFAULT_CHARSET;
}

function secureRandomInt(maxExclusive) {
  const randomBytes = crypto.randomBytes(4);
  const randomNumber = randomBytes.readUInt32BE(0);
  return randomNumber % maxExclusive;
}

function randomCharFromPool(pool) {
  const index = secureRandomInt(pool.length);
  return pool.charAt(index);
}

function generateFromPattern(pattern, pool, options) {
  return [...pattern].map((char) => {
    switch (char) {
      case 'X':
        return randomCharFromPool(UPPERCASE);
      case 'x':
        return randomCharFromPool(LOWERCASE);
      case '#':
      case '9':
        return randomCharFromPool(DIGITS);
      case '*':
      case '?':
        return randomCharFromPool(pool);
      case '!':
        return randomCharFromPool(SYMBOLS);
      case 'A':
        return randomCharFromPool(UPPERCASE + DIGITS);
      default:
        return char;
    }
  }).join('');
}

function generatePlain(pool, length) {
  return Array.from({ length }).map(() => randomCharFromPool(pool)).join('');
}

function applyAffixes(code, options) {
  const parts = [options.prefix || '', code, options.suffix || ''].filter(Boolean);
  return parts.join(options.delimiter ?? '');
}

export function generateCodes(rawOptions = {}) {
  const options = {
    count: 10,
    length: 16,
    includeUpper: true,
    includeLower: false,
    includeDigits: true,
    includeSymbols: false,
    unique: true,
    prefix: '',
    suffix: '',
    delimiter: '',
    ...rawOptions,
  };

  const count = Number(options.count) || 0;
  const length = Number(options.length) || 0;

  if (count <= 0) {
    throw new Error('`count` must be a positive integer.');
  }

  if (!options.pattern && length <= 0) {
    throw new Error('`length` must be a positive integer when no pattern is provided.');
  }

  const pool = buildCharPool(options);
  if (!pool.length) {
    throw new Error('Character pool is empty; check your configuration.');
  }

  const codes = new Set();
  const maximumAttempts = count * 20;
  let attempts = 0;

  while (codes.size < count) {
    attempts += 1;

    if (attempts > maximumAttempts) {
      throw new Error('Unable to produce the requested number of unique codes. Consider relaxing constraints.');
    }

    const baseCode = options.pattern
      ? generateFromPattern(options.pattern, pool, options)
      : generatePlain(pool, length);

    const completeCode = applyAffixes(baseCode, options);

    if (options.unique === false) {
      codes.add(completeCode);
    } else if (!codes.has(completeCode)) {
      codes.add(completeCode);
    }
  }

  return Array.from(codes);
}

export default generateCodes;
