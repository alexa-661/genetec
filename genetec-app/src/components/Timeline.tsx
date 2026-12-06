import { useMemo } from "react";
import type { EventRecord } from "../types/global";
import Event from "./Event";

type TimelineGridProps = {
  data: EventRecord[];
  loading?: boolean;
  error?: string | null;
};

const dayKey = (date: Date) =>
  `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;


const Timeline = ({ data, loading = false, error = null }: TimelineGridProps) =>
{
   const sortedData = useMemo(() => [...data].sort((a, b) => a.date.getTime() - b.date.getTime()), [data]);
   if (loading) return <p role="status">Loading events...</p>;
   if (error) return <p role="alert">{error}</p>;
   if (data.length === 0) return <p>No events to display.</p>;

   const eventsByDay = new Map<string, EventRecord[]>();

   for (const event of sortedData)
   {
      const key = dayKey(event.date);
      eventsByDay.set(key, [...(eventsByDay.get(key) || []), event]);
    }

   const firstSevenDays = [...eventsByDay.entries()].slice(0, 7);


   //show 7 days of events in one timeline row (7 columns)
   return (
      firstSevenDays.map(([key, dayEvents]) => (
         <div key={key} style={{  textAlign: "left", border: "1px solid #ccc", padding: "1rem", borderRadius: "4px" }}>
            {dayEvents.map((event) => (
               <Event key={event.id} title={event.title} date={event.date} details={event.description} />
            ))}
         </div>
      ))
   );
}

export default Timeline;