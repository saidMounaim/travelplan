"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import CityAutocomplete from "../CityAutocomplete";
import { createTrip } from "@/lib/actions/trip.actions";
import { toast } from "sonner";
import {
  BUDGET_OPTIONS,
  MAX_TRIP_DAYS,
  TRAVEL_WITH_OPTIONS,
} from "@/lib/types";
import { useRouter } from "next/navigation";

const row =
  "grid gap-4 border-t border-foreground py-8 md:grid-cols-[1fr_1.6fr] md:items-center md:gap-10";
const question =
  "font-wide text-xl font-bold leading-tight tracking-tight md:text-2xl";

interface OptionGroupProps {
  name: string;
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

const OptionGroup = ({
  name,
  legend,
  options,
  value,
  onChange,
}: OptionGroupProps) => (
  <div role="radiogroup" aria-labelledby={`${name}-legend`} className={row}>
    <p id={`${name}-legend`} className={question}>
      {legend}
    </p>
    <div className="flex flex-wrap gap-3">
      {options.map((option) => (
        <label key={option} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
            className="peer sr-only"
          />
          <span className="flex h-14 items-center rounded-full border border-input bg-card px-6 text-lg font-medium transition-colors hover:border-primary hover:text-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">
            {option}
          </span>
        </label>
      ))}
    </div>
  </div>
);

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
    <form onSubmit={handleAddTrip}>
      <div className={row}>
        <Label htmlFor="destination" className={question}>
          Where do you want to go?
        </Label>
        <CityAutocomplete query={destination} setQuery={setDestination} />
      </div>
      <div className={row}>
        <Label htmlFor="days" className={question}>
          How many days?
        </Label>
        <Input
          id="days"
          type="number"
          placeholder={`1 to ${MAX_TRIP_DAYS}`}
          min="1"
          max={MAX_TRIP_DAYS}
          className="max-w-40"
          value={totalDays}
          onChange={(e) =>
            setTotalDays(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
      </div>
      <OptionGroup
        name="budget"
        legend="What is your budget?"
        options={BUDGET_OPTIONS}
        value={budget}
        onChange={setBudget}
      />
      <OptionGroup
        name="travelWith"
        legend="Who is coming?"
        options={TRAVEL_WITH_OPTIONS}
        value={travelWith}
        onChange={setTravelWith}
      />
      <div className="flex flex-col items-start gap-4 border-t border-foreground pt-8 md:flex-row md:items-center md:justify-end md:gap-8">
        <p role="status" className="text-muted-foreground">
          {loading && "This can take up to a minute. Keep this page open."}
        </p>
        <Button
          type="submit"
          size="lg"
          className="w-full md:w-auto"
          disabled={loading}
        >
          {loading && <Loader2 className="animate-spin" />}
          {loading ? "Planning your trip" : "Plan my trip"}
        </Button>
      </div>
    </form>
  );
};

export default CreateTripForm;
