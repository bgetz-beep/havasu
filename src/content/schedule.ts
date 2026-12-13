import type { ScheduleDay } from "@/lib/types";
import { PERFORMANCES } from "@/lib/config";

// Arizona is MST year-round (UTC-7, no DST).
// 7:00 PM MST = 02:00 UTC next day; 3:00 PM MST = 22:00 UTC same day.
export const SCHEDULE: { heading: string; lede: string; days: ScheduleDay[] } = {
  heading: "Schedule of Events",
  lede: "March 19, 20, and 21, 2027. Lake Havasu Rodeo Arena, Lake Havasu City, Arizona. Gates open two hours before each performance.",
  days: [
    {
      date: "2027-03-19",
      label: "Friday, March 19",
      items: [
        {
          time: "5:00 PM",
          event: "Gates Open",
        },
        {
          time: "7:00 PM",
          event: "PRCA Rodeo Performance",
          description:
            "Lake Havasu Stampede, Friday night performance. Bareback, saddle bronc, bull riding, tie-down roping, team roping, steer wrestling, and barrel racing.",
          startIso: "2027-03-20T02:00:00Z",
          endIso: "2027-03-20T05:00:00Z",
          ticketsUrl: PERFORMANCES.friday,
        },
      ],
    },
    {
      date: "2027-03-20",
      label: "Saturday, March 20",
      items: [
        {
          time: "5:00 PM",
          event: "Gates Open",
        },
        {
          time: "7:00 PM",
          event: "PRCA Rodeo Performance",
          description:
            "Lake Havasu Stampede, Saturday night performance.",
          startIso: "2027-03-21T02:00:00Z",
          endIso: "2027-03-21T05:00:00Z",
          ticketsUrl: PERFORMANCES.saturday,
        },
      ],
    },
    {
      date: "2027-03-21",
      label: "Sunday, March 21",
      items: [
        {
          time: "1:00 PM",
          event: "Gates Open",
        },
        {
          time: "3:00 PM",
          event: "PRCA Rodeo Performance",
          description:
            "Lake Havasu Stampede, Sunday matinee performance.",
          startIso: "2027-03-21T22:00:00Z",
          endIso: "2027-03-22T01:00:00Z",
          ticketsUrl: PERFORMANCES.sunday,
        },
      ],
    },
  ],
};
