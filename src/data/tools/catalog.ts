export type ToolStatus = "live" | "planned";

export type ToolItem = {
  id: string;
  name: string;
  description: string;
  status: ToolStatus;
  href?: string;
};

export type ToolCategory = {
  id: string;
  name: string;
  description: string;
  href?: string;
  tools: ToolItem[];
};

export const toolCategories: ToolCategory[] = [
  {
    id: "text-tools",
    name: "Text Tools",
    description: "Writing, formatting, cleanup, and validation tools.",
    href: "/tools/text",
    tools: [
      {
        id: "word-counter",
        name: "Word Counter",
        description: "Count words, sentences, paragraphs, and reading time.",
        status: "live",
        href: "/tools/text/word-counter",
      },
      {
        id: "character-counter",
        name: "Character Counter",
        description: "Track characters, letters, numbers, spaces, and symbols.",
        status: "live",
        href: "/tools/text/character-counter",
      },
      {
        id: "textcase-converter",
        name: "Textcase Converter",
        description: "Convert text to uppercase or lowercase instantly.",
        status: "live",
        href: "/tools/text/textcase-converter",
      },
      {
        id: "remove-extra-spaces",
        name: "Remove Extra Spaces Tool",
        description: "Normalize repeated spacing and trim messy pasted text.",
        status: "live",
        href: "/tools/text/remove-extra-spaces",
      },
      {
        id: "text-reverser",
        name: "Text Reverser",
        description: "Reverse characters, words, or full lines.",
        status: "live",
        href: "/tools/text/text-reverser",
      },
      {
        id: "random-text-generator",
        name: "Random Text Generator",
        description: "Generate placeholder text blocks for quick testing.",
        status: "live",
        href: "/tools/text/random-text-generator",
      },
      {
        id: "lorem-ipsum-generator",
        name: "Lorem Ipsum Generator",
        description: "Create paragraphs of classic lorem ipsum filler text.",
        status: "live",
        href: "/tools/text/lorem-ipsum-generator",
      },
      {
        id: "json-formatter-validator",
        name: "JSON Formatter / Validator",
        description: "Format JSON cleanly and catch invalid syntax.",
        status: "live",
        href: "/tools/text/json-formatter-validator",
      },
    ],
  },
  {
    id: "security-tools",
    name: "Security Tools",
    description: "Generators, checkers, encoders, and security helpers.",
    href: "/tools/security",
    tools: [
      {
        id: "password-generator",
        name: "Password Generator",
        description: "Generate passwords with length and character controls.",
        status: "live",
        href: "/tools/security/password-generator",
      },
      {
        id: "password-strength-checker",
        name: "Password Strength Checker",
        description: "Estimate password strength and surface weak patterns.",
        status: "live",
        href: "/tools/security/password-strength-checker",
      },
      {
        id: "hash-generator",
        name: "Hash Generator (MD5 / SHA)",
        description: "Generate common hashes for testing and verification.",
        status: "live",
        href: "/tools/security/hash-generator",
      },
      {
        id: "base64-encoder-decoder",
        name: "Base64 Encoder / Decoder",
        description: "Encode or decode text content in one place.",
        status: "live",
        href: "/tools/security/base64-encoder-decoder",
      },
    ],
  },
  {
    id: "image-tools",
    name: "Image Tools",
    description: "Simple format conversion and image optimization utilities.",
    href: "/tools/image",
    tools: [
      {
        id: "image-compressor",
        name: "Image Compressor",
        description: "Reduce image file size for web uploads and sharing.",
        status: "live",
        href: "/tools/image/image-compressor",
      },
      {
        id: "image-resizer",
        name: "Image Resizer",
        description: "Resize images to exact dimensions quickly.",
        status: "live",
        href: "/tools/image/image-resizer",
      },
      {
        id: "jpg-to-png",
        name: "JPG to PNG Converter",
        description: "Convert JPG files into PNG format.",
        status: "live",
        href: "/tools/image/jpg-to-png",
      },
      {
        id: "png-to-webp",
        name: "PNG to WebP Converter",
        description: "Convert PNG images into lighter WebP files.",
        status: "live",
        href: "/tools/image/png-to-webp",
      },
      {
        id: "image-to-base64",
        name: "Image to Base64 Converter",
        description: "Transform image files into a Base64 string.",
        status: "live",
        href: "/tools/image/image-to-base64",
      },
    ],
  },
  {
    id: "web-and-developer-tools",
    name: "Web and Developer Tools",
    description: "Developer-focused converters, minifiers, and format helpers.",
    tools: [
      {
        id: "url-encoder-decoder",
        name: "URL Encoder / Decoder",
        description: "Encode or decode URLs safely for web usage.",
        status: "planned",
      },
      {
        id: "html-minifier",
        name: "HTML Minifier",
        description: "Compress HTML output by removing unnecessary spaces.",
        status: "planned",
      },
      {
        id: "css-minifier",
        name: "CSS Minifier",
        description: "Shrink CSS by removing whitespace and comments.",
        status: "planned",
      },
      {
        id: "javascript-minifier",
        name: "JavaScript Minifier",
        description: "Reduce JavaScript size for lightweight delivery.",
        status: "planned",
      },
      {
        id: "json-to-csv",
        name: "JSON to CSV Converter",
        description: "Convert JSON arrays into CSV output for export.",
        status: "planned",
      },
    ],
  },
  {
    id: "utility-tools",
    name: "Utility Tools",
    description: "Small helpers for IDs, numbers, colors, and codes.",
    tools: [
      {
        id: "random-number-generator",
        name: "Random Number Generator",
        description: "Generate random numbers in a custom range.",
        status: "planned",
      },
      {
        id: "random-color-generator",
        name: "Random Color Generator",
        description: "Create random hex colors for quick design work.",
        status: "planned",
      },
      {
        id: "uuid-generator",
        name: "UUID Generator",
        description: "Generate unique IDs for apps and testing.",
        status: "planned",
      },
      {
        id: "qr-code-generator",
        name: "QR Code Generator",
        description: "Turn text or links into scannable QR codes.",
        status: "planned",
      },
    ],
  },
  {
    id: "online-service-tools",
    name: "Online Service Tools",
    description: "Network-based helpers for lookup, conversion, and sharing.",
    tools: [
      {
        id: "currency-converter",
        name: "Currency Converter",
        description: "Convert between currencies using exchange rates.",
        status: "planned",
      },
      {
        id: "ip-address-lookup",
        name: "IP Address Lookup",
        description: "Inspect IP details and basic geolocation data.",
        status: "planned",
      },
      {
        id: "time-zone-converter",
        name: "Time Zone Converter",
        description: "Compare times across cities and time zones.",
        status: "planned",
      },
      {
        id: "url-shortener",
        name: "URL Shortener",
        description: "Create shorter shareable links.",
        status: "planned",
      },
    ],
  },
];

export const allTools = toolCategories.flatMap((category) =>
  category.tools.map((tool) => ({
    ...tool,
    categoryId: category.id,
    categoryName: category.name,
    categoryHref: category.href,
    searchText: `${category.name} ${tool.name} ${tool.description}`.toLowerCase(),
  }))
);

export const textToolsCategory = toolCategories.find(
  (category) => category.id === "text-tools"
);

export const securityToolsCategory = toolCategories.find(
  (category) => category.id === "security-tools"
);

export const imageToolsCategory = toolCategories.find(
  (category) => category.id === "image-tools"
);
