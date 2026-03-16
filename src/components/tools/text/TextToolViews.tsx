"use client";

import { useState } from "react";

const sampleText =
  "Micro-tools helps you clean text quickly.\nPaste content here and try the tool.";

const loremSource = [
  "lorem",
  "ipsum",
  "dolor",
  "sit",
  "amet",
  "consectetur",
  "adipiscing",
  "elit",
  "sed",
  "do",
  "eiusmod",
  "tempor",
  "incididunt",
  "ut",
  "labore",
  "et",
  "dolore",
  "magna",
  "aliqua",
  "enim",
  "minim",
  "veniam",
  "quis",
  "nostrud",
  "exercitation",
  "ullamco",
  "laboris",
  "nisi",
  "aliquip",
  "commodo",
  "consequat",
];

const randomWordBank = [
  "signal",
  "pixel",
  "branch",
  "silver",
  "module",
  "anchor",
  "river",
  "canvas",
  "rocket",
  "meadow",
  "ember",
  "matrix",
  "harbor",
  "cipher",
  "orbit",
  "lantern",
  "shadow",
  "violet",
  "fable",
  "compass",
];

export function WordCounterTool() {
  const [text, setText] = useState(sampleText);
  const trimmedText = text.trim();
  const words = trimmedText ? trimmedText.split(/\s+/).length : 0;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const sentences = trimmedText
    ? trimmedText.split(/[.!?]+/).filter(Boolean).length
    : 0;
  const paragraphs = trimmedText
    ? trimmedText.split(/\n\s*\n/).filter(Boolean).length
    : 0;
  const readingTime = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200));

  return (
    <ToolCard>
      <TwoColumn>
        <TextArea
          value={text}
          onChange={setText}
          placeholder="Paste text to count words..."
        />
        <MetricGrid>
          <Metric label="Words" value={words} />
          <Metric label="Characters" value={characters} />
          <Metric label="No Spaces" value={charactersNoSpaces} />
          <Metric label="Sentences" value={sentences} />
          <Metric label="Paragraphs" value={paragraphs} />
          <Metric label="Read Time" value={`${readingTime} min`} />
        </MetricGrid>
      </TwoColumn>
    </ToolCard>
  );
}

export function CharacterCounterTool() {
  const [text, setText] = useState(sampleText);
  const letters = (text.match(/[A-Za-z]/g) ?? []).length;
  const numbers = (text.match(/[0-9]/g) ?? []).length;
  const spaces = (text.match(/\s/g) ?? []).length;
  const symbols = text.length - letters - numbers - spaces;

  return (
    <ToolCard>
      <TwoColumn>
        <TextArea
          value={text}
          onChange={setText}
          placeholder="Paste text to count characters..."
        />
        <MetricGrid>
          <Metric label="All Characters" value={text.length} />
          <Metric label="Letters" value={letters} />
          <Metric label="Numbers" value={numbers} />
          <Metric label="Spaces" value={spaces} />
          <Metric label="Symbols" value={symbols} />
        </MetricGrid>
      </TwoColumn>
    </ToolCard>
  );
}

export function TextcaseConverterTool() {
  const [text, setText] = useState(sampleText);

  return (
    <ToolCard>
      <TwoColumn>
        <TextArea
          value={text}
          onChange={setText}
          placeholder="Paste text to convert case..."
        />
        <Stack>
          <OutputBlock label="UPPERCASE" value={text.toUpperCase()} />
          <OutputBlock label="lowercase" value={text.toLowerCase()} />
        </Stack>
      </TwoColumn>
    </ToolCard>
  );
}

export function RemoveExtraSpacesTool() {
  const [text, setText] = useState(
    "This   text     has too many     spaces.\n\nIt also     includes extra gaps."
  );

  const normalized = text
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .join("\n")
    .trim();

  return (
    <ToolCard>
      <TwoColumn>
        <TextArea
          value={text}
          onChange={setText}
          placeholder="Paste text with extra spacing..."
        />
        <Stack>
          <OutputBlock label="Cleaned Text" value={normalized} />
          <MetricGrid>
            <Metric label="Before" value={text.length} />
            <Metric label="After" value={normalized.length} />
          </MetricGrid>
        </Stack>
      </TwoColumn>
    </ToolCard>
  );
}

export function TextReverserTool() {
  const [text, setText] = useState(sampleText);

  const reversedCharacters = text.split("").reverse().join("");
  const reversedWords = text.trim()
    ? text.trim().split(/\s+/).reverse().join(" ")
    : "";
  const reversedLines = text.split("\n").reverse().join("\n");

  return (
    <ToolCard>
      <TwoColumn>
        <TextArea
          value={text}
          onChange={setText}
          placeholder="Paste text to reverse..."
        />
        <Stack>
          <OutputBlock label="Reverse Characters" value={reversedCharacters} />
          <OutputBlock label="Reverse Words" value={reversedWords} />
          <OutputBlock label="Reverse Lines" value={reversedLines} />
        </Stack>
      </TwoColumn>
    </ToolCard>
  );
}

export function RandomTextGeneratorTool() {
  const [paragraphs, setParagraphs] = useState(2);
  const [sentencesPerParagraph, setSentencesPerParagraph] = useState(3);
  const [generation, setGeneration] = useState(0);

  const text = Array.from({ length: paragraphs }, (_, paragraphIndex) =>
    Array.from({ length: sentencesPerParagraph }, (_, sentenceIndex) =>
      buildRandomSentence(paragraphIndex, sentenceIndex, generation)
    ).join(" ")
  ).join("\n\n");

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5">
          <RangeInput
            label="Paragraphs"
            min={1}
            max={6}
            value={paragraphs}
            onChange={setParagraphs}
          />
          <RangeInput
            label="Sentences per paragraph"
            min={1}
            max={6}
            value={sentencesPerParagraph}
            onChange={setSentencesPerParagraph}
          />
          <button
            type="button"
            onClick={() => setGeneration((value) => value + 1)}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-white"
          >
            Generate Again
          </button>
        </div>
        <OutputBlock label="Generated Text" value={text} />
      </div>
    </ToolCard>
  );
}

export function LoremIpsumGeneratorTool() {
  const [paragraphs, setParagraphs] = useState(3);
  const [sentencesPerParagraph, setSentencesPerParagraph] = useState(4);

  const text = Array.from({ length: paragraphs }, (_, paragraphIndex) =>
    Array.from({ length: sentencesPerParagraph }, (_, sentenceIndex) =>
      buildLoremSentence(paragraphIndex, sentenceIndex)
    ).join(" ")
  ).join("\n\n");

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5">
          <RangeInput
            label="Paragraphs"
            min={1}
            max={8}
            value={paragraphs}
            onChange={setParagraphs}
          />
          <RangeInput
            label="Sentences per paragraph"
            min={1}
            max={8}
            value={sentencesPerParagraph}
            onChange={setSentencesPerParagraph}
          />
        </div>
        <OutputBlock label="Lorem Ipsum" value={text} />
      </div>
    </ToolCard>
  );
}

export function JsonFormatterValidatorTool() {
  const [text, setText] = useState(
    '{\n  "site": "micro-tools",\n  "category": "text-tools"\n}'
  );

  let formatted = "";
  let error = "";

  try {
    formatted = JSON.stringify(JSON.parse(text), null, 2);
  } catch (issue) {
    error = issue instanceof Error ? issue.message : "Invalid JSON";
  }

  return (
    <ToolCard>
      <TwoColumn>
        <TextArea
          value={text}
          onChange={setText}
          placeholder="Paste JSON to format or validate..."
        />
        <Stack>
          <div
            className={`rounded-[1.5rem] border p-4 ${
              error
                ? "border-rose-200 bg-rose-50 text-rose-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-700"
            }`}
          >
            <p className="text-sm font-medium">
              {error ? "Validation Error" : "Valid JSON"}
            </p>
            <p className="mt-2 text-sm leading-6">
              {error || "Your JSON is valid and formatted below."}
            </p>
          </div>
          <OutputBlock label="Formatted JSON" value={formatted} />
        </Stack>
      </TwoColumn>
    </ToolCard>
  );
}

function buildRandomSentence(
  paragraphIndex: number,
  sentenceIndex: number,
  generation: number
) {
  let seed = generation * 97 + paragraphIndex * 17 + sentenceIndex * 31 + 11;
  const length = 8 + (seed % 6);

  const words = Array.from({ length }, () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return randomWordBank[seed % randomWordBank.length];
  });

  const sentence = words.join(" ");
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
}

function buildLoremSentence(paragraphIndex: number, sentenceIndex: number) {
  const length = 8 + ((paragraphIndex + sentenceIndex) % 7);
  const start = (paragraphIndex * 5 + sentenceIndex * 3) % loremSource.length;
  const words = Array.from({ length }, (_, index) => {
    return loremSource[(start + index) % loremSource.length];
  });

  const sentence = words.join(" ");
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
}

function ToolCard({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <article className="rounded-[2rem] border border-[var(--border)] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)] sm:p-8">
      {children}
    </article>
  );
}

function TwoColumn({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="grid gap-6 lg:grid-cols-2">{children}</div>;
}

function Stack({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="space-y-4">{children}</div>;
}

function TextArea({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="min-h-72 w-full rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] px-5 py-4 text-base leading-7 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(239,125,50,0.12)]"
    />
  );
}

function MetricGrid({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: number | string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-4">
      <p className="text-sm text-[var(--soft)]">{label}</p>
      <p className="mt-3 text-3xl font-semibold tracking-[-0.05em]">{value}</p>
    </div>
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
