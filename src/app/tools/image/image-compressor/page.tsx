import ImageToolShell from "@/components/tools/image/ImageToolShell";
import { ImageCompressorTool } from "@/components/tools/image/ImageToolViews";

export default function Page() {
  return (
    <ImageToolShell
      title="Image Compressor"
      description="Compress uploaded images in the browser and download a smaller file."
    >
      <ImageCompressorTool />
    </ImageToolShell>
  );
}
