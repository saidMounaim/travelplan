import { Trip } from "@prisma/client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";
import DeleteTripButton from "./DeleteTripButton";

const AllTrips = ({ trips }: { trips: Trip[] }) => {
  return (
    <ul className="border-t border-foreground">
      {trips.map((trip) => (
        <li key={trip.id} className="flex items-center gap-2 border-b">
          <Link
            href={`/trip/${trip.id}`}
            className="group flex min-w-0 flex-1 flex-col gap-1 py-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:flex-row md:items-center md:gap-8"
          >
            <span className="font-wide flex-1 text-xl font-bold leading-tight tracking-tight transition-colors group-hover:text-primary md:text-3xl">
              {trip.name}
            </span>
            <span className="text-muted-foreground md:w-40">{trip.budget}</span>
            <ArrowRight
              aria-hidden="true"
              className="hidden h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:text-primary md:block"
            />
          </Link>
          <DeleteTripButton tripId={trip.id} tripName={trip.name} />
        </li>
      ))}
    </ul>
  );
};

export default AllTrips;
