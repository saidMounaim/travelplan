"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, User, Users, Home, Briefcase } from "lucide-react";
import CityAutocomplete from "../CityAutocomplete";
import { createTrip } from "@/lib/actions/trip.actions";
import { toast } from "sonner";
import { BUDGET_OPTIONS, MAX_TRIP_DAYS } from "@/lib/types";
import { useRouter } from "next/navigation";

const CreateTripForm = () => {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [travelWith, setTravelWith] = useState("");
  const [totalDays, setTotalDays] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAddTrip = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!destination || !budget || !travelWith || !totalDays) {
        toast.error("Please fill in all fields correctly before submitting.");
        return;
      }

      const { tripId, error } = await createTrip({
        destination,
        totalDays,
        budget,
        travelWith,
      });

      if (!tripId) {
        toast.error(error);
        return;
      }

      toast.success("Trip added successfully!");
      router.push(`/trip/${tripId}`);
      router.refresh(); // update the credit count in the header
    } catch {
      toast.error("An unexpected error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleAddTrip} className="space-y-8">
      <div className="space-y-2">
        <Label htmlFor="destination">Where do you want to go?</Label>
        <CityAutocomplete query={destination} setQuery={setDestination} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="days">How many days?</Label>
        <Input
          id="days"
          type="number"
          placeholder="Number of days"
          min="1"
          max={MAX_TRIP_DAYS}
          className="border-orange-200 focus:ring-orange-500"
          value={totalDays}
          onChange={(e) =>
            setTotalDays(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
      </div>
      <div className="space-y-2">
        <Label>What is your budget?</Label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BUDGET_OPTIONS.map((option) => (
            <Card
              key={option}
              className={`cursor-pointer transition-colors ${
                budget === option
                  ? "border-orange-500 bg-orange-50"
                  : "border-orange-200 hover:border-orange-300"
              }`}
              onClick={() => setBudget(option)}
            >
              <CardContent className="flex items-center justify-center p-6">
                <div className="text-center">
                  {option === "Cheap" && (
                    <DollarSign className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                  )}
                  {option === "Moderate" && (
                    <div className="flex justify-center mb-2">
                      <DollarSign className="h-8 w-8 text-orange-500" />
                      <DollarSign className="h-8 w-8 text-orange-500" />
                    </div>
                  )}
                  {option === "Luxury" && (
                    <div className="flex justify-center mb-2">
                      <DollarSign className="h-8 w-8 text-orange-500" />
                      <DollarSign className="h-8 w-8 text-orange-500" />
                      <DollarSign className="h-8 w-8 text-orange-500" />
                    </div>
                  )}
                  <span className="font-medium">{option}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <Label>Who do you plan on traveling with on your next adventure?</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Just me", icon: User },
            { label: "A couple", icon: Users },
            { label: "Family", icon: Home },
            { label: "Friends", icon: Briefcase },
          ].map(({ label, icon: Icon }) => (
            <Card
              key={label}
              className={`cursor-pointer transition-colors ${
                travelWith === label
                  ? "border-orange-500 bg-orange-50"
                  : "border-orange-200 hover:border-orange-300"
              }`}
              onClick={() => setTravelWith(label)}
            >
              <CardContent className="flex items-center justify-center p-6">
                <div className="text-center">
                  <Icon className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                  <span className="font-medium">{label}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <Button
        type="submit"
        className="w-full bg-orange-500 text-white hover:bg-orange-600"
        disabled={loading}
      >
        {loading ? "Planning Your Adventure..." : "Plan My Trip"}
      </Button>
    </form>
  );
};

export default CreateTripForm;
