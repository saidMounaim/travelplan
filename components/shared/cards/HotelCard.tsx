import UnsplashImage from "../UnsplashImage";
import { Hotels } from "@/lib/types";
import React from "react";

const HotelCard = ({ hotel }: { hotel: Hotels }) => {
  return (
    <article className="flex flex-col gap-4 rounded-3xl bg-card p-4">
      <UnsplashImage
        image={hotel.image}
        alt="Example hotel room"
        label="Example photo"
      />
      <div className="flex flex-1 flex-col px-2 pb-2">
        <h3 className="text-xl font-semibold leading-snug">{hotel.name}</h3>
        <p className="mt-1 leading-relaxed text-muted-foreground">
          {hotel.address}
        </p>
        <p className="mt-auto pt-4 font-semibold">{hotel.price}</p>
      </div>
    </article>
  );
};

export default HotelCard;
