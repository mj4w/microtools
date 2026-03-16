import TextToolShell from "@/components/tools/text/TextToolShell";
import { WordCounterTool } from "@/components/tools/text/TextToolViews";

export default function Page() {
  return (
    <TextToolShell
      title="Word Counter"
      description="Count words, characters, paragraphs, sentences, and estimated reading time."
    >
      <WordCounterTool />
    </TextToolShell>
  );
}
