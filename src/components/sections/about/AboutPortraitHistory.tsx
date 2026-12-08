import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfRise, lfSettle, lfSlide } from "@/components/kit/launchfolioReveal";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Social = { text: string; href: string };
type Paragraph = { lead: string; text?: string };

type AboutPortraitHistoryProps = {
  titleQuiet?: string;
  title: string;
  imageSrc: string;
  imageAlt?: string;
  name: string;
  role: string;
  socials?: Social[];
  paragraphs: Paragraph[];
  signatureSrc?: string;
  signatureAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const AboutPortraitHistory = ({
  titleQuiet,
  title,
  imageSrc,
  imageAlt,
  name,
  role,
  socials = [],
  paragraphs,
  signatureSrc,
  signatureAlt,
  ariaLabel,
  className,
}: AboutPortraitHistoryProps) => {
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const slide = (i: number) => lfSlide(i, reduce);
  const blur = (delay: number) => ({
    initial: reduce ? false : { opacity: 0.001, filter: "blur(5px)", y: 10 },
    whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: slow, ease, delay },
  });

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? [titleQuiet, title].filter(Boolean).join(" ")} className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        <LaunchfolioTwoTone
          quiet={titleQuiet}
          strong={title}
          className="max-w-[16em] text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)] [overflow-wrap:break-word]"
        />

        <div className="grid grid-cols-1 gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-12 lg:gap-x-[clamp(1.5rem,4vw,4rem)]">
          <div className="flex min-w-0 flex-col gap-[clamp(2rem,4vw,3rem)] lg:col-span-5">
            <div className="flex flex-col gap-4">
              <motion.div {...lfRise(0, reduce)} className="aspect-[9/10] w-full max-w-[16rem] overflow-hidden rounded-[var(--radius-image)] lg:max-w-[28rem]">
                <MotionMedia {...lfSettle(reduce)} src={imageSrc} alt={imageAlt ?? name} loading="lazy" decoding="async" className="size-full object-cover" />
              </motion.div>
              <div className="flex flex-col gap-1">
                <h3 className="text-[length:calc(var(--text-body-lg)*1.22)] leading-[1.3] tracking-[-0.03em] [overflow-wrap:break-word]">{name}</h3>
                <p className="text-[length:var(--text-small)] font-medium leading-[1.4] tracking-[-0.01em] text-muted-foreground">{role}</p>
              </div>
              {socials.length > 0 && (
                <ul className="flex flex-wrap gap-x-4 gap-y-2">
                  {socials.map((social, i) => (
                    <motion.li key={`${i}-${social.text}`} {...slide(i)}>
                      <a href={social.href} className="btn-link whitespace-nowrap underline decoration-border underline-offset-4 hover:decoration-current">
                        {social.text}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

          </div>

          <div className="flex min-w-0 flex-col gap-[clamp(1.5rem,2.6vw,2rem)] lg:col-span-7">
            {paragraphs.map((paragraph, i) => (
              <motion.p
                key={i}
                {...blur(Math.min(i, 4) * 0.1)}
                className="max-w-[34em] text-pretty text-[length:calc(var(--text-body-lg)*1.22)] leading-[1.4] tracking-[-0.03em] text-muted-foreground [overflow-wrap:break-word]"
              >
                <strong className="font-medium text-foreground">{paragraph.lead}</strong>
                {paragraph.text ? ` ${paragraph.text}` : null}
              </motion.p>
            ))}
            {signatureSrc && (
              <MotionMedia
                src={signatureSrc}
                alt={signatureAlt ?? `${name} signature`}
                loading="lazy"
                decoding="async"
                initial={reduce ? false : { opacity: 0.001, filter: "blur(5px)", y: 10 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: base, ease, delay: 0.4 }}
                className="h-[clamp(4rem,7vw,6rem)] w-auto max-w-[12rem] self-start object-contain rounded-xl overflow-hidden"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPortraitHistory;
