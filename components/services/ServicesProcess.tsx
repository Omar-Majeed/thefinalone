import { PROCESS_STEPS } from "@/constants/process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepList } from "@/components/ui/StepList";

const STEPS = PROCESS_STEPS.map(({ title, summary, bullets }) => ({
  title,
  detail: summary,
  points: bullets,
}));

/** Same four stages as the home page, as numbered steps. */
export function ServicesProcess() {
  return (
    <section id="process" className="scroll-mt-16 bg-background-alt py-12 sm:py-20 lg:py-24">
      <div className="container">
        <SectionHeading title="A clear delivery rhythm from idea to launch">
          We keep the process visible, collaborative, and structured so you always
          know what is happening and what comes next.
        </SectionHeading>
        <StepList steps={STEPS} className="mt-8 lg:mt-14" />
      </div>
    </section>
  );
}
