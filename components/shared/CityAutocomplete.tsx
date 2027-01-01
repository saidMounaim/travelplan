"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface CityAutocompleteProps {
  query: string;
  setQuery: (query: string) => void;
}

const MIN_LENGTH = 2;
const DEBOUNCE = 250;
const LIST_ID = "destination-suggestions";

const CityAutocomplete = ({ query, setQuery }: CityAutocompleteProps) => {
  // null until the first answer. Older results stay visible while newer ones
  // load, so the list doesn't flicker on every keystroke.
  const [suggestions, setSuggestions] = useState<string[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(-1);
  // Only open while typing, so picking a suggestion doesn't search again.
  const [open, setOpen] = useState(false);
  const cache = useRef(new Map<string, string[]>());

  const search = query.trim().toLowerCase();

  useEffect(() => {
    if (!open || search.length < MIN_LENGTH) {
      return;
    }

    const show = (items: string[]) => {
      setSuggestions(items);
      setFailed(false);
      setActive(-1);
    };

    const cached = cache.current.get(search);
    if (cached) {
      show(cached);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(async () => {
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(search)}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Place search responded with status ${res.status}`);
        }
        const { items }: { items: string[] } = await res.json();
        cache.current.set(search, items);
        // Ignore responses for text the user has already changed.
        if (!controller.signal.aborted) {
          show(items);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Error fetching suggestions:", error);
          setSuggestions([]);
          setFailed(true);
        }
      }
    }, DEBOUNCE);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [search, open]);

  const handleChange = (value: string) => {
    setQuery(value);
    setActive(-1);
    const longEnough = value.trim().length >= MIN_LENGTH;
    setOpen(longEnough);
    if (!longEnough) {
      setSuggestions(null);
    }
  };

  const handleSelect = (title: string) => {
    setQuery(title);
    setOpen(false);
    setActive(-1);
    setSuggestions(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || !suggestions?.length) {
      return;
    }
    const count = suggestions.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((index) => (index + 1) % count);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((index) => (index <= 0 ? count - 1 : index - 1));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault(); // pick the place instead of submitting the form
      handleSelect(suggestions[active]);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  const visible = open && suggestions !== null;

  return (
    <div className="relative w-full">
      <Popover open={visible} onOpenChange={setOpen}>
        <PopoverAnchor asChild>
          <Input
            id="destination"
            placeholder="City, region or country"
            name="destination"
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={visible}
            aria-controls={LIST_ID}
            aria-activedescendant={
              visible && active >= 0 ? `${LIST_ID}-${active}` : undefined
            }
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </PopoverAnchor>
        <PopoverContent
          align="start"
          className="w-[--radix-popover-trigger-width] overflow-hidden rounded-2xl p-0"
          // Keep the focus in the input so the user can continue typing.
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          {suggestions?.length === 0 && (
            <p role="status" className="px-5 py-3 text-muted-foreground">
              {failed
                ? "Suggestions aren't available right now. You can still type your destination."
                : "No matching places. You can still use what you typed."}
            </p>
          )}
          <ul id={LIST_ID} role="listbox" aria-label="Places">
            {suggestions?.map((title, index) => {
              const [name, ...rest] = title.split(", ");
              return (
                <li
                  key={title}
                  id={`${LIST_ID}-${index}`}
                  role="option"
                  aria-selected={index === active}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 px-5 py-3",
                    index === active && "bg-accent"
                  )}
                  onMouseMove={() => setActive(index)}
                  // Keep the focus in the input.
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSelect(title)}
                >
                  <MapPin
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-primary"
                  />
                  <span className="min-w-0 truncate">
                    <span className="font-semibold">{name}</span>
                    {rest.length > 0 && (
                      <span className="text-muted-foreground">
                        , {rest.join(", ")}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="border-t px-5 py-2 text-xs text-muted-foreground">
            Places from{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener"
              className="underline"
            >
              OpenStreetMap
            </a>
          </p>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default CityAutocomplete;
