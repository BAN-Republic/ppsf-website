import type { Metadata } from "next";
import { EligibilityPoster } from "@/components/apply/eligibility-poster";
import { ApplySplit } from "@/components/apply/apply-split";
import { ProcessSteps } from "@/components/apply/process-steps";
import { StudentSuccess } from "@/components/apply/student-success";

export const metadata: Metadata = {
  title: "Apply — PPSF",
  description:
    "Apply for a Peter Pillai Memorial Scholarship Fund university scholarship — eligibility, the application form, and what happens after you apply.",
};

export default function ApplyPage() {
  return (
    <main>
      <EligibilityPoster />
      <ApplySplit />
      <ProcessSteps />
      <StudentSuccess />
    </main>
  );
}
