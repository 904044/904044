// Character sets for code generation
export const CHARACTER_SETS = {
  ALPHANUMERIC: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  ALPHANUMERIC_LOWER: 'abcdefghijklmnopqrstuvwxyz0123456789',
  ALPHANUMERIC_MIXED: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
  NUMERIC: '0123456789',
  LETTERS_UPPER: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  LETTERS_LOWER: 'abcdefghijklmnopqrstuvwxyz',
  LETTERS_MIXED: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
  HEX: '0123456789ABCDEF',
  CUSTOM: '',
};

// Generate a single random code
export const generateSingleCode = (length, charset, prefix = '', suffix = '', separator = '', segmentLength = 0) => {
  let code = '';
  
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    code += charset[randomIndex];
  }
  
  // Add separators if specified
  if (separator && segmentLength > 0) {
    const segments = [];
    for (let i = 0; i < code.length; i += segmentLength) {
      segments.push(code.substring(i, i + segmentLength));
    }
    code = segments.join(separator);
  }
  
  return `${prefix}${code}${suffix}`;
};

// Generate multiple unique codes
export const generateCodes = (count, length, charset, prefix = '', suffix = '', separator = '', segmentLength = 0) => {
  const codes = new Set();
  let attempts = 0;
  const maxAttempts = count * 100; // Prevent infinite loops
  
  while (codes.size < count && attempts < maxAttempts) {
    const code = generateSingleCode(length, charset, prefix, suffix, separator, segmentLength);
    codes.add(code);
    attempts++;
  }
  
  if (codes.size < count) {
    console.warn(`Could only generate ${codes.size} unique codes out of ${count} requested`);
  }
  
  return Array.from(codes);
};

// Validate code format
export const validateCode = (code, pattern) => {
  if (!code || !pattern) return false;
  
  try {
    const regex = new RegExp(pattern);
    return regex.test(code);
  } catch (e) {
    return false;
  }
};

// Export codes to CSV format
export const exportToCSV = (codes) => {
  const header = 'Gift Code\n';
  const rows = codes.join('\n');
  return header + rows;
};

// Export codes to TXT format
export const exportToTXT = (codes) => {
  return codes.join('\n');
};

// Download file
export const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Copy to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (err) {
      document.body.removeChild(textArea);
      return false;
    }
  }
};

// Calculate possible combinations
export const calculateCombinations = (length, charsetSize) => {
  return Math.pow(charsetSize, length);
};
