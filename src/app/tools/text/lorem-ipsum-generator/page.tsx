import TextToolShell from "@/components/tools/text/TextToolShell";
import { LoremIpsumGeneratorTool } from "@/components/tools/text/TextToolViews";

export default function Page() {
  return (
    <TextToolShell
      title="Lorem Ipsum Generator"
      description="Generate classic lorem ipsum paragraphs with adjustable paragraph and sentence counts."
    >
      <LoremIpsumGeneratorTool />
    </TextToolShell>
  );
}
