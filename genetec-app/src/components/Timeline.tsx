import { useEffect, useMemo, useRef, useState } from "react";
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
   const eventRefs = useRef<(HTMLElement | null)[]>([]);
   const sortedData = useMemo(() => [...data].sort((a, b) => a.date.getTime() - b.date.getTime()), [data]);
   const [dayIndex, setDayIndex] = useState(0);
   const [eventIndex, setEventIndex] = useState(0);
   const [announcement, setAnnouncement] = useState('');

   useEffect(() =>
   {
      eventRefs.current[0]?.focus()
   }, [dayIndex])
   
   if (loading) return <p role="status">Loading events...</p>;
   if (error) return <p role="alert">{error}</p>;
   if (data.length === 0) return <p>No events to display.</p>;

   const eventsByDay = new Map<string, EventRecord[]>();

   for (const event of sortedData)
   {
      const key = dayKey(event.date);
      eventsByDay.set(key, [...(eventsByDay.get(key) || []), event]);
   }

   const days = [...eventsByDay.entries()];
   const currentDay = days[dayIndex];
   const currentEvents = currentDay?.[1] ?? [];

   const handleOnKeyDown = (e: React.KeyboardEvent<HTMLElement>) =>
   {
      let nextEventIndex = eventIndex;
      switch(e.key)
      {
         case "ArrowUp":
            e.preventDefault();
            nextEventIndex = Math.max(0, eventIndex - 1);
            break;
         case "ArrowDown":
         {
            e.preventDefault();
            nextEventIndex = Math.min(currentEvents.length - 1, eventIndex + 1);
            break;
         }
         case "ArrowLeft":
            e.preventDefault();
            setDayIndex(Math.max(0, dayIndex - 1));
            nextEventIndex = 0;
            break;
         case "ArrowRight":
            e.preventDefault();
            nextEventIndex = 0;
            setDayIndex(Math.min(eventsByDay.size - 1, dayIndex + 1));
            break;
      }
      
      setEventIndex(nextEventIndex);
      eventRefs.current[nextEventIndex]?.focus();
   }

   const handleOnFocus = (index: number) =>
   {
      setEventIndex(index);
      setAnnouncement(`Focused on event ${index + 1} of ${currentEvents.length} for ${currentDay[0]}`);
   }

   const handlePrevButtonClick = () =>
   {
      setDayIndex(Math.max(0, dayIndex - 1));
      setEventIndex(0);
   }

   const handleNextButtonClick = () =>
   {
      setDayIndex(Math.min(eventsByDay.size - 1, dayIndex + 1));
      setEventIndex(0);
   }


   //show 7 days of events in one timeline row (7 columns)
   return (
      <>
         <div style={{ display: "flex", alignItems: "center", gap: "1rem", width: "100%"}}>
            <button
               onClick={handlePrevButtonClick}
               disabled={dayIndex === 0}
               >
               Prev
            </button>
            <div style={{ display: "flex", flex: "0 1 70vw" , maxWidth: "48rem", minWidth: 0 }}>
               <div style={{  textAlign: "left", border: "1px solid #ccc", padding: "1rem", borderRadius: "4px", width: "100%" }}>
                  <h2>{dayKey(currentEvents[0].date)}</h2>
                  {currentEvents.map((event, index) => (
                     <Event
                        ref={(node) => {
                           eventRefs.current[index] = node;
                        }}
                        key={event.id}
                        title={event.title}
                        date={event.date}
                        details={event.description}
                        eventIndex={index}
                        onKeyDown={handleOnKeyDown}
                        onFocus={handleOnFocus}
                        tabIndex={index === eventIndex ? 0 : -1} />
                  ))}
               </div>
            </div>
            <button
               onClick={handleNextButtonClick}
               disabled={dayIndex === eventsByDay.size - 1}
            >
               Next
            </button>
         </div>
         <div className="sr-only" aria-live="polite" aria-atomic="true">
            {announcement}
         </div>
      </>
   );
}

export default Timeline;