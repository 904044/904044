# Free Gift Code Generator

A powerful, flexible, and secure gift code generator for Node.js. Generate unique codes for gift cards, vouchers, promo codes, game keys, and more.

## Features

- **Multiple Format Options**: Alphanumeric, numeric, alphabetic, hexadecimal, or custom character sets
- **Customizable Length**: Generate codes of any length
- **Formatting Options**: Add prefixes, suffixes, and separators
- **Pattern-Based Generation**: Use patterns like "XXXX-XXXX-XXXX"
- **Security**: Uses Node.js crypto module for cryptographically secure random generation
- **Batch Generation**: Generate thousands of unique codes at once
- **Validation**: Built-in code validation
- **Export Formats**: JSON, CSV, TXT, HTML
- **CLI Interface**: Easy-to-use command-line tool
- **Zero Dependencies**: Pure Node.js implementation

## Installation

Clone the repository:

```bash
git clone <your-repo-url>
cd free-gift-code-generator
```

## Quick Start

### Using the CLI

Generate a single code:
```bash
node cli.js
```

Generate 10 codes:
```bash
node cli.js -n 10
```

Generate formatted codes with dashes:
```bash
node cli.js -n 5 -l 16 -sep - -seg 4
```

Output:
```
ABCD-1234-EFGH-5678
WXYZ-9876-MNOP-5432
...
```

### Using as a Module

```javascript
import GiftCodeGenerator from './index.js';

// Create a generator
const generator = new GiftCodeGenerator({
  length: 12,
  separator: '-',
  segmentLength: 4
});

// Generate a single code
const code = generator.generate();
console.log(code); // Example: ABCD-1234-EFGH

// Generate multiple unique codes
const codes = generator.generateBatch(100);
console.log(codes);
```

## Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `length` | number | 12 | Length of the code (excluding prefix/suffix) |
| `format` | string | 'alphanumeric' | Format: 'alphanumeric', 'numeric', 'alpha', 'hex', 'custom' |
| `prefix` | string | '' | Text to add before the code |
| `suffix` | string | '' | Text to add after the code |
| `separator` | string | '' | Character to separate segments (e.g., '-') |
| `segmentLength` | number | 4 | Length of each segment when using separator |
| `uppercase` | boolean | true | Convert code to uppercase |
| `excludeSimilar` | boolean | true | Exclude similar characters (0,O,1,I,etc) |
| `customCharset` | string | null | Custom character set to use |

## CLI Usage

```
USAGE:
  node cli.js [OPTIONS]

OPTIONS:
  -n, --number <count>        Number of codes to generate (default: 1)
  -l, --length <length>       Length of each code (default: 12)
  -f, --format <format>       Format: alphanumeric, numeric, alpha, hex
  -p, --prefix <prefix>       Add prefix to codes
  -s, --suffix <suffix>       Add suffix to codes
  -sep, --separator <sep>     Add separator between segments
  -seg, --segment <length>    Segment length (default: 4)
  --pattern <pattern>         Generate with pattern (e.g., "XXXX-XXXX-XXXX")
  --lowercase                 Generate lowercase codes
  --allow-similar             Allow similar characters
  --charset <chars>           Use custom character set
  -o, --output <file>         Save to file
  -e, --export <format>       Export format: json, csv, txt, html
  -v, --validate <code>       Validate a code
  -h, --help                  Show help
```

## Examples

### 1. Store Coupon Codes
```bash
node cli.js -n 100 -l 8 -p "SAVE-" -s "-2024" -o coupons.txt
```
Output: `SAVE-ABCD1234-2024`

### 2. Game Activation Keys
```bash
node cli.js -n 50 -l 20 -sep - -seg 5 -o game-keys.txt
```
Output: `ABCDE-12345-FGHIJ-67890`

### 3. Numeric PIN Codes
```bash
node cli.js -n 1000 -f numeric -l 6 -e csv -o pins.csv
```
Output: `123456`

### 4. Pattern-Based Codes
```bash
node cli.js -n 25 --pattern "GIFT-XXXX-XXXX" -o gifts.json -e json
```
Output: `GIFT-AB12-CD34`

### 5. Custom Character Set
```bash
node cli.js -n 10 --charset "ABCDEF123456" -l 10
```

### 6. Validate a Code
```bash
node cli.js -v "ABCD-1234-EFGH" -sep - -seg 4 -l 12
```

## Programming API

### Basic Usage

```javascript
import GiftCodeGenerator from './index.js';

const generator = new GiftCodeGenerator();
const code = generator.generate();
```

### Generate Single Code

```javascript
const generator = new GiftCodeGenerator({
  length: 16,
  separator: '-',
  segmentLength: 4
});

const code = generator.generate();
// Example: ABCD-1234-EFGH-5678
```

### Generate Multiple Codes

```javascript
const generator = new GiftCodeGenerator({ length: 12 });
const codes = generator.generateBatch(1000);
// Returns array of 1000 unique codes
```

### Pattern-Based Generation

```javascript
const generator = new GiftCodeGenerator();
const code = generator.generateWithPattern('PROMO-XXXX-XXXX');
// Example: PROMO-AB12-CD34
```

### Validate Codes

```javascript
const generator = new GiftCodeGenerator({
  length: 12,
  separator: '-',
  segmentLength: 4
});

const result = generator.validate('ABCD-1234-EFGH');
if (result.valid) {
  console.log('Code is valid!');
} else {
  console.log('Invalid:', result.error);
}
```

### Export Codes

```javascript
const generator = new GiftCodeGenerator();
const codes = generator.generateBatch(100);

// Export as JSON
const json = generator.exportBatch(codes, 'json');

// Export as CSV
const csv = generator.exportBatch(codes, 'csv');

// Export as TXT
const txt = generator.exportBatch(codes, 'txt');

// Export as HTML
const html = generator.exportBatch(codes, 'html');
```

## Use Cases

- **E-commerce**: Gift cards, discount coupons, promotional codes
- **Gaming**: Game keys, beta access codes, DLC codes
- **Events**: Ticket codes, registration codes, access passes
- **Services**: Trial codes, subscription vouchers, referral codes
- **Security**: One-time passwords, activation tokens
- **Marketing**: Campaign codes, tracking codes, affiliate codes

## Testing

Run the test suite:

```bash
node test.js
```

Run examples:

```bash
node examples.js
```

## Security

- Uses Node.js `crypto.randomBytes()` for cryptographically secure random generation
- Excludes similar-looking characters by default (0/O, 1/I, etc.)
- Generates unique codes with collision detection
- No external dependencies reduces attack surface

## Performance

- Generates 1000 codes in ~100-200ms (typical)
- Can generate millions of codes efficiently
- Memory-efficient batch generation
- Optimized for large-scale generation

## Format Examples

| Format | Example | Use Case |
|--------|---------|----------|
| Alphanumeric | `ABCD1234EFGH` | General purpose |
| Numeric | `123456` | PIN codes |
| Alpha | `ABCDEFGH` | Simple codes |
| Hex | `A1B2C3D4` | Technical codes |
| With Dash | `ABCD-1234-EFGH` | Readable format |
| With Prefix | `GIFT-ABCD1234` | Branded codes |
| Pattern | `XXXX-XXXX-XXXX` | Custom format |

## License

MIT

## Author

904044

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
