import { useEffect, useMemo, useRef, useState } from "react";
import type { EventRecord } from "../types/global";
import Event from "./Event";

type TimelineGridProps =
{
  events: EventRecord[];
  loading: boolean;
  error: string | null;
};

export type TimelineDay =
{
  key: string;
  date: Date;
  events: EventRecord[];
};

const Timeline = ({ events, loading, error }: TimelineGridProps) =>
{
   const eventRefs = useRef<(HTMLElement | null)[]>([]);
   const dayHeadingRef = useRef<(HTMLHeadingElement)>(null);
   const [dayIndex, setDayIndex] = useState(0);
   const [eventIndex, setEventIndex] = useState(0);

   const timelineData = useMemo(() => {
      const groups = new Map<string, TimelineDay>();

      for (const event of events)
      {
         const key = `${event.date.getFullYear()}-${event.date.getMonth()}-${event.date.getDate()}`;
         const group = groups.get(key);

         if (group)
         {
            group.events.push(event);
         }
         else
         {
            groups.set(key, { key, date: event.date, events: [event] });
         }
      }

         return [...groups.values()];
   }, [events]);

   useEffect(() =>
   {
      dayHeadingRef.current?.focus();
   }, [dayIndex]);

   if (loading) return <p role="status">Loading events...</p>;
   if (error) return <p role="alert">{error}</p>;
   if (timelineData.length === 0) return <p>No events to display.</p>;

   const currentDay = timelineData[dayIndex];
   const currentEvents = currentDay?.events ?? [];

   const handleOnKeyDown = (e: React.KeyboardEvent<HTMLElement>) =>
   {
      let nextEventIndex: number;

      switch(e.key)
      {
         case "ArrowUp":
            e.preventDefault();
            nextEventIndex = Math.max(0, eventIndex - 1);
            break;
         case "ArrowDown":
            e.preventDefault();
            nextEventIndex = Math.min(currentEvents.length - 1, eventIndex + 1);
            break;
         case "ArrowLeft":
            e.preventDefault();
            setDayIndex(Math.max(0, dayIndex - 1));
            nextEventIndex = 0;
            break;
         case "ArrowRight":
            e.preventDefault();
            nextEventIndex = 0;
            setDayIndex(Math.min(timelineData.length - 1, dayIndex + 1));
            break;
         default:
            return;
      }

      setEventIndex(nextEventIndex);
      eventRefs.current[nextEventIndex]?.focus();
   }

   const handleHeadingOnKeyDown = (e: React.KeyboardEvent<HTMLHeadingElement>) =>
   {
      if (e.key === "ArrowLeft")
      {
         e.preventDefault();
         setDayIndex((day) => Math.max(0, day - 1));
         setEventIndex(0);
      }
      else if (e.key === "ArrowRight")
      {
         e.preventDefault();
         setDayIndex((day) => Math.min(timelineData.length - 1, day + 1));
         setEventIndex(0);
      }
      else if (e.key === "ArrowDown")
      {
         e.preventDefault();
         eventRefs.current[0]?.focus();
      }
   };

   const handleOnFocus = (index: number) =>
   {
      setEventIndex(index);
   }

   const handlePrevButtonClick = () =>
   {
      setDayIndex(Math.max(0, dayIndex - 1));
      setEventIndex(0);
   }

   const handleNextButtonClick = () =>
   {
      setDayIndex(Math.min(timelineData.length - 1, dayIndex + 1));
      setEventIndex(0);
   }

   return (
      <>
         <h2>Timeline</h2>
         <section
            aria-labelledby="timeline-day-heading"
            style={{ textAlign: "left", border: "1px solid #ccc", padding: "1rem", borderRadius: "4px", width: "100%" }}
         >
            <div style={{display: "flex", justifyContent: "space-between", width: "100%", marginBottom: "1rem"}}>
               <button
                  onClick={handlePrevButtonClick}
                  disabled={dayIndex === 0}
               >
                  Prev
               </button>
               <h2
                  ref={dayHeadingRef}
                  aria-live="polite"
                  id="timeline-day-heading"
                  tabIndex={0}
                  onKeyDown={handleHeadingOnKeyDown}
               >
                  Events for {currentDay?.date.toLocaleDateString()}
               </h2>
               <button
                  onClick={handleNextButtonClick}
                  disabled={dayIndex === timelineData.length - 1}
               >
                  Next
               </button>
            </div>
            {currentEvents.map((event, index) => (
               <Event
                  ref={(node) =>
                  {
                     eventRefs.current[index] = node;
                  }}
                  key={event.id}
                  title={event.title}
                  date={event.date}
                  details={event.description}
                  eventIndex={index}
                  onKeyDownChange={handleOnKeyDown}
                  onFocusChange={handleOnFocus}
                  tabIndex={index === eventIndex ? 0 : -1}
               />
            ))}
         </section>
      </>
   );
}

export default Timeline;