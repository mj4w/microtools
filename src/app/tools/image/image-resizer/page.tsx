import ImageToolShell from "@/components/tools/image/ImageToolShell";
import { ImageResizerTool } from "@/components/tools/image/ImageToolViews";

export default function Page() {
  return (
    <ImageToolShell
      title="Image Resizer"
      description="Resize uploaded images to exact dimensions and download the result."
    >
      <ImageResizerTool />
    </ImageToolShell>
  );
}
