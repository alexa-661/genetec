import { useMemo, useState } from "react";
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
   const [dayIndex, setDayIndex] = useState(0);
   const [eventIndex, setEventIndex] = useState(0);
   if (loading) return <p role="status">Loading events...</p>;
   if (error) return <p role="alert">{error}</p>;
   if (data.length === 0) return <p>No events to display.</p>;

   const eventsByDay = new Map<string, EventRecord[]>();

   for (const event of sortedData)
   {
      const key = dayKey(event.date);
      eventsByDay.set(key, [...(eventsByDay.get(key) || []), event]);
   }

   const handleOnKeyDown = (e: React.KeyboardEvent<HTMLDetailsElement>) =>
   {
      switch(e.key)
      {
         case "ArrowUp":
            e.preventDefault();
            setEventIndex(Math.max(0, eventIndex - 1))
            break;
         case "ArrowDown":
         {
            e.preventDefault();
            const todaysEvents = eventsByDay.get(dayKey(sortedData[dayIndex].date));
            setEventIndex(Math.min(todaysEvents ? todaysEvents.length - 1 : 0, eventIndex + 1))
            break;
         }
         case "ArrowLeft":
            e.preventDefault();
            setDayIndex(Math.max(0, dayIndex - 1));
            break;
         case "ArrowRight":
            e.preventDefault();
            setDayIndex(Math.min(eventsByDay.size, dayIndex + 1));
            break;
      }
   }


   //show 7 days of events in one timeline row (7 columns)
   return (
      <div style={{ display: "flex", flexDirection: "row", gap: "1rem" }}>
         <div style={{  textAlign: "left", border: "1px solid #ccc", padding: "1rem", borderRadius: "4px" }}>
            <h2>{dayKey(sortedData[dayIndex].date)}</h2>
            {eventsByDay.get(dayKey(sortedData[dayIndex].date))?.map((event, index) => (
               <Event
                  key={event.id}
                  title={event.title}
                  date={event.date}
                  details={event.description}
                  onKeyDown={handleOnKeyDown}
                  onFocus={() => {}}
                  tabIndex={index === eventIndex ? 0 : -1} />
            ))}
         </div>
      </div>
   );
}

export default Timeline;