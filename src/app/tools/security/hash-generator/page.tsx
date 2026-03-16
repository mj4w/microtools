import SecurityToolShell from "@/components/tools/security/SecurityToolShell";
import { HashGeneratorTool } from "@/components/tools/security/SecurityToolViews";

export default function Page() {
  return (
    <SecurityToolShell
      title="Hash Generator"
      description="Generate MD5, SHA-1, SHA-256, SHA-384, or SHA-512 hashes from text input."
    >
      <HashGeneratorTool />
    </SecurityToolShell>
  );
}
