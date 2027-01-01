import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import UnsplashImage from "../UnsplashImage";
import { Hotels } from "@/lib/types";
import React from "react";

const HotelCard = ({ hotel }: { hotel: Hotels }) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{hotel.name}</CardTitle>
        <CardDescription>{hotel.price}</CardDescription>
      </CardHeader>
      <CardContent>
        <UnsplashImage
          image={hotel.image}
          alt="Example hotel room"
          label="Example photo"
        />
        <p className="text-sm text-gray-600 mb-2">{hotel.address}</p>
      </CardContent>
    </Card>
  );
};

export default HotelCard;
