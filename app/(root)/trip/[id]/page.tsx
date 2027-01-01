import AllHotels from "@/components/shared/Hotels";
import Itinerary from "@/components/shared/Itinerary";
import SkeletonCard from "@/components/shared/SkeletonCard";
import { getTripById } from "@/lib/actions/trip.actions";
import { Days, Hotels } from "@/lib/types";
import { notFound } from "next/navigation";
import React, { Suspense } from "react";

import { Metadata } from "next";

interface pageParams {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: pageParams): Promise<Metadata> {
  const id = (await params).id;

  const tripData = await getTripById(id);

  return {
    title: `AI Travel Planner | ${tripData?.name ?? "Trip not found"}`,
  };
}

const TripDetailsPage = async ({ params }: pageParams) => {
  const id = (await params).id;

  const tripData = await getTripById(id);

  if (!tripData) {
    notFound();
  }

  const dayCount = tripData.days.length;

  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-24 pt-10 md:px-10 md:pt-16">
      <h1 className="max-w-5xl font-wide text-[clamp(2.5rem,6.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.04em]">
        {tripData.name}
      </h1>
      <p className="mb-16 mt-6 text-lg text-muted-foreground">
        {dayCount} {dayCount === 1 ? "day" : "days"}, budget: {tripData.budget}
      </p>

      <section aria-label="Itinerary" className="mb-20">
        <Suspense fallback={<SkeletonCard />}>
          <Itinerary days={tripData.days as Days[]} />
        </Suspense>
      </section>

      <section>
        <h2 className="font-wide mb-8 text-3xl font-bold tracking-tight md:text-5xl">
          Where to stay
        </h2>
        <Suspense fallback={<SkeletonCard />}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AllHotels hotels={tripData.hotels as Hotels[]} />
          </div>
        </Suspense>
      </section>
    </div>
  );
};

export default TripDetailsPage;
