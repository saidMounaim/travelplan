export interface Activities {
  time: string;
  activity: string;
  image?: string;
  description?: string;
  duration?: string;
}

export interface Hotels {
  name: string;
  address: string;
  price: string;
  image: string;
}

export interface Days {
  title: string;
  activities: Activities[];
}

/** A trip from the AI, before photos are added. */
export interface GeneratedTrip {
  name: string;
  budget: string;
  days: {
    title: string;
    activities: (Omit<Activities, "image"> & { photoSearch: string })[];
  }[];
  hotels: Omit<Hotels, "image">[];
}

// Longer trips may not fit in the AI reply (see max_completion_tokens).
export const MAX_TRIP_DAYS = 10;
export const BUDGET_OPTIONS = ["Cheap", "Moderate", "Luxury"];
export const TRAVEL_WITH_OPTIONS = ["Just me", "A couple", "Family", "Friends"];

export interface CreateTripInput {
  destination: string;
  totalDays: number;
  budget: string;
  travelWith: string;
}

export type CreateTripResult =
  | { tripId: string; error?: undefined }
  | { error: string; tripId?: undefined };
