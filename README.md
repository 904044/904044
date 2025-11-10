# GiftGen

GiftGen is a flexible CLI tool for creating free gift codes, vouchers, and promotional keys. It supports custom patterns, configurable character pools, prefix/suffix decoration, and optional file output. The generator uses Node.js 22 and works great within the provided sandbox environment.

## Installation

Install dependencies (no runtime dependencies required) and link the CLI:

```bash
dnf install -y nodejs
npm install
npm link
```

You can also run it directly via `npx`:

```bash
npx giftgen --help
```

## Usage

```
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
  --help                     Show help
```

### Examples

- Basic random codes with prefix:

  ```bash
  giftgen --count 5 --length 12 --prefix FREE --delimiter '-'
  ```

- Use a structured pattern:

  ```bash
  giftgen --pattern 'AAAA-XXXX-9999'
  ```

- Load options from JSON and write to file:

  ```bash
  giftgen --config config.json --output codes.txt
  ```

### Configuration File

Provide a JSON file with any supported options:

```json
{
  "count": 20,
  "pattern": "FREE-XXXX-####",
  "includeSymbols": false,
  "suffix": "-2024"
}
```

Then run:

```bash
giftgen --config config.json
```

### Output

Generated codes print to stdout and optionally to a file when `--output` is supplied. The CLI uses secure random bytes and will warn if unable to satisfy uniqueness constraints.

## Development

- Node.js 22 runtime is recommended
- The codebase uses ES modules (`"type": "module"`)
- `src/generator.js` houses reusable generation logic

Feel free to extend the character tokens or add integrations (e.g., REST API, CSV output) as needed.
