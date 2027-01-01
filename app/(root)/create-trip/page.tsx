import CreateTripForm from "@/components/shared/forms/CreateTripForm";
import { getCurrentUser } from "@/lib/actions/user.actions";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Travel Planner | Create Trip",
};

// Also applies to the createTrip server action: generating a trip can take longer
// than the host's default limit.
export const maxDuration = 60;

const CreateTripPage = async () => {
  const currentUser = await getCurrentUser();
  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-24 pt-10 md:px-10 md:pt-16">
      {currentUser?.credit === 0 ? (
        <>
          <h1 className="font-wide text-[clamp(2.5rem,6.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.04em]">
            You are out of credit.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Each new trip uses one credit. The trips you already planned are
            still here.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link href="/my-trip">See my trips</Link>
          </Button>
        </>
      ) : (
        <>
          <h1 className="font-wide text-[clamp(2.5rem,6.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.04em]">
            Plan a trip
          </h1>
          <p className="mb-12 mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Answer four questions and AI writes the itinerary. Each trip uses one
            credit.
          </p>
          <CreateTripForm />
        </>
      )}
    </div>
  );
};

export default CreateTripPage;
