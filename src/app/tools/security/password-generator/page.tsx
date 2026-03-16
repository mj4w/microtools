import SecurityToolShell from "@/components/tools/security/SecurityToolShell";
import { PasswordGeneratorTool } from "@/components/tools/security/SecurityToolViews";

export default function Page() {
  return (
    <SecurityToolShell
      title="Password Generator"
      description="Generate passwords with configurable length, numbers, uppercase letters, and symbols."
    >
      <PasswordGeneratorTool />
    </SecurityToolShell>
  );
}
