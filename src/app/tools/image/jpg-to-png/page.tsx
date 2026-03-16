import ImageToolShell from "@/components/tools/image/ImageToolShell";
import { JpgToPngTool } from "@/components/tools/image/ImageToolViews";

export default function Page() {
  return (
    <ImageToolShell
      title="JPG to PNG Converter"
      description="Convert JPG images into PNG format directly in the browser."
    >
      <JpgToPngTool />
    </ImageToolShell>
  );
}
