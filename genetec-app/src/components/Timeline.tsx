import { useEffect, useRef, useState } from "react";
import type { TimelineDay } from "../types/global";
import Event from "./Event";

type TimelineGridProps = {
  timelineData: TimelineDay[];
  loading?: boolean;
  error?: string | null;
};

const Timeline = ({ timelineData, loading = false, error = null }: TimelineGridProps) =>
{
   const eventRefs = useRef<(HTMLElement | null)[]>([]);
   const [dayIndex, setDayIndex] = useState(0);
   const [eventIndex, setEventIndex] = useState(0);
   const [announcement, setAnnouncement] = useState('');

   const currentDay = timelineData[dayIndex];
   const currentEvents = currentDay?.events ?? [];

   useEffect(() =>
   {
      eventRefs.current[0]?.focus();
   }, [dayIndex]);

   if (loading) return <p role="status">Loading events...</p>;
   if (error) return <p role="alert">{error}</p>;
   if (timelineData.length === 0) return <p>No events to display.</p>;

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

   const handleOnFocus = (index: number) =>
   {
      setEventIndex(index);
      setAnnouncement(
         `${currentDay?.date.toLocaleDateString()}, event ${index + 1} of ${currentEvents.length}: ${currentEvents[index]?.title}`,
      );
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
         <div style={{ display: "flex", alignItems: "center", gap: "1rem", width: "100%"}}>
            <button
               onClick={handlePrevButtonClick}
               disabled={dayIndex === 0}
            >
               Prev
            </button>
            <div style={{ display: "flex", flex: "0 1 70vw" , maxWidth: "48rem", minWidth: 0 }}>
               <div style={{ textAlign: "left", border: "1px solid #ccc", padding: "1rem", borderRadius: "4px", width: "100%" }}>
                  <h2>{currentDay?.date.toLocaleDateString()}</h2>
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
                        tabIndex={index === eventIndex ? 0 : -1}
                     />
                  ))}
               </div>
            </div>
            <button
               onClick={handleNextButtonClick}
               disabled={dayIndex === timelineData.length - 1}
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