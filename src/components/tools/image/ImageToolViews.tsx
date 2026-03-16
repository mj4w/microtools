"use client";

import NextImage from "next/image";
import { useEffect, useState } from "react";

type LoadedImage = {
  dataUrl: string;
  fileName: string;
  mimeType: string;
  width: number;
  height: number;
  size: number;
};

type ProcessedImage = {
  url: string;
  fileName: string;
  mimeType: string;
  width: number;
  height: number;
  size: number;
};

export function ImageCompressorTool() {
  const [source, setSource] = useState<LoadedImage | null>(null);
  const [quality, setQuality] = useState(70);
  const [processed, setProcessed] = useState<ProcessedImage | null>(null);

  useEffect(() => {
    if (!source) return;

    let active = true;
    let currentUrl: string | null = null;

    processImage({
      source,
      mimeType: chooseCompressMimeType(source.mimeType),
      quality: quality / 100,
    }).then((result) => {
      if (!active) {
        URL.revokeObjectURL(result.url);
        return;
      }

      currentUrl = result.url;
      setProcessed(result);
    });

    return () => {
      active = false;
      if (currentUrl) URL.revokeObjectURL(currentUrl);
    };
  }, [quality, source]);

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5">
          <Uploader
            accept="image/*"
            help="Upload JPG, PNG, or WebP to compress it in the browser."
            onSelect={(image) => {
              setSource(image);
              setProcessed(null);
            }}
          />
          <RangeInput
            label="Compression quality"
            min={20}
            max={95}
            value={quality}
            onChange={setQuality}
            suffix="%"
          />
          <StatsList
            items={[
              { label: "Original size", value: formatBytes(source?.size ?? 0) },
              { label: "Compressed size", value: formatBytes(processed?.size ?? 0) },
              {
                label: "Saved",
                value:
                  source && processed
                    ? `${Math.max(
                        0,
                        Math.round(((source.size - processed.size) / source.size) * 100)
                      )}%`
                    : "0%",
              },
            ]}
          />
        </div>
        <PreviewPanel
          source={source}
          processed={source ? processed : null}
          emptyText="Upload an image to see the compressed result."
        />
      </div>
    </ToolCard>
  );
}

export function ImageResizerTool() {
  const [source, setSource] = useState<LoadedImage | null>(null);
  const [width, setWidth] = useState(1200);
  const [height, setHeight] = useState(800);
  const [keepRatio, setKeepRatio] = useState(true);
  const [processed, setProcessed] = useState<ProcessedImage | null>(null);

  useEffect(() => {
    if (!source) return;

    const nextWidth = width;
    let nextHeight = height;

    if (keepRatio) {
      nextHeight = Math.max(1, Math.round((nextWidth / source.width) * source.height));
    }

    let active = true;
    let currentUrl: string | null = null;

    processImage({
      source,
      mimeType: source.mimeType,
      width: nextWidth,
      height: nextHeight,
      quality: 0.92,
    }).then((result) => {
      if (!active) {
        URL.revokeObjectURL(result.url);
        return;
      }

      currentUrl = result.url;
      setProcessed(result);
    });

    return () => {
      active = false;
      if (currentUrl) URL.revokeObjectURL(currentUrl);
    };
  }, [height, keepRatio, source, width]);

  function handleWidth(value: number) {
    setWidth(value);
    if (source && keepRatio) {
      setHeight(Math.max(1, Math.round((value / source.width) * source.height)));
    }
  }

  function handleHeight(value: number) {
    setHeight(value);
    if (source && keepRatio) {
      setWidth(Math.max(1, Math.round((value / source.height) * source.width)));
    }
  }

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5">
          <Uploader
            accept="image/*"
            help="Upload an image to resize it to exact dimensions."
            onSelect={(image) => {
              setProcessed(null);
              setSource(image);
              setWidth(image?.width ?? 1200);
              setHeight(image?.height ?? 800);
            }}
          />
          <NumberInput label="Width" value={width} onChange={handleWidth} />
          <NumberInput label="Height" value={height} onChange={handleHeight} />
          <Toggle
            label="Keep aspect ratio"
            checked={keepRatio}
            onChange={setKeepRatio}
          />
        </div>
        <ResizerPreviewPanel
          source={source}
          processed={source ? processed : null}
          targetWidth={width}
          targetHeight={height}
          emptyText="Upload an image to generate a resized version."
        />
      </div>
    </ToolCard>
  );
}

export function JpgToPngTool() {
  const [source, setSource] = useState<LoadedImage | null>(null);
  const [processed, setProcessed] = useState<ProcessedImage | null>(null);
  const [removeWhiteBackground, setRemoveWhiteBackground] = useState(false);
  const [whiteThreshold, setWhiteThreshold] = useState(245);

  useEffect(() => {
    if (!source) return;

    let active = true;
    let currentUrl: string | null = null;

    processImage({
      source,
      mimeType: "image/png",
      fileName: replaceExtension(source.fileName, "png"),
      removeWhiteBackground,
      whiteThreshold,
    }).then((result) => {
      if (!active) {
        URL.revokeObjectURL(result.url);
        return;
      }

      currentUrl = result.url;
      setProcessed(result);
    });

    return () => {
      active = false;
      if (currentUrl) URL.revokeObjectURL(currentUrl);
    };
  }, [removeWhiteBackground, source, whiteThreshold]);

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5">
          <Uploader
            accept="image/jpeg"
            help="Upload a JPG or JPEG file to convert it into PNG. JPG does not contain transparency unless you explicitly remove the background."
            onSelect={(image) => {
              setSource(image);
              setProcessed(null);
            }}
          />
          <Toggle
            label="Remove white background"
            checked={removeWhiteBackground}
            onChange={setRemoveWhiteBackground}
          />
          {removeWhiteBackground ? (
            <RangeInput
              label="White detection threshold"
              min={200}
              max={255}
              value={whiteThreshold}
              onChange={setWhiteThreshold}
            />
          ) : null}
        </div>
        <PreviewPanel
          source={source}
          processed={source ? processed : null}
          emptyText="Upload a JPG image to convert it into PNG. Enable white background removal if you want transparent output."
        />
      </div>
    </ToolCard>
  );
}

export function PngToWebpTool() {
  const [source, setSource] = useState<LoadedImage | null>(null);
  const [quality, setQuality] = useState(82);
  const [processed, setProcessed] = useState<ProcessedImage | null>(null);

  useEffect(() => {
    if (!source) return;

    let active = true;
    let currentUrl: string | null = null;

    processImage({
      source,
      mimeType: "image/webp",
      quality: quality / 100,
      fileName: replaceExtension(source.fileName, "webp"),
    }).then((result) => {
      if (!active) {
        URL.revokeObjectURL(result.url);
        return;
      }

      currentUrl = result.url;
      setProcessed(result);
    });

    return () => {
      active = false;
      if (currentUrl) URL.revokeObjectURL(currentUrl);
    };
  }, [quality, source]);

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5">
          <Uploader
            accept="image/png"
            help="Upload a PNG file to convert it into WebP."
            onSelect={(image) => {
              setSource(image);
              setProcessed(null);
            }}
          />
          <RangeInput
            label="WebP quality"
            min={40}
            max={95}
            value={quality}
            onChange={setQuality}
            suffix="%"
          />
          <StatsList
            items={[
              { label: "Original size", value: formatBytes(source?.size ?? 0) },
              { label: "WebP size", value: formatBytes(processed?.size ?? 0) },
              {
                label: "Size change",
                value:
                  source && processed
                    ? `${Math.max(
                        0,
                        Math.round(((source.size - processed.size) / source.size) * 100)
                      )}%`
                    : "0%",
              },
            ]}
          />
        </div>
        <WebpPreviewPanel
          source={source}
          processed={source ? processed : null}
          quality={quality}
          emptyText="Upload a PNG image to convert it into WebP."
        />
      </div>
    </ToolCard>
  );
}

export function ImageToBase64Tool() {
  const [source, setSource] = useState<LoadedImage | null>(null);

  return (
    <ToolCard>
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-5">
          <Uploader
            accept="image/*"
            help="Upload an image to generate a Base64 data URL."
            onSelect={setSource}
          />
        </div>
        <OutputBlock
          label="Base64 Output"
          value={source?.dataUrl ?? "Upload an image to generate its Base64 string."}
        />
      </div>
    </ToolCard>
  );
}

async function loadImageFile(file: File): Promise<LoadedImage> {
  const dataUrl = await readFileAsDataUrl(file);
  const image = await createImage(dataUrl);

  return {
    dataUrl,
    fileName: file.name,
    mimeType: file.type || "image/png",
    width: image.naturalWidth,
    height: image.naturalHeight,
    size: file.size,
  };
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Unable to read file"));
    reader.readAsDataURL(file);
  });
}

function createImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Unable to load image"));
    image.src = src;
  });
}

async function processImage({
  source,
  mimeType,
  width,
  height,
  quality,
  fileName,
  removeWhiteBackground,
  whiteThreshold,
}: {
  source: LoadedImage;
  mimeType: string;
  width?: number;
  height?: number;
  quality?: number;
  fileName?: string;
  removeWhiteBackground?: boolean;
  whiteThreshold?: number;
}): Promise<ProcessedImage> {
  const image = await createImage(source.dataUrl);
  const canvas = document.createElement("canvas");
  canvas.width = width ?? source.width;
  canvas.height = height ?? source.height;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Canvas is not available");
  }

  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  if (removeWhiteBackground) {
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const threshold = whiteThreshold ?? 245;

    for (let index = 0; index < imageData.data.length; index += 4) {
      const red = imageData.data[index];
      const green = imageData.data[index + 1];
      const blue = imageData.data[index + 2];

      if (red >= threshold && green >= threshold && blue >= threshold) {
        imageData.data[index + 3] = 0;
      }
    }

    context.putImageData(imageData, 0, 0);
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (nextBlob) => {
        if (!nextBlob) {
          reject(new Error("Unable to export image"));
          return;
        }
        resolve(nextBlob);
      },
      mimeType,
      quality
    );
  });

  return {
    url: URL.createObjectURL(blob),
    fileName:
      fileName ??
      replaceExtension(source.fileName, extensionFromMime(mimeType)),
    mimeType,
    width: canvas.width,
    height: canvas.height,
    size: blob.size,
  };
}

function chooseCompressMimeType(mimeType: string) {
  if (mimeType === "image/png") return "image/webp";
  if (mimeType === "image/webp") return "image/webp";
  return "image/jpeg";
}

function extensionFromMime(mimeType: string) {
  if (mimeType === "image/png") return "png";
  if (mimeType === "image/webp") return "webp";
  return "jpg";
}

function replaceExtension(fileName: string, nextExtension: string) {
  return fileName.replace(/\.[^.]+$/, `.${nextExtension}`);
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function ToolCard({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <article className="rounded-[2rem] border border-[var(--border)] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)] sm:p-8">
      {children}
    </article>
  );
}

function Uploader({
  accept,
  help,
  onSelect,
}: {
  accept: string;
  help: string;
  onSelect: (image: LoadedImage | null) => void;
}) {
  async function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      onSelect(null);
      return;
    }

    const image = await loadImageFile(file);
    onSelect(image);
  }

  return (
    <label className="block">
      <span className="mb-3 block text-sm font-medium">Upload image</span>
      <div className="rounded-[1.5rem] border-2 border-dashed border-[var(--border)] bg-white px-5 py-8 text-center transition hover:border-[var(--accent)] hover:bg-[var(--panel)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface)] text-xl">
          +
        </div>
        <p className="mt-4 text-base font-medium">Choose an image file</p>
        <p className="mt-2 text-sm leading-6 text-[var(--soft)]">{help}</p>
        <p className="mt-4 inline-flex rounded-full border border-[var(--border)] bg-[var(--panel)] px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[var(--soft)]">
          Browse files
        </p>
      </div>
      <input
        type="file"
        accept={accept}
        onChange={handleChange}
        className="sr-only"
      />
    </label>
  );
}

function PreviewPanel({
  source,
  processed,
  emptyText,
}: {
  source: LoadedImage | null;
  processed: ProcessedImage | null;
  emptyText: string;
}) {
  return (
    <div className="grid gap-4">
      <div className="rounded-[1.5rem] border border-[var(--border)] bg-white p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-[var(--soft)]">Preview</p>
          {processed ? (
            <a
              href={processed.url}
              download={processed.fileName}
              className="rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--soft)] transition hover:-translate-y-0.5 hover:text-[var(--foreground)]"
            >
              Download
            </a>
          ) : null}
        </div>
        {processed ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <PreviewImage title="Original" src={source?.dataUrl ?? ""} />
            <PreviewImage title="Output" src={processed.url} />
          </div>
        ) : (
          <div className="mt-4 rounded-[1.25rem] border border-dashed border-[var(--border)] bg-[var(--panel)] px-4 py-10 text-center text-sm leading-6 text-[var(--soft)]">
            {emptyText}
          </div>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Metric label="Output width" value={`${processed?.width ?? 0}px`} />
        <Metric label="Output height" value={`${processed?.height ?? 0}px`} />
        <Metric label="Output format" value={processed?.mimeType ?? "-"} />
        <Metric label="Output size" value={formatBytes(processed?.size ?? 0)} />
      </div>
    </div>
  );
}

function ResizerPreviewPanel({
  source,
  processed,
  targetWidth,
  targetHeight,
  emptyText,
}: {
  source: LoadedImage | null;
  processed: ProcessedImage | null;
  targetWidth: number;
  targetHeight: number;
  emptyText: string;
}) {
  const previewScale =
    targetWidth > 0 && targetHeight > 0
      ? Math.min(1, 260 / Math.max(targetWidth, targetHeight))
      : 1;

  const frameWidth = Math.max(72, Math.round(targetWidth * previewScale));
  const frameHeight = Math.max(72, Math.round(targetHeight * previewScale));

  return (
    <div className="grid gap-4">
      <div className="rounded-[1.5rem] border border-[var(--border)] bg-white p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-[var(--soft)]">Live resize preview</p>
          {processed ? (
            <a
              href={processed.url}
              download={processed.fileName}
              className="rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--soft)] transition hover:-translate-y-0.5 hover:text-[var(--foreground)]"
            >
              Download
            </a>
          ) : null}
        </div>
        {processed ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <PreviewImage title="Original" src={source?.dataUrl ?? ""} />
            <div className="rounded-[1.25rem] border border-[var(--border)] bg-[var(--panel)] p-3">
              <p className="text-sm text-[var(--soft)]">Resized output</p>
              <div className="mt-3 flex h-56 items-center justify-center rounded-[1rem] bg-white">
                <div
                  className="overflow-hidden rounded-[0.85rem] border border-[var(--border)] bg-white shadow-[0_8px_20px_rgba(15,23,42,0.08)] transition-all duration-200"
                  style={{ width: frameWidth, height: frameHeight }}
                >
                  <NextImage
                    src={processed.url}
                    alt="Resized output"
                    width={targetWidth || processed.width}
                    height={targetHeight || processed.height}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--soft)]">
                Preview frame updates as you change width and height.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-[1.25rem] border border-dashed border-[var(--border)] bg-[var(--panel)] px-4 py-10 text-center text-sm leading-6 text-[var(--soft)]">
            {emptyText}
          </div>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Metric label="Target width" value={`${targetWidth || 0}px`} />
        <Metric label="Target height" value={`${targetHeight || 0}px`} />
        <Metric label="Output format" value={processed?.mimeType ?? "-"} />
        <Metric label="Output size" value={formatBytes(processed?.size ?? 0)} />
      </div>
    </div>
  );
}

function WebpPreviewPanel({
  source,
  processed,
  quality,
  emptyText,
}: {
  source: LoadedImage | null;
  processed: ProcessedImage | null;
  quality: number;
  emptyText: string;
}) {
  return (
    <div className="grid gap-4">
      <div className="rounded-[1.5rem] border border-[var(--border)] bg-white p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--soft)]">Live WebP preview</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Quality {quality}%
            </p>
          </div>
          {processed ? (
            <a
              href={processed.url}
              download={processed.fileName}
              className="rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--soft)] transition hover:-translate-y-0.5 hover:text-[var(--foreground)]"
            >
              Download
            </a>
          ) : null}
        </div>
        <div className="mt-4 h-2 rounded-full bg-[var(--panel)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-200"
            style={{ width: `${quality}%` }}
          />
        </div>
        {processed ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <PreviewImage title="Original PNG" src={source?.dataUrl ?? ""} />
            <div className="rounded-[1.25rem] border border-[var(--border)] bg-[var(--panel)] p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-[var(--soft)]">WebP output</p>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[var(--soft)]">
                  {quality}%
                </span>
              </div>
              <div className="mt-3 overflow-hidden rounded-[1rem] bg-white">
                <NextImage
                  src={processed.url}
                  alt="WebP output"
                  width={800}
                  height={600}
                  unoptimized
                  className="h-56 w-full object-contain transition-all duration-200"
                />
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--soft)]">
                The output updates as you move the quality slider, along with the final file size.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-[1.25rem] border border-dashed border-[var(--border)] bg-[var(--panel)] px-4 py-10 text-center text-sm leading-6 text-[var(--soft)]">
            {emptyText}
          </div>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Metric label="Output width" value={`${processed?.width ?? 0}px`} />
        <Metric label="Output height" value={`${processed?.height ?? 0}px`} />
        <Metric label="Output format" value={processed?.mimeType ?? "-"} />
        <Metric label="Output size" value={formatBytes(processed?.size ?? 0)} />
      </div>
    </div>
  );
}

function PreviewImage({ title, src }: { title: string; src: string }) {
  return (
    <div className="rounded-[1.25rem] border border-[var(--border)] bg-[var(--panel)] p-3">
      <p className="text-sm text-[var(--soft)]">{title}</p>
      <NextImage
        src={src}
        alt={title}
        width={800}
        height={600}
        unoptimized
        className="mt-3 h-56 w-full rounded-[1rem] object-contain bg-white"
      />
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
      <pre className="mt-3 max-h-[28rem] overflow-auto whitespace-pre-wrap break-all font-mono text-sm leading-7">
        {value}
      </pre>
    </div>
  );
}

function StatsList({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <div className="rounded-[1.25rem] border border-[var(--border)] bg-white p-4">
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4">
            <span className="text-sm text-[var(--soft)]">{item.label}</span>
            <span className="text-sm font-medium">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel)] p-4">
      <p className="text-sm text-[var(--soft)]">{label}</p>
      <p className="mt-3 text-base font-semibold break-all">{value}</p>
    </div>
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
  suffix = "",
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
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
      <span className="mt-2 block text-sm text-[var(--soft)]">
        {value}
        {suffix}
      </span>
    </label>
  );
}

function NumberInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      <input
        type="number"
        min="1"
        value={value}
        onChange={(event) => onChange(Math.max(1, Number(event.target.value) || 1))}
        className="w-full rounded-[1rem] border border-[var(--border)] bg-white px-4 py-3 text-sm"
      />
    </label>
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
