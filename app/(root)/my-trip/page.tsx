import AllTrips from "@/components/shared/AllTrips";
import { Button } from "@/components/ui/button";
import { getMyTrips } from "@/lib/actions/trip.actions";
import Link from "next/link";
import React from "react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Travel Planner | My Trip",
};

const MyTripPage = async () => {
  const trips = await getMyTrips();
  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-24 pt-10 md:px-10 md:pt-16">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-wide text-[clamp(2.5rem,6.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.04em]">
          My trips
        </h1>
        {trips.length > 0 && (
          <Button size="lg" asChild>
            <Link href="/create-trip">Plan a trip</Link>
          </Button>
        )}
      </div>
      {trips.length === 0 ? (
        <div className="border-t border-foreground pt-8">
          <p className="mb-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            No trips yet. Once you plan one, it will be saved here.
          </p>
          <Button size="lg" asChild>
            <Link href="/create-trip">Plan a trip</Link>
          </Button>
        </div>
      ) : (
        <AllTrips trips={trips} />
      )}
    </div>
  );
};

export default MyTripPage;
