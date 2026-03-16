import TextToolShell from "@/components/tools/text/TextToolShell";
import { RandomTextGeneratorTool } from "@/components/tools/text/TextToolViews";

export default function Page() {
  return (
    <TextToolShell
      title="Random Text Generator"
      description="Generate random placeholder paragraphs for testing layouts, forms, and content blocks."
    >
      <RandomTextGeneratorTool />
    </TextToolShell>
  );
}
