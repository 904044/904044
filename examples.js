import GiftCodeGenerator from './index.js';

console.log('=== Gift Code Generator - Examples ===\n');

// Example 1: Simple gift code
console.log('1. Simple Gift Code (Default):');
const gen1 = new GiftCodeGenerator();
console.log(gen1.generate());
console.log('');

// Example 2: Store coupon with dashes
console.log('2. Store Coupon (Formatted with dashes):');
const gen2 = new GiftCodeGenerator({
  length: 16,
  separator: '-',
  segmentLength: 4
});
console.log(gen2.generate());
console.log('');

// Example 3: Game activation key
console.log('3. Game Activation Key:');
const gen3 = new GiftCodeGenerator({
  length: 20,
  separator: '-',
  segmentLength: 5,
  format: 'alphanumeric'
});
console.log(gen3.generate());
console.log('');

// Example 4: Promo codes with prefix
console.log('4. Promo Codes (5 codes with PROMO prefix):');
const gen4 = new GiftCodeGenerator({
  length: 8,
  prefix: 'PROMO-',
  format: 'alphanumeric'
});
const promoCodes = gen4.generateBatch(5);
promoCodes.forEach(code => console.log(code));
console.log('');

// Example 5: Numeric PIN codes
console.log('5. Numeric PIN Codes:');
const gen5 = new GiftCodeGenerator({
  length: 6,
  format: 'numeric'
});
const pins = gen5.generateBatch(5);
pins.forEach(pin => console.log(pin));
console.log('');

// Example 6: Discount vouchers with year suffix
console.log('6. Discount Vouchers (2024):');
const gen6 = new GiftCodeGenerator({
  length: 8,
  prefix: 'SAVE-',
  suffix: '-2024',
  separator: '',
  format: 'alphanumeric'
});
const vouchers = gen6.generateBatch(3);
vouchers.forEach(voucher => console.log(voucher));
console.log('');

// Example 7: Pattern-based generation
console.log('7. Pattern-Based Generation:');
const gen7 = new GiftCodeGenerator();
console.log('Pattern GIFT-XXXX-XXXX:', gen7.generateWithPattern('GIFT-XXXX-XXXX'));
console.log('Pattern XXX-XXX-XXX:', gen7.generateWithPattern('XXX-XXX-XXX'));
console.log('Pattern 2024-XXXXXXXX:', gen7.generateWithPattern('2024-XXXXXXXX'));
console.log('');

// Example 8: Hex format codes
console.log('8. Hexadecimal Codes:');
const gen8 = new GiftCodeGenerator({
  length: 12,
  format: 'hex',
  separator: '-',
  segmentLength: 4
});
const hexCodes = gen8.generateBatch(3);
hexCodes.forEach(code => console.log(code));
console.log('');

// Example 9: Custom character set
console.log('9. Custom Character Set (only vowels and numbers):');
const gen9 = new GiftCodeGenerator({
  length: 10,
  customCharset: 'AEIOU12345',
  separator: '-',
  segmentLength: 5
});
const customCodes = gen9.generateBatch(3);
customCodes.forEach(code => console.log(code));
console.log('');

// Example 10: Validation
console.log('10. Code Validation:');
const gen10 = new GiftCodeGenerator({
  length: 12,
  separator: '-',
  segmentLength: 4
});
const testCode = gen10.generate();
console.log(`Generated: ${testCode}`);
const validation = gen10.validate(testCode);
console.log(`Valid: ${validation.valid}`);

const invalidCode = 'INVALID123';
const invalidValidation = gen10.validate(invalidCode);
console.log(`\nTesting: ${invalidCode}`);
console.log(`Valid: ${invalidValidation.valid}`);
if (!invalidValidation.valid) {
  console.log(`Error: ${invalidValidation.error}`);
}
console.log('');

// Example 11: Batch export to different formats
console.log('11. Export Examples:');
const gen11 = new GiftCodeGenerator({
  length: 8,
  prefix: 'GIFT-'
});
const exportCodes = gen11.generateBatch(3);

console.log('\nJSON Export (truncated):');
const jsonExport = gen11.exportBatch(exportCodes, 'json');
console.log(jsonExport.substring(0, 150) + '...');

console.log('\nCSV Export:');
const csvExport = gen11.exportBatch(exportCodes, 'csv');
console.log(csvExport);

console.log('TXT Export:');
const txtExport = gen11.exportBatch(exportCodes, 'txt');
console.log(txtExport);
console.log('');

// Example 12: Large batch generation
console.log('12. Large Batch Generation (Performance Test):');
const gen12 = new GiftCodeGenerator({ length: 12 });
const startTime = Date.now();
const largeBatch = gen12.generateBatch(1000);
const endTime = Date.now();
console.log(`Generated ${largeBatch.length} unique codes in ${endTime - startTime}ms`);
console.log('First 5 codes:');
largeBatch.slice(0, 5).forEach(code => console.log(code));
console.log('...');
console.log('');

console.log('=== End of Examples ===');
