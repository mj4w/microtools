import TextToolShell from "@/components/tools/text/TextToolShell";
import { TextReverserTool } from "@/components/tools/text/TextToolViews";

export default function Page() {
  return (
    <TextToolShell
      title="Text Reverser"
      description="Reverse characters, words, or lines with separate outputs for each format."
    >
      <TextReverserTool />
    </TextToolShell>
  );
}
