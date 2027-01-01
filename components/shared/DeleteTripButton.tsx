"use client";

import React from "react";
import { Button } from "../ui/button";
import { deleteTrip } from "@/lib/actions/trip.actions";
import { toast } from "sonner";

interface DeleteTripButtonProps {
  tripId: string;
}

const DeleteTripButton = ({ tripId }: DeleteTripButtonProps) => {
  const handleDeleteTrip = async (e: any) => {
    e.preventDefault();
    if (confirm("Are you sure?")) {
      if (await deleteTrip(tripId)) {
        toast.success("Your trip was successfully deleted.");
      } else {
        toast.error("We couldn't delete your trip. Please try again.");
      }
    }
  };

  return (
    <Button variant={"destructive"} onClick={handleDeleteTrip}>
      Delete Trip
    </Button>
  );
};

export default DeleteTripButton;
