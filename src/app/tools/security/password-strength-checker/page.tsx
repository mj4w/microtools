import SecurityToolShell from "@/components/tools/security/SecurityToolShell";
import { PasswordStrengthCheckerTool } from "@/components/tools/security/SecurityToolViews";

export default function Page() {
  return (
    <SecurityToolShell
      title="Password Strength Checker"
      description="Check password strength, review basic quality checks, and spot weak patterns quickly."
    >
      <PasswordStrengthCheckerTool />
    </SecurityToolShell>
  );
}
