import crypto from 'crypto';

/**
 * Free Gift Code Generator
 * Generates secure, customizable gift codes for various purposes
 */

class GiftCodeGenerator {
  constructor(options = {}) {
    this.options = {
      length: options.length || 12,
      format: options.format || 'alphanumeric', // alphanumeric, numeric, alpha, hex, custom
      prefix: options.prefix || '',
      suffix: options.suffix || '',
      separator: options.separator || '',
      segmentLength: options.segmentLength || 4,
      uppercase: options.uppercase !== false,
      excludeSimilar: options.excludeSimilar !== false,
      customCharset: options.customCharset || null
    };

    this.charsets = {
      alphanumeric: 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
      alphanumericAll: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
      numeric: '0123456789',
      alpha: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      alphaLower: 'abcdefghijklmnopqrstuvwxyz',
      hex: '0123456789ABCDEF',
      safe: 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // Excludes similar characters (0,O,1,I,etc)
    };
  }

  /**
   * Generate a single gift code
   */
  generate() {
    const charset = this._getCharset();
    const codeLength = this.options.length;
    let code = '';

    // Use crypto.randomBytes for secure random generation
    const randomBytes = crypto.randomBytes(codeLength * 2);

    for (let i = 0; i < codeLength; i++) {
      const randomIndex = randomBytes[i] % charset.length;
      code += charset[randomIndex];
    }

    // Apply formatting
    code = this._formatCode(code);

    return code;
  }

  /**
   * Generate multiple unique gift codes
   */
  generateBatch(count, ensureUnique = true) {
    if (count <= 0) {
      throw new Error('Count must be greater than 0');
    }

    const codes = new Set();
    const maxAttempts = count * 10; // Prevent infinite loops
    let attempts = 0;

    while (codes.size < count && attempts < maxAttempts) {
      const code = this.generate();
      if (ensureUnique) {
        codes.add(code);
      } else {
        codes.add(code + '_' + attempts);
      }
      attempts++;
    }

    if (codes.size < count) {
      console.warn(`Warning: Could only generate ${codes.size} unique codes out of ${count} requested`);
    }

    return Array.from(codes).map(code => code.replace(/_\d+$/, ''));
  }

  /**
   * Generate a code with pattern (e.g., "XXXX-XXXX-XXXX")
   */
  generateWithPattern(pattern) {
    const charset = this._getCharset();
    const randomBytes = crypto.randomBytes(pattern.length * 2);
    let index = 0;

    return pattern.split('').map(char => {
      if (char === 'X' || char === 'x') {
        const randomIndex = randomBytes[index++] % charset.length;
        const generatedChar = charset[randomIndex];
        return char === 'x' ? generatedChar.toLowerCase() : generatedChar;
      }
      return char;
    }).join('');
  }

  /**
   * Validate a gift code format
   */
  validate(code) {
    if (!code || typeof code !== 'string') {
      return { valid: false, error: 'Code must be a non-empty string' };
    }

    // Remove prefix, suffix, and separators for validation
    let cleanCode = code;
    if (this.options.prefix) {
      if (!code.startsWith(this.options.prefix)) {
        return { valid: false, error: 'Invalid prefix' };
      }
      cleanCode = cleanCode.slice(this.options.prefix.length);
    }

    if (this.options.suffix) {
      if (!code.endsWith(this.options.suffix)) {
        return { valid: false, error: 'Invalid suffix' };
      }
      cleanCode = cleanCode.slice(0, -this.options.suffix.length);
    }

    // Remove separators
    if (this.options.separator) {
      cleanCode = cleanCode.split(this.options.separator).join('');
    }

    // Check length
    if (cleanCode.length !== this.options.length) {
      return { valid: false, error: `Invalid length. Expected ${this.options.length}, got ${cleanCode.length}` };
    }

    // Check charset
    const charset = this._getCharset();
    const validChars = new Set(charset.split(''));

    for (const char of cleanCode) {
      const checkChar = this.options.uppercase ? char.toUpperCase() : char;
      if (!validChars.has(checkChar)) {
        return { valid: false, error: `Invalid character: ${char}` };
      }
    }

    return { valid: true };
  }

  /**
   * Get the appropriate charset based on options
   */
  _getCharset() {
    if (this.options.customCharset) {
      return this.options.customCharset;
    }

    switch (this.options.format) {
      case 'numeric':
        return this.charsets.numeric;
      case 'alpha':
        return this.options.uppercase ? this.charsets.alpha : this.charsets.alphaLower;
      case 'hex':
        return this.charsets.hex;
      case 'alphanumeric':
        // Use safe charset (excludes similar) for alphanumeric by default
        if (this.options.excludeSimilar) {
          return this.charsets.safe;
        }
        return this.options.uppercase ? this.charsets.alphanumericAll : this.charsets.alphanumericAll;
      default:
        return this.options.excludeSimilar ? this.charsets.safe : this.charsets.alphanumericAll;
    }
  }

  /**
   * Format the code with prefix, suffix, and separators
   */
  _formatCode(code) {
    let formatted = code;

    // Apply case
    if (this.options.uppercase) {
      formatted = formatted.toUpperCase();
    }

    // Add separators
    if (this.options.separator && this.options.segmentLength > 0) {
      const segments = [];
      for (let i = 0; i < formatted.length; i += this.options.segmentLength) {
        segments.push(formatted.slice(i, i + this.options.segmentLength));
      }
      formatted = segments.join(this.options.separator);
    }

    // Add prefix and suffix
    formatted = this.options.prefix + formatted + this.options.suffix;

    return formatted;
  }

  /**
   * Export codes to different formats
   */
  exportBatch(codes, format = 'json') {
    const timestamp = new Date().toISOString();

    switch (format.toLowerCase()) {
      case 'json':
        return JSON.stringify({
          generated: timestamp,
          count: codes.length,
          codes: codes
        }, null, 2);

      case 'csv':
        return 'Code,Generated\n' + codes.map(code => `${code},${timestamp}`).join('\n');

      case 'txt':
        return codes.join('\n');

      case 'html':
        return `<!DOCTYPE html>
<html>
<head>
  <title>Gift Codes - Generated ${timestamp}</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; }
    .code { padding: 10px; margin: 5px 0; background: #f0f0f0; border-radius: 5px; font-family: monospace; }
  </style>
</head>
<body>
  <h1>Gift Codes</h1>
  <p>Generated: ${timestamp}</p>
  <p>Total: ${codes.length} codes</p>
  ${codes.map(code => `<div class="code">${code}</div>`).join('\n  ')}
</body>
</html>`;

      default:
        return codes.join('\n');
    }
  }
}

export default GiftCodeGenerator;
