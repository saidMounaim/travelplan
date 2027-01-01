import Link from "next/link";
import { Button } from "../ui/button";
import HeroWindow from "./HeroWindow";
import styles from "./hero.module.css";

const LINES = Array.from({ length: 13 }, (_, i) => i);

const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <svg
        className={styles.lines}
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        fill="none"
        stroke="white"
        aria-hidden="true"
      >
        {LINES.map((i) => (
          <path
            key={i}
            d={`M-40 ${420 + i * 46} C 380 ${470 + i * 34}, 620 ${
              120 + i * 52
            }, 1480 ${-260 + i * 62}`}
            strokeWidth={1.4 + (i % 4) * 0.8}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className={styles.word}>
        <span aria-hidden="true" className="md:mr-[0.05em]">
          AW
        </span>
        <HeroWindow />
        <span aria-hidden="true" className="md:-ml-[0.02em]">
          AY
        </span>
      </div>

      <div
        className={`${styles.footer} mx-auto flex w-full max-w-[90rem] flex-col gap-6 px-5 pb-8 md:flex-row md:items-end md:gap-10 md:px-10 md:pb-10`}
      >
        <div className="max-w-md">
          <h1 className="font-wide text-2xl font-bold leading-tight tracking-tight md:text-3xl">
            Your days away, planned.
          </h1>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">
            Say where and for how long. AI writes the itinerary, hour by hour,
            and suggests hotels that fit your budget.
          </p>
        </div>
        <div
          className={`${styles.rule} mb-7 hidden h-px flex-1 bg-input md:block`}
        />
        <Button size="lg" asChild>
          <Link href="/create-trip">Plan a trip</Link>
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
