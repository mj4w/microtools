import SecurityToolShell from "@/components/tools/security/SecurityToolShell";
import { Base64EncoderDecoderTool } from "@/components/tools/security/SecurityToolViews";

export default function Page() {
  return (
    <SecurityToolShell
      title="Base64 Encoder / Decoder"
      description="Encode plain text to Base64 and decode Base64 content back into readable text."
    >
      <Base64EncoderDecoderTool />
    </SecurityToolShell>
  );
}
