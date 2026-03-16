import TextToolShell from "@/components/tools/text/TextToolShell";
import { RemoveExtraSpacesTool } from "@/components/tools/text/TextToolViews";

export default function Page() {
  return (
    <TextToolShell
      title="Remove Extra Spaces Tool"
      description="Clean repeated spaces and normalize pasted text into a readable form."
    >
      <RemoveExtraSpacesTool />
    </TextToolShell>
  );
}
