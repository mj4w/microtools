# micro-tools

`micro-tools` is a categorized Next.js website for small browser-based utilities. It includes a landing page, searchable tools directory, branded logo/icon, request form, and dedicated routes for live tools.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4

## Current Live Categories

### Text Tools

- Word Counter
- Character Counter
- Textcase Converter
- Remove Extra Spaces Tool
- Text Reverser
- Random Text Generator
- Lorem Ipsum Generator
- JSON Formatter / Validator

### Security Tools

- Password Generator
- Password Strength Checker
- Hash Generator (`MD5`, `SHA-1`, `SHA-256`, `SHA-384`, `SHA-512`)
- Base64 Encoder / Decoder

### Image Tools

- Image Compressor
- Image Resizer
- JPG to PNG Converter
- PNG to WebP Converter
- Image to Base64 Converter

## Planned Categories

- Web and Developer Tools
- Utility Tools
- Online Service Tools

## Main Routes

- `/` : landing page
- `/tools` : searchable tools directory
- `/tools/text` : text tools index
- `/tools/security` : security tools index
- `/tools/image` : image tools index

## Live Tool Routes

### Text

- `/tools/text/word-counter`
- `/tools/text/character-counter`
- `/tools/text/textcase-converter`
- `/tools/text/remove-extra-spaces`
- `/tools/text/text-reverser`
- `/tools/text/random-text-generator`
- `/tools/text/lorem-ipsum-generator`
- `/tools/text/json-formatter-validator`

### Security

- `/tools/security/password-generator`
- `/tools/security/password-strength-checker`
- `/tools/security/hash-generator`
- `/tools/security/base64-encoder-decoder`

### Image

- `/tools/image/image-compressor`
- `/tools/image/image-resizer`
- `/tools/image/jpg-to-png`
- `/tools/image/png-to-webp`
- `/tools/image/image-to-base64`

## Project Structure

```text
src/
  app/
    layout.tsx
    page.tsx
    icon.svg
    tools/
      page.tsx
      text/
      security/
      image/
  components/
    tools/
      ToolsDirectory.tsx
      text/
        TextToolShell.tsx
        TextToolViews.tsx
      security/
        SecurityToolShell.tsx
        SecurityToolViews.tsx
      image/
        ImageToolShell.tsx
        ImageToolViews.tsx
  data/
    tools/
      catalog.ts

public/
  micro-tools-logo.svg
```

## Running Locally

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Features

- categorized homepage and tools directory
- full-card clickable routed tools
- custom `micro-tools` logo and app icon
- request form section for future tool ideas
- copy buttons on generated outputs
- browser-side image processing using file upload and canvas

## Notes

- image tools run client-side in the browser
- `JPG to PNG Converter` can optionally remove near-white backgrounds before export
- `PNG to WebP Converter` includes live quality-based output updates
- the request form uses `mailto:` and opens the visitor's email client

## Contact

- Marcel Aribal
- `devmarcel30@gmail.com`
