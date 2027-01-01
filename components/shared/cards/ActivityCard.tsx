import UnsplashImage from "../UnsplashImage";
import { Activities } from "@/lib/types";

const ActivityCard = ({ activity }: { activity: Activities }) => {
  return (
    <li className="grid gap-x-8 gap-y-2 py-6 first:pt-1 last:pb-0 sm:grid-cols-[7rem_1fr]">
      <p className="text-lg font-semibold tabular-nums">{activity.time}</p>
      <div className="flex flex-col gap-x-8 gap-y-4 md:flex-row md:justify-between">
        <div className="max-w-md">
          <h4 className="text-lg font-semibold">{activity.activity}</h4>
          <p className="mt-1 leading-relaxed text-muted-foreground">
            {activity.description}
          </p>
          {activity.duration && (
            <p className="mt-2 text-sm font-medium">{activity.duration}</p>
          )}
        </div>
        <UnsplashImage
          image={activity.image}
          alt={activity.activity}
          className="w-full shrink-0 md:w-64"
        />
      </div>
    </li>
  );
};

export default ActivityCard;
