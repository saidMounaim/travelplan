"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";

interface CityAutocompleteProps {
  query: string;
  setQuery: (query: string) => void;
}

interface Suggestion {
  id: string;
  title: string;
}

const CityAutocomplete = ({ query, setQuery }: CityAutocompleteProps) => {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  // Only open while typing, so picking a suggestion doesn't search again.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open || !query.trim()) {
      return;
    }

    const controller = new AbortController();
    setLoading(true);

    const timeoutId = setTimeout(async () => {
      let items: Suggestion[] = [];
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        items = data?.items ?? [];
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Error fetching suggestions:", error);
        }
      }
      // Ignore responses for text the user has already changed.
      if (!controller.signal.aborted) {
        setSuggestions(items);
        setLoading(false);
      }
    }, 300);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query, open]);

  const handleChange = (value: string) => {
    setQuery(value);
    setOpen(value.trim().length > 0);
  };

  const handleSelect = (suggestion: Suggestion) => {
    setQuery(suggestion.title);
    setOpen(false);
  };

  return (
    <div className="relative w-full">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverAnchor asChild>
          <Input
            id="destination"
            placeholder="Search for a location"
            name="destination"
            autoComplete="off"
            className="border-orange-200 focus:ring-orange-500"
            value={query}
            onChange={(e) => handleChange(e.target.value)}
          />
        </PopoverAnchor>
        <PopoverContent
          className="w-[--radix-popover-trigger-width] p-0 border-orange-200 focus:ring-orange-500"
          // Keep the focus in the input so the user can continue typing.
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <div className="max-h-60 overflow-y-auto">
            {loading && <p className="w-full p-3">Loading...</p>}
            {!loading && suggestions.length === 0 && (
              <p className="p-3">No results found</p>
            )}
            {!loading &&
              suggestions.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className="block w-full p-2 text-left hover:bg-gray-100"
                  onClick={() => handleSelect(item)}
                >
                  {item.title}
                </button>
              ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default CityAutocomplete;
