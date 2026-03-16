import ImageToolShell from "@/components/tools/image/ImageToolShell";
import { PngToWebpTool } from "@/components/tools/image/ImageToolViews";

export default function Page() {
  return (
    <ImageToolShell
      title="PNG to WebP Converter"
      description="Convert PNG images into WebP with adjustable quality settings."
    >
      <PngToWebpTool />
    </ImageToolShell>
  );
}
