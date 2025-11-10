import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateCodes } from './generator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadConfig(configPath) {
  if (!configPath) return {};

  const resolvedPath = path.isAbsolute(configPath)
    ? configPath
    : path.resolve(process.cwd(), configPath);

  const raw = fs.readFileSync(resolvedPath, 'utf8');
  return JSON.parse(raw);
}

function writeOutput(codes, destination) {
  if (!destination) {
    return;
  }

  const resolvedPath = path.isAbsolute(destination)
    ? destination
    : path.resolve(process.cwd(), destination);

  fs.writeFileSync(resolvedPath, codes.join('\n') + '\n', 'utf8');
}

function parseArgs(argv) {
  const args = {
    count: undefined,
    length: undefined,
    includeLower: undefined,
    includeUpper: undefined,
    includeDigits: undefined,
    includeSymbols: undefined,
    prefix: undefined,
    suffix: undefined,
    delimiter: undefined,
    pattern: undefined,
    charset: undefined,
    output: undefined,
    config: undefined,
    unique: undefined,
  };

  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith('--')) {
      continue;
    }

    const [flag, value] = arg.includes('=')
      ? arg.slice(2).split(/=(.+)/)
      : [arg.slice(2), argv[i + 1]];

    switch (flag) {
      case 'count':
      case 'length':
      case 'pattern':
      case 'charset':
      case 'output':
      case 'config':
      case 'prefix':
      case 'suffix':
      case 'delimiter':
        args[flag] = value;
        if (!arg.includes('=') && argv[i + 1] === value) {
          i += 1;
        }
        break;
      case 'include-lower':
        args.includeLower = value ? value === 'true' : true;
        if (!arg.includes('=') && argv[i + 1] === value) {
          i += 1;
        }
        break;
      case 'include-upper':
        args.includeUpper = value ? value === 'true' : true;
        if (!arg.includes('=') && argv[i + 1] === value) {
          i += 1;
        }
        break;
      case 'include-digits':
        args.includeDigits = value ? value === 'true' : true;
        if (!arg.includes('=') && argv[i + 1] === value) {
          i += 1;
        }
        break;
      case 'include-symbols':
        args.includeSymbols = value ? value === 'true' : true;
        if (!arg.includes('=') && argv[i + 1] === value) {
          i += 1;
        }
        break;
      case 'unique':
        args.unique = value ? value === 'true' : true;
        if (!arg.includes('=') && argv[i + 1] === value) {
          i += 1;
        }
        break;
      default:
        // ignore unknown arguments
        break;
    }
  }

  return args;
}

function mergeOptions(cliOptions, configOptions) {
  return Object.fromEntries(
    Object.entries({ ...configOptions, ...cliOptions })
      .filter(([, value]) => value !== undefined)
  );
}

function toGeneratorOptions(options) {
  const normalized = { ...options };

  if (normalized.count !== undefined) {
    normalized.count = Number(normalized.count);
  }

  if (normalized.length !== undefined) {
    normalized.length = Number(normalized.length);
  }

  if (normalized.unique !== undefined) {
    normalized.unique = Boolean(normalized.unique);
  }

  return normalized;
}

function printCodes(codes) {
  const useColors = process.stdout.isTTY;
  const prefix = useColors ? '\x1b[32m' : '';
  const suffix = useColors ? '\x1b[0m' : '';
  codes.forEach((code) => {
    process.stdout.write(`${prefix}${code}${suffix}\n`);
  });
}

function showHelp() {
  const helpText = `
GiftGen - Free Gift Code Generator

Usage:
  giftgen [options]

Options:
  --count <number>           Number of codes to generate (default 10)
  --length <number>          Length of each code when no pattern is provided (default 16)
  --pattern <schema>         Pattern using tokens: X (upper), x (lower), # or 9 (digits), * or ? (any), ! (symbols), A (alphanumeric)
  --charset <chars>          Custom character set to use instead of include-* flags
  --include-upper [bool]     Include uppercase letters (default true)
  --include-lower [bool]     Include lowercase letters (default false)
  --include-digits [bool]    Include digits (default true)
  --include-symbols [bool]   Include symbols !@#$%^&* (default false)
  --unique [bool]            Ensure generated codes are unique (default true)
  --prefix <text>            Prefix to prepend to each code
  --suffix <text>            Suffix to append to each code
  --delimiter <text>         Delimiter between prefix, code, and suffix
  --output <file>            Write codes to a file instead of stdout
  --config <file>            Load options from a JSON configuration file
  --help                     Show this help message

Examples:
  giftgen --count 5 --length 12 --prefix FREE --delimiter '-'
  giftgen --pattern 'AAAA-XXXX-9999'
  giftgen --config config.json --output codes.txt
`;
  process.stdout.write(helpText);
}

function main() {
  const cliOptions = parseArgs(process.argv);

  if (process.argv.includes('--help')) {
    showHelp();
    return;
  }

  let configOptions = {};
  try {
    configOptions = loadConfig(cliOptions.config);
  } catch (error) {
    process.stderr.write(`Failed to read config: ${error.message}\n`);
    process.exit(1);
  }

  const mergedOptions = mergeOptions(cliOptions, configOptions);
  const generatorOptions = toGeneratorOptions(mergedOptions);

  let codes;
  try {
    codes = generateCodes(generatorOptions);
  } catch (error) {
    process.stderr.write(`Error: ${error.message}\n`);
    process.exit(1);
  }

  printCodes(codes);

  try {
    writeOutput(codes, generatorOptions.output);
  } catch (error) {
    process.stderr.write(`Failed to write output: ${error.message}\n`);
    process.exit(1);
  }
}

main();
