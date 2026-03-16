import TextToolShell from "@/components/tools/text/TextToolShell";
import { JsonFormatterValidatorTool } from "@/components/tools/text/TextToolViews";

export default function Page() {
  return (
    <TextToolShell
      title="JSON Formatter / Validator"
      description="Validate JSON input, surface syntax errors, and format valid JSON for easier reading."
    >
      <JsonFormatterValidatorTool />
    </TextToolShell>
  );
}
