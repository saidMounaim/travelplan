import React from "react";
import ActivityCard from "./cards/ActivityCard";
import { Days } from "@/lib/types";

const Itinerary = ({ days }: { days: Days[] }) => {
  return (
    <>
      {days.map((day, index) => (
        <section
          key={index}
          className="grid gap-x-10 border-t border-foreground py-8 lg:grid-cols-[18rem_1fr]"
        >
          <div className="mb-4 self-start lg:sticky lg:top-8 lg:mb-0">
            <h3 className="font-wide text-2xl font-bold leading-tight tracking-tight">
              <span className="block text-primary">Day {index + 1}</span>
              {day.title}
            </h3>
          </div>
          <ol className="divide-y">
            {day.activities.map((activity, actIndex) => (
              <ActivityCard key={actIndex} activity={activity} />
            ))}
          </ol>
        </section>
      ))}
    </>
  );
};

export default Itinerary;
