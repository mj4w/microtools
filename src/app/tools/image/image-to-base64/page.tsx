import ImageToolShell from "@/components/tools/image/ImageToolShell";
import { ImageToBase64Tool } from "@/components/tools/image/ImageToolViews";

export default function Page() {
  return (
    <ImageToolShell
      title="Image to Base64 Converter"
      description="Convert an uploaded image into a Base64 data URL and copy it instantly."
    >
      <ImageToBase64Tool />
    </ImageToolShell>
  );
}
