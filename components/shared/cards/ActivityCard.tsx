import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import UnsplashImage from "../UnsplashImage";
import { Activities } from "@/lib/types";

const ActivityCard = ({ activity }: { activity: Activities }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          {activity.time} - {activity.activity}
        </CardTitle>
        <CardDescription>{activity.duration}</CardDescription>
      </CardHeader>
      <CardContent>
        <UnsplashImage image={activity.image} alt={activity.activity} />
        <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
      </CardContent>
    </Card>
  );
};

export default ActivityCard;
