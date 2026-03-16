import TextToolShell from "@/components/tools/text/TextToolShell";
import { CharacterCounterTool } from "@/components/tools/text/TextToolViews";

export default function Page() {
  return (
    <TextToolShell
      title="Character Counter"
      description="Measure total characters, letters, numbers, spaces, and symbols in any text block."
    >
      <CharacterCounterTool />
    </TextToolShell>
  );
}
