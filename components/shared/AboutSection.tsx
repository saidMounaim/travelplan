import Link from "next/link";
import { Button } from "../ui/button";
import Itinerary from "./Itinerary";
import { Days, MAX_TRIP_DAYS } from "@/lib/types";

const EXAMPLE_DAY: Days[] = [
  {
    title: "Castle, tiles and a sunset",
    activities: [
      {
        time: "09:00",
        activity: "São Jorge Castle",
        description: "Walk the ramparts before the crowds arrive.",
        duration: "2 hours",
      },
      {
        time: "12:30",
        activity: "Lunch in Alfama",
        description: "Grilled fish at a small tasca in the old quarter.",
        duration: "1 hour",
      },
      {
        time: "14:30",
        activity: "National Tile Museum",
        description: "Five centuries of azulejos inside a former convent.",
        duration: "1.5 hours",
      },
      {
        time: "19:00",
        activity: "Miradouro da Senhora do Monte",
        description: "Watch the sun go down from one of the city's highest viewpoints.",
        duration: "1 hour",
      },
    ],
  },
];

const Answer = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block whitespace-nowrap rounded-full bg-primary px-[0.4em] pb-[0.14em] pt-[0.1em] leading-none text-primary-foreground">
    {children}
  </span>
);

const AboutSection = () => {
  return (
    <>
      <section id="how-it-works" className="bg-card px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[85rem]">
          <h2 className="max-w-md text-lg leading-relaxed text-muted-foreground">
            You give four answers: where, how long, what budget and who&apos;s
            coming.
          </h2>
          <p className="font-wide mt-8 text-[clamp(2rem,6vw,5.25rem)] font-bold leading-[1.36] tracking-[-0.035em]">
            Take <Answer>a couple</Answer> to <Answer>Lisbon</Answer> for{" "}
            <Answer>3 days</Answer> on a <Answer>moderate</Answer> budget.
          </p>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[85rem]">
          <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-2 md:items-end">
            <h2 className="font-wide text-4xl font-bold leading-[1.05] tracking-[-0.035em] md:text-6xl">
              You get every day written out.
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground md:justify-self-end">
              Trips run up to {MAX_TRIP_DAYS} days. Each stop has a start time
              and a length, and hotels come with an address and a price. Here is
              an example day.
            </p>
          </div>
          <Itinerary days={EXAMPLE_DAY} />
        </div>
      </section>

      <section className="px-3 pb-3 md:px-5 md:pb-5">
        <div className="flex flex-col items-start gap-10 rounded-[2rem] bg-primary px-6 py-16 text-primary-foreground md:flex-row md:items-end md:justify-between md:rounded-[3rem] md:px-14 md:py-24">
          <h2 className="font-wide text-[clamp(3rem,9vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">
            Where to?
          </h2>
          <div className="max-w-xs">
            <p className="mb-5 text-lg leading-relaxed">
              New accounts start with one credit, enough to plan one trip.
            </p>
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 focus-visible:ring-white focus-visible:ring-offset-primary"
              asChild
            >
              <Link href="/create-trip">Plan a trip</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSection;
