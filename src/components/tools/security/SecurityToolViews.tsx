"use client";

import { useEffect, useState } from "react";

export function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [generation, setGeneration] = useState(0);

  const password = buildPassword({
    generation,
    includeNumbers,
    includeSymbols,
    includeUppercase,
    length,
  });

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5">
          <RangeInput
            label="Length"
            min={8}
            max={40}
            value={length}
            onChange={setLength}
          />
          <Toggle
            label="Include uppercase letters"
            checked={includeUppercase}
            onChange={setIncludeUppercase}
          />
          <Toggle
            label="Include numbers"
            checked={includeNumbers}
            onChange={setIncludeNumbers}
          />
          <Toggle
            label="Include symbols"
            checked={includeSymbols}
            onChange={setIncludeSymbols}
          />
        </div>
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-white p-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-[var(--soft)]">Generated Password</p>
            <CopyButton value={password} />
          </div>
          <div className="mt-3 rounded-[1.25rem] bg-[var(--panel)] px-4 py-5 font-mono text-lg break-all">
            {password || "Enable at least one character set"}
          </div>
          <button
            type="button"
            onClick={() => setGeneration((value) => value + 1)}
            className="mt-4 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-[var(--panel)]"
          >
            Generate Again
          </button>
        </div>
      </div>
    </ToolCard>
  );
}

export function PasswordStrengthCheckerTool() {
  const [password, setPassword] = useState("MicroTools#2026");
  const analysis = analyzePassword(password);

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <label className="block">
            <span className="mb-3 block text-sm font-medium">Password</span>
            <input
              type="text"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter a password to check..."
              className="w-full rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] px-5 py-4 text-base outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(239,125,50,0.12)]"
            />
          </label>
        </div>
        <div className="space-y-4">
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-4">
            <p className="text-sm text-[var(--soft)]">Strength</p>
            <p className="mt-3 text-3xl font-semibold tracking-[-0.05em]">
              {analysis.label}
            </p>
            <div className="mt-4 h-3 rounded-full bg-white">
              <div
                className={`h-full rounded-full ${analysis.barClass}`}
                style={{ width: `${analysis.score}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-[var(--soft)]">
              Score: {analysis.score}/100
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-4">
            <p className="text-sm text-[var(--soft)]">Checklist</p>
            <ul className="mt-3 space-y-2 text-sm leading-6">
              {analysis.checks.map((check) => (
                <li key={check.label} className="flex items-start gap-2">
                  <span className={check.ok ? "text-emerald-600" : "text-amber-600"}>
                    {check.ok ? "OK" : "NO"}
                  </span>
                  <span>{check.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ToolCard>
  );
}

export function HashGeneratorTool() {
  const [text, setText] = useState("micro-tools");
  const [algorithm, setAlgorithm] = useState("SHA-256");
  const [hash, setHash] = useState("");

  useEffect(() => {
    let active = true;

    generateHash(text, algorithm).then((value) => {
      if (active) {
        setHash(value);
      }
    });

    return () => {
      active = false;
    };
  }, [algorithm, text]);

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5">
          <label className="block">
            <span className="mb-3 block text-sm font-medium">Algorithm</span>
            <select
              value={algorithm}
              onChange={(event) => setAlgorithm(event.target.value)}
              className="w-full rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] px-5 py-4 text-base outline-none transition focus:border-[var(--accent)]"
            >
              <option>MD5</option>
              <option>SHA-1</option>
              <option>SHA-256</option>
              <option>SHA-384</option>
              <option>SHA-512</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-3 block text-sm font-medium">Input</span>
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Enter text to hash..."
              className="min-h-56 w-full rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] px-5 py-4 text-base leading-7 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(239,125,50,0.12)]"
            />
          </label>
        </div>
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-white p-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-[var(--soft)]">Hash Output</p>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[var(--panel)] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--soft)]">
                {algorithm}
              </span>
              <CopyButton value={hash} />
            </div>
          </div>
          <div className="mt-3 min-h-56 rounded-[1.25rem] border border-[var(--border)] bg-[var(--panel)] px-4 py-5">
            <pre className="whitespace-pre-wrap break-all font-mono text-sm leading-7">
              {hash}
            </pre>
          </div>
        </div>
      </div>
    </ToolCard>
  );
}

export function Base64EncoderDecoderTool() {
  const [text, setText] = useState("micro-tools");

  const encoded = encodeBase64(text);
  const decoded = decodeBase64(text);

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <label className="block">
            <span className="mb-3 block text-sm font-medium">Input</span>
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Enter plain text or Base64 content..."
              className="min-h-72 w-full rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] px-5 py-4 text-base leading-7 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(239,125,50,0.12)]"
            />
          </label>
        </div>
        <div className="space-y-4">
          <OutputBlock label="Base64 Encoded" value={encoded} />
          <OutputBlock
            label="Base64 Decoded"
            value={decoded || "Input is not valid Base64."}
          />
        </div>
      </div>
    </ToolCard>
  );
}

function ToolCard({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <article className="rounded-[2rem] border border-[var(--border)] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)] sm:p-8">
      {children}
    </article>
  );
}

function OutputBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-[var(--soft)]">{label}</p>
        <CopyButton value={value} />
      </div>
      <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-base leading-7">
        {value}
      </pre>
    </div>
  );
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="rounded-full border border-[var(--border)] bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--soft)] transition hover:-translate-y-0.5 hover:text-[var(--foreground)]"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-[1rem] border border-[var(--border)] bg-white px-4 py-3">
      <span className="text-sm">{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 accent-[var(--accent)]"
      />
    </label>
  );
}

function RangeInput({
  label,
  min,
  max,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full"
      />
      <span className="mt-2 block text-sm text-[var(--soft)]">{value}</span>
    </label>
  );
}

function buildPassword({
  generation,
  includeNumbers,
  includeSymbols,
  includeUppercase,
  length,
}: {
  generation: number;
  includeNumbers: boolean;
  includeSymbols: boolean;
  includeUppercase: boolean;
  length: number;
}) {
  let charset = "abcdefghijklmnopqrstuvwxyz";
  if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (includeNumbers) charset += "0123456789";
  if (includeSymbols) charset += "!@#$%^&*()_+-=[]{}<>?";

  if (!charset) return "";

  let seed = generation + length * 97;
  if (includeUppercase) seed += 31;
  if (includeNumbers) seed += 53;
  if (includeSymbols) seed += 79;

  return Array.from({ length }, () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return charset[seed % charset.length];
  }).join("");
}

function analyzePassword(password: string) {
  const checks = [
    { label: "At least 12 characters", ok: password.length >= 12 },
    { label: "Contains uppercase letters", ok: /[A-Z]/.test(password) },
    { label: "Contains lowercase letters", ok: /[a-z]/.test(password) },
    { label: "Contains numbers", ok: /[0-9]/.test(password) },
    { label: "Contains symbols", ok: /[^A-Za-z0-9]/.test(password) },
    { label: "No repeated 3+ character runs", ok: !/(.)\1\1/.test(password) },
  ];

  let score = 0;
  for (const check of checks) {
    if (check.ok) score += 15;
  }

  if (password.length >= 16) score += 10;
  if (score > 100) score = 100;

  let label = "Weak";
  let barClass = "bg-rose-500";

  if (score >= 80) {
    label = "Strong";
    barClass = "bg-emerald-500";
  } else if (score >= 55) {
    label = "Moderate";
    barClass = "bg-amber-500";
  }

  return { label, score, barClass, checks };
}

async function generateHash(text: string, algorithm: string) {
  if (algorithm === "MD5") {
    return md5(text);
  }

  const encoded = new TextEncoder().encode(text);
  const buffer = await crypto.subtle.digest(algorithm, encoded);
  return Array.from(new Uint8Array(buffer))
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("");
}

function encodeBase64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

function decodeBase64(value: string) {
  try {
    const binary = atob(value);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return "";
  }
}

function md5(input: string) {
  const bytes = new TextEncoder().encode(input);
  const originalLengthBits = bytes.length * 8;
  const withPadding = Array.from(bytes);
  withPadding.push(0x80);

  while ((withPadding.length * 8) % 512 !== 448) {
    withPadding.push(0);
  }

  for (let index = 0; index < 8; index += 1) {
    withPadding.push((originalLengthBits >>> (8 * index)) & 0xff);
  }

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  const s = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4,
    11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6,
    10, 15, 21,
  ];

  const k = Array.from({ length: 64 }, (_, index) =>
    Math.floor(Math.abs(Math.sin(index + 1)) * 2 ** 32) >>> 0
  );

  for (let i = 0; i < withPadding.length; i += 64) {
    const chunk = withPadding.slice(i, i + 64);
    const m = Array.from({ length: 16 }, (_, index) => {
      const offset = index * 4;
      return (
        chunk[offset] |
        (chunk[offset + 1] << 8) |
        (chunk[offset + 2] << 16) |
        (chunk[offset + 3] << 24)
      ) >>> 0;
    });

    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;

    for (let j = 0; j < 64; j += 1) {
      let f = 0;
      let g = 0;

      if (j < 16) {
        f = (b & c) | (~b & d);
        g = j;
      } else if (j < 32) {
        f = (d & b) | (~d & c);
        g = (5 * j + 1) % 16;
      } else if (j < 48) {
        f = b ^ c ^ d;
        g = (3 * j + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * j) % 16;
      }

      const temp = d;
      d = c;
      c = b;
      b = addUnsigned(
        b,
        leftRotate(addUnsigned(addUnsigned(a, f), addUnsigned(k[j], m[g])), s[j])
      );
      a = temp;
    }

    a0 = addUnsigned(a0, a);
    b0 = addUnsigned(b0, b);
    c0 = addUnsigned(c0, c);
    d0 = addUnsigned(d0, d);
  }

  return [a0, b0, c0, d0].map(toHexLE).join("");
}

function leftRotate(value: number, shift: number) {
  return ((value << shift) | (value >>> (32 - shift))) >>> 0;
}

function addUnsigned(x: number, y: number) {
  return (x + y) >>> 0;
}

function toHexLE(value: number) {
  return [value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff]
    .map((part) => part.toString(16).padStart(2, "0"))
    .join("");
}
