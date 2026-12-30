import { AnimatedText } from "@/components/animations/AnimatedText";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  intro?: string;
  className?: string;
}

export function SectionHeading({ title, intro, className }: SectionHeadingProps) {
  return (
    <div className={className}>
      <h2 className="text-[clamp(1.875rem,3.6vw,3.125rem)] font-semibold leading-[1.35] ltr:leading-[1.15] ltr:tracking-tight">
        <AnimatedText text={title} />
      </h2>
      {intro && <p className={cn("mt-4 max-w-[52ch] text-lg text-muted")}>{intro}</p>}
    </div>
  );
}
