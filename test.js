import GiftCodeGenerator from './index.js';

console.log('=== Gift Code Generator - Test Suite ===\n');

let testsPassed = 0;
let testsFailed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
    testsPassed++;
  } catch (error) {
    console.log(`✗ ${name}`);
    console.log(`  Error: ${error.message}`);
    testsFailed++;
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
}

// Test 1: Basic code generation
test('Generate single code with default options', () => {
  const generator = new GiftCodeGenerator();
  const code = generator.generate();
  assert(code.length === 12, `Expected length 12, got ${code.length}`);
  assert(/^[A-Z0-9]+$/.test(code), 'Code should contain only uppercase alphanumeric characters');
});

// Test 2: Custom length
test('Generate code with custom length', () => {
  const generator = new GiftCodeGenerator({ length: 20 });
  const code = generator.generate();
  assert(code.length === 20, `Expected length 20, got ${code.length}`);
});

// Test 3: Numeric format
test('Generate numeric code', () => {
  const generator = new GiftCodeGenerator({ format: 'numeric', length: 10 });
  const code = generator.generate();
  assert(/^\d+$/.test(code), 'Code should contain only digits');
  assert(code.length === 10, `Expected length 10, got ${code.length}`);
});

// Test 4: Hex format
test('Generate hex code', () => {
  const generator = new GiftCodeGenerator({ format: 'hex', length: 16 });
  const code = generator.generate();
  assert(/^[0-9A-F]+$/.test(code), 'Code should contain only hex characters');
  assert(code.length === 16, `Expected length 16, got ${code.length}`);
});

// Test 5: Code with prefix and suffix
test('Generate code with prefix and suffix', () => {
  const generator = new GiftCodeGenerator({
    length: 8,
    prefix: 'GIFT-',
    suffix: '-2024'
  });
  const code = generator.generate();
  assert(code.startsWith('GIFT-'), 'Code should start with GIFT-');
  assert(code.endsWith('-2024'), 'Code should end with -2024');
});

// Test 6: Code with separator
test('Generate code with separator', () => {
  const generator = new GiftCodeGenerator({
    length: 12,
    separator: '-',
    segmentLength: 4
  });
  const code = generator.generate();
  const parts = code.split('-');
  assert(parts.length === 3, `Expected 3 segments, got ${parts.length}`);
  assert(parts[0].length === 4, 'Each segment should be 4 characters');
});

// Test 7: Batch generation
test('Generate batch of unique codes', () => {
  const generator = new GiftCodeGenerator({ length: 8 });
  const codes = generator.generateBatch(50);
  assert(codes.length === 50, `Expected 50 codes, got ${codes.length}`);
  const uniqueCodes = new Set(codes);
  assert(uniqueCodes.size === 50, 'All codes should be unique');
});

// Test 8: Pattern generation
test('Generate code with pattern', () => {
  const generator = new GiftCodeGenerator();
  const code = generator.generateWithPattern('XXXX-XXXX-XXXX');
  assert(code.match(/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/), 'Code should match pattern');
});

// Test 9: Lowercase generation
test('Generate lowercase code', () => {
  const generator = new GiftCodeGenerator({
    format: 'alpha',
    uppercase: false,
    length: 10
  });
  const code = generator.generate();
  assert(/^[a-z]+$/.test(code), 'Code should contain only lowercase letters');
});

// Test 10: Custom charset
test('Generate code with custom charset', () => {
  const generator = new GiftCodeGenerator({
    customCharset: 'ABC123',
    length: 20
  });
  const code = generator.generate();
  assert(/^[ABC123]+$/.test(code), 'Code should only contain characters from custom charset');
});

// Test 11: Code validation - valid code
test('Validate a valid code', () => {
  const generator = new GiftCodeGenerator({
    length: 12,
    separator: '-',
    segmentLength: 4
  });
  const code = generator.generate();
  const result = generator.validate(code);
  assert(result.valid === true, 'Code should be valid');
});

// Test 12: Code validation - invalid code
test('Validate an invalid code', () => {
  const generator = new GiftCodeGenerator({ length: 12 });
  const result = generator.validate('TOOSHORT');
  assert(result.valid === false, 'Code should be invalid');
  assert(result.error, 'Should provide error message');
});

// Test 13: Export to JSON
test('Export codes to JSON format', () => {
  const generator = new GiftCodeGenerator();
  const codes = generator.generateBatch(5);
  const json = generator.exportBatch(codes, 'json');
  const parsed = JSON.parse(json);
  assert(parsed.codes.length === 5, 'JSON should contain 5 codes');
  assert(parsed.count === 5, 'JSON should have count field');
  assert(parsed.generated, 'JSON should have timestamp');
});

// Test 14: Export to CSV
test('Export codes to CSV format', () => {
  const generator = new GiftCodeGenerator();
  const codes = generator.generateBatch(3);
  const csv = generator.exportBatch(codes, 'csv');
  const lines = csv.split('\n');
  assert(lines.length === 4, 'CSV should have 4 lines (header + 3 codes)');
  assert(lines[0] === 'Code,Generated', 'CSV should have proper header');
});

// Test 15: Export to TXT
test('Export codes to TXT format', () => {
  const generator = new GiftCodeGenerator();
  const codes = generator.generateBatch(3);
  const txt = generator.exportBatch(codes, 'txt');
  const lines = txt.split('\n');
  assert(lines.length === 3, 'TXT should have 3 lines');
});

// Test 16: Large batch performance
test('Generate large batch (1000 codes)', () => {
  const generator = new GiftCodeGenerator({ length: 12 });
  const startTime = Date.now();
  const codes = generator.generateBatch(1000);
  const endTime = Date.now();
  const duration = endTime - startTime;
  assert(codes.length === 1000, `Expected 1000 codes, got ${codes.length}`);
  assert(duration < 5000, `Generation took too long: ${duration}ms`);
  console.log(`    Generated 1000 codes in ${duration}ms`);
});

// Test 17: Alpha only format
test('Generate alpha only code', () => {
  const generator = new GiftCodeGenerator({ format: 'alpha', length: 15 });
  const code = generator.generate();
  assert(/^[A-Z]+$/.test(code), 'Code should contain only uppercase letters');
});

// Test 18: Complex format with all options
test('Generate code with all formatting options', () => {
  const generator = new GiftCodeGenerator({
    length: 12,
    prefix: 'PROMO-',
    suffix: '-VIP',
    separator: '-',
    segmentLength: 3,
    format: 'alphanumeric'
  });
  const code = generator.generate();
  assert(code.startsWith('PROMO-'), 'Should have prefix');
  assert(code.endsWith('-VIP'), 'Should have suffix');
  const middle = code.slice(6, -4); // Remove prefix and suffix
  const segments = middle.split('-');
  assert(segments.length === 4, 'Should have 4 segments of 3 chars each');
});

// Print results
console.log('\n=== Test Results ===');
console.log(`Passed: ${testsPassed}`);
console.log(`Failed: ${testsFailed}`);
console.log(`Total: ${testsPassed + testsFailed}`);

if (testsFailed === 0) {
  console.log('\n✓ All tests passed!');
  process.exit(0);
} else {
  console.log('\n✗ Some tests failed');
  process.exit(1);
}
