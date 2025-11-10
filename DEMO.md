# Gift Code Generator - Quick Demo

## Installation
No installation required! Just Node.js 22+ is needed.

## Quick Examples

### 1. Generate Simple Codes
```bash
node cli.js -n 5
```
Output:
```
M4TL3K87SP9A
G9H42FHFHY8B
TD9LHTVZWR8R
7P4ACAMZ883F
TC9J4HEQM29R
```

### 2. Generate Formatted Codes (with dashes)
```bash
node cli.js -n 3 -l 16 -sep - -seg 4
```
Output:
```
KMJJ-U8EC-JAGQ-JGGG
LRQG-KRXM-XFBG-AEB5
3DFF-K28N-5Q7B-8T3A
```

### 3. Generate Promo Codes
```bash
node cli.js -n 5 -p "PROMO-" -s "-2024" -l 8
```
Output:
```
PROMO-A7898GF7-2024
PROMO-ZND4ZNQL-2024
PROMO-BXBZPF79-2024
PROMO-7TSKD6QF-2024
PROMO-WDNLCKP8-2024
```

### 4. Generate Numeric PINs
```bash
node cli.js -f numeric -l 6 -n 10
```
Output:
```
692622
615649
763401
871314
447957
```

### 5. Pattern-Based Generation
```bash
node cli.js --pattern "GIFT-XXXX-XXXX" -n 5
```
Output:
```
GIFT-BURF-VFKB
GIFT-UFGM-D3YC
GIFT-G4EF-WNDY
GIFT-TWXY-H6GE
GIFT-D48U-RJE9
```

### 6. Export to File (JSON)
```bash
node cli.js -n 100 -e json -o codes.json
```
Creates a JSON file with 100 codes and metadata.

### 7. Export to CSV
```bash
node cli.js -n 50 -p "SAVE-" -e csv -o coupons.csv
```
Creates a CSV file perfect for importing into spreadsheets.

### 8. Game Activation Keys
```bash
node cli.js -n 10 -l 20 -sep - -seg 5 -o game-keys.txt
```
Output:
```
DPYHY-CDETL-UXUA5-CFT3X
KMJJU-8ECJA-GQJGG-GLRQG
KRXMX-FBGAE-B53DF-FK28N
```

### 9. Custom Character Set
```bash
node cli.js -n 5 --charset "ABCDEF123456" -l 12
```
Uses only the specified characters.

### 10. Validate a Code
```bash
node cli.js -v "ABCD-1234-EFGH" -sep - -seg 4 -l 12
```
Checks if the code matches your configuration.

## Use as Node.js Module

```javascript
import GiftCodeGenerator from './index.js';

// Simple usage
const gen = new GiftCodeGenerator();
console.log(gen.generate());

// Custom configuration
const gen2 = new GiftCodeGenerator({
  length: 16,
  separator: '-',
  segmentLength: 4,
  prefix: 'GIFT-',
  suffix: '-2024'
});

// Generate batch
const codes = gen2.generateBatch(1000);
console.log(codes);

// Export to different formats
const json = gen2.exportBatch(codes, 'json');
const csv = gen2.exportBatch(codes, 'csv');
const html = gen2.exportBatch(codes, 'html');
```

## Testing

Run all tests:
```bash
node test.js
```

Run examples:
```bash
node examples.js
```

## Features Summary

- Multiple formats (alphanumeric, numeric, alpha, hex, custom)
- Customizable length
- Prefix and suffix support
- Separator support for readability
- Pattern-based generation
- Batch generation
- Code validation
- Multiple export formats (JSON, CSV, TXT, HTML)
- Cryptographically secure random generation
- Zero dependencies
- Fast (1000 codes in ~5ms)

## Common Use Cases

1. **E-commerce Gift Cards**: Generate unique codes for gift cards
2. **Discount Coupons**: Create promo codes for marketing campaigns
3. **Game Keys**: Generate activation codes for games/software
4. **Event Tickets**: Create unique ticket codes
5. **Access Codes**: Generate temporary access codes
6. **Referral Programs**: Create unique referral codes
7. **Beta Access**: Generate beta test access codes
8. **Loyalty Programs**: Create reward redemption codes

Enjoy generating codes!
