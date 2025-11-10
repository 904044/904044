#!/usr/bin/env node

import GiftCodeGenerator from './index.js';
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);

function printHelp() {
  console.log(`
Gift Code Generator - CLI Tool

USAGE:
  node cli.js [OPTIONS]

OPTIONS:
  -n, --number <count>        Number of codes to generate (default: 1)
  -l, --length <length>       Length of each code (default: 12)
  -f, --format <format>       Format: alphanumeric, numeric, alpha, hex (default: alphanumeric)
  -p, --prefix <prefix>       Add prefix to codes
  -s, --suffix <suffix>       Add suffix to codes
  -sep, --separator <sep>     Add separator between segments (e.g., -)
  -seg, --segment <length>    Length of each segment when using separator (default: 4)
  --pattern <pattern>         Generate with pattern (e.g., "XXXX-XXXX-XXXX")
  --lowercase                 Generate lowercase codes
  --allow-similar             Allow similar characters (0,O,1,I,etc)
  --charset <chars>           Use custom character set
  -o, --output <file>         Save to file
  -e, --export <format>       Export format: json, csv, txt, html (default: txt)
  -v, --validate <code>       Validate a code
  -h, --help                  Show this help message

EXAMPLES:
  node cli.js -n 10
  node cli.js -n 5 -l 16 -sep - -seg 4
  node cli.js -n 100 -f numeric -l 8 -o codes.txt
  node cli.js --pattern "GIFT-XXXX-XXXX"
  node cli.js -n 20 -p "PROMO-" -s "-2024" -e json -o codes.json
  node cli.js -v "ABCD-1234-EFGH"
`);
}

function parseArgs() {
  const options = {
    count: 1,
    length: 12,
    format: 'alphanumeric',
    prefix: '',
    suffix: '',
    separator: '',
    segmentLength: 4,
    uppercase: true,
    excludeSimilar: true,
    customCharset: null,
    outputFile: null,
    exportFormat: 'txt',
    pattern: null,
    validateCode: null
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    switch (arg) {
      case '-h':
      case '--help':
        printHelp();
        process.exit(0);
        break;

      case '-n':
      case '--number':
        options.count = parseInt(args[++i], 10);
        if (isNaN(options.count) || options.count <= 0) {
          console.error('Error: Count must be a positive number');
          process.exit(1);
        }
        break;

      case '-l':
      case '--length':
        options.length = parseInt(args[++i], 10);
        if (isNaN(options.length) || options.length <= 0) {
          console.error('Error: Length must be a positive number');
          process.exit(1);
        }
        break;

      case '-f':
      case '--format':
        options.format = args[++i];
        break;

      case '-p':
      case '--prefix':
        options.prefix = args[++i];
        break;

      case '-s':
      case '--suffix':
        options.suffix = args[++i];
        break;

      case '-sep':
      case '--separator':
        options.separator = args[++i];
        break;

      case '-seg':
      case '--segment':
        options.segmentLength = parseInt(args[++i], 10);
        break;

      case '--pattern':
        options.pattern = args[++i];
        break;

      case '--lowercase':
        options.uppercase = false;
        break;

      case '--allow-similar':
        options.excludeSimilar = false;
        break;

      case '--charset':
        options.customCharset = args[++i];
        break;

      case '-o':
      case '--output':
        options.outputFile = args[++i];
        break;

      case '-e':
      case '--export':
        options.exportFormat = args[++i];
        break;

      case '-v':
      case '--validate':
        options.validateCode = args[++i];
        break;

      default:
        console.error(`Unknown option: ${arg}`);
        console.log('Use --help for usage information');
        process.exit(1);
    }
  }

  return options;
}

function main() {
  console.log('=== Free Gift Code Generator ===\n');

  const options = parseArgs();

  // Validation mode
  if (options.validateCode) {
    const generator = new GiftCodeGenerator(options);
    const result = generator.validate(options.validateCode);

    if (result.valid) {
      console.log('✓ Code is valid!');
      console.log(`Code: ${options.validateCode}`);
    } else {
      console.log('✗ Code is invalid!');
      console.log(`Code: ${options.validateCode}`);
      console.log(`Error: ${result.error}`);
    }
    return;
  }

  // Generation mode
  const generator = new GiftCodeGenerator(options);
  let codes;

  console.log('Configuration:');
  console.log(`  Count: ${options.count}`);
  console.log(`  Length: ${options.length}`);
  console.log(`  Format: ${options.format}`);
  if (options.prefix) console.log(`  Prefix: ${options.prefix}`);
  if (options.suffix) console.log(`  Suffix: ${options.suffix}`);
  if (options.separator) console.log(`  Separator: ${options.separator} (every ${options.segmentLength} chars)`);
  if (options.pattern) console.log(`  Pattern: ${options.pattern}`);
  console.log(`  Case: ${options.uppercase ? 'UPPERCASE' : 'lowercase'}`);
  console.log(`  Exclude Similar: ${options.excludeSimilar ? 'Yes' : 'No'}`);
  console.log('');

  // Generate codes
  const startTime = Date.now();

  if (options.pattern) {
    codes = [];
    for (let i = 0; i < options.count; i++) {
      codes.push(generator.generateWithPattern(options.pattern));
    }
  } else {
    codes = generator.generateBatch(options.count);
  }

  const endTime = Date.now();
  const duration = endTime - startTime;

  console.log(`Generated ${codes.length} codes in ${duration}ms\n`);

  // Display codes
  if (codes.length <= 20) {
    console.log('Generated Codes:');
    codes.forEach((code, index) => {
      console.log(`  ${(index + 1).toString().padStart(3, ' ')}. ${code}`);
    });
  } else {
    console.log('Sample Codes (first 10):');
    codes.slice(0, 10).forEach((code, index) => {
      console.log(`  ${(index + 1).toString().padStart(3, ' ')}. ${code}`);
    });
    console.log(`  ... and ${codes.length - 10} more`);
  }

  // Save to file if requested
  if (options.outputFile) {
    try {
      const exportData = generator.exportBatch(codes, options.exportFormat);
      fs.writeFileSync(options.outputFile, exportData, 'utf8');
      console.log(`\n✓ Codes saved to: ${options.outputFile}`);
    } catch (error) {
      console.error(`\n✗ Error saving file: ${error.message}`);
      process.exit(1);
    }
  }

  console.log('\n=== Generation Complete ===');
}

// Run CLI
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { parseArgs, main };
