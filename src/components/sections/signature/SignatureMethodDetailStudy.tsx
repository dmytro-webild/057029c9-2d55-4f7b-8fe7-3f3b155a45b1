import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfSlide } from "@/components/kit/launchfolioReveal";
import Icon, { type IconName } from "@/components/kit/Icon";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type MethodStep = {
  step: string;
  title: string;
  lead: string;
  description: string;
  icon?: IconName;
  tag?: string;
};

type SignatureMethodDetailStudyProps = {
  titleQuiet?: string;
  title: string;
  subtitleLead?: string;
  subtitle?: string;
  steps: MethodStep[];
  rulesTitle?: string;
  rules?: { title: string; text: string }[];
  ariaLabel?: string;
  className?: string;
};

const SignatureMethodDetailStudy = ({
  titleQuiet = "Signature Method",
  title = "The Detail Study",
  subtitleLead = "Magnifying small details.",
  subtitle = "Our casting and creative direction process explores the productive tension between extreme conventionality and subtle deviation.",
  steps,
  rulesTitle = "Rules of Conventionality & Deviation",
  rules = [],
  ariaLabel,
  className,
}: SignatureMethodDetailStudyProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);

  const slide = (i: number) => lfSlide(i, reduce);

  return (
    <section
      ref={sectionRef}
      id="signature-method"
      data-section="signature-method"
      aria-label={ariaLabel ?? [titleQuiet, title].filter(Boolean).join(" ")}
      className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        {/* Header */}
        <div className="flex flex-col items-start gap-4 max-w-[42rem]">
          <LaunchfolioTwoTone
            quiet={titleQuiet}
            strong={title}
            className="text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] [overflow-wrap:break-word]"
          />
          {(subtitleLead || subtitle) && (
            <p className="text-[length:calc(var(--text-body-lg)*1.1)] leading-[1.4] text-muted-foreground [overflow-wrap:anywhere]">
              {subtitleLead && <strong className="font-semibold text-foreground">{subtitleLead} </strong>}
              {subtitle}
            </p>
          )}
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.5vw,2rem)] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((stepItem, i) => (
            <motion.div
              key={`${i}-${stepItem.step}`}
              {...slide(i)}
              className="kit-card group relative flex flex-col justify-between p-[clamp(1.25rem,2.2vw,1.75rem)] transition-all duration-300 hover:border-foreground/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-border/60">
                  <span className="text-[length:var(--text-label)] font-semibold tracking-wider text-muted-foreground">
                    {stepItem.step}
                  </span>
                  {stepItem.tag && (
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[length:var(--text-label)] font-semibold leading-[1.12] text-foreground">
                      {stepItem.tag}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  {stepItem.icon && (
                    <div className="mb-1.5 flex size-9 items-center justify-center rounded-full bg-secondary text-foreground">
                      <Icon name={stepItem.icon} className="size-4.5" strokeWidth={1.75} />
                    </div>
                  )}
                  <h3 className="text-[length:var(--text-h3)] font-medium leading-[1.15] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">
                    {stepItem.title}
                  </h3>
                  <p className="mt-1 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground [overflow-wrap:anywhere]">
                    <strong className="font-medium text-foreground">{stepItem.lead} </strong>
                    {stepItem.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rules for Conventionality & Deviation */}
        {rules.length > 0 && (
          <div className="kit-card p-[clamp(1.75rem,3.5vw,3rem)]">
            <h3 className="mb-[clamp(1.5rem,3vw,2.5rem)] text-[length:calc(var(--text-h3)*1.1)] font-medium leading-[1.15] tracking-[var(--heading-tracking)] text-foreground [overflow-wrap:anywhere]">
              {rulesTitle}
            </h3>
            <div className="grid grid-cols-1 gap-[clamp(1.5rem,3vw,2.5rem)] md:grid-cols-2">
              {rules.map((rule, idx) => (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0.001, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: slow, ease, delay: idx * 0.1 }}
                  className="flex flex-col gap-1.5 border-l-2 border-border pl-4 transition-colors duration-300 hover:border-foreground"
                >
                  <h4 className="text-[length:var(--text-body-lg)] font-medium leading-[1.3] tracking-[-0.02em] text-foreground [overflow-wrap:anywhere]">
                    {rule.title}
                  </h4>
                  <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground [overflow-wrap:anywhere]">
                    {rule.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SignatureMethodDetailStudy;
