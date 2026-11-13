export type ScheduleItem = { time: string; title: string };
export type ScheduleDay = {
  dayLabel: string;
  date: string;
  items: ScheduleItem[];
};

export const mockSchedule: ScheduleDay[] = [
  {
    dayLabel: "Friday",
    date: "March 19, 2027",
    items: [
      { time: "5:00 PM", title: "Gates Open" },
      { time: "7:00 PM", title: "PRCA Rodeo Performance" },
    ],
  },
  {
    dayLabel: "Saturday",
    date: "March 20, 2027",
    items: [
      { time: "5:00 PM", title: "Gates Open" },
      { time: "7:00 PM", title: "PRCA Rodeo Performance" },
    ],
  },
  {
    dayLabel: "Sunday",
    date: "March 21, 2027",
    items: [
      { time: "1:00 PM", title: "Gates Open" },
      { time: "3:00 PM", title: "PRCA Rodeo Performance" },
    ],
  },
];
