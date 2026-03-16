import TextToolShell from "@/components/tools/text/TextToolShell";
import { TextcaseConverterTool } from "@/components/tools/text/TextToolViews";

export default function Page() {
  return (
    <TextToolShell
      title="Textcase Converter"
      description="Convert text between uppercase and lowercase from a dedicated tool page."
    >
      <TextcaseConverterTool />
    </TextToolShell>
  );
}
