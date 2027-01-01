"use client";

import React from "react";
import { Button } from "../ui/button";
import { deleteTrip } from "@/lib/actions/trip.actions";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

interface DeleteTripButtonProps {
  tripId: string;
  tripName: string;
}

const DeleteTripButton = ({ tripId, tripName }: DeleteTripButtonProps) => {
  const handleDeleteTrip = async () => {
    if (confirm("Are you sure?")) {
      if (await deleteTrip(tripId)) {
        toast.success("Your trip was successfully deleted.");
      } else {
        toast.error("We couldn't delete your trip. Please try again.");
      }
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="text-muted-foreground hover:bg-destructive hover:text-destructive-foreground"
      aria-label={`Delete ${tripName}`}
      onClick={handleDeleteTrip}
    >
      <Trash2 />
    </Button>
  );
};

export default DeleteTripButton;
