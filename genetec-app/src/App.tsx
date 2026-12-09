import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import DataGrid from "./components/DataGrid";
import Form from "./components/Form";
import Timeline from "./components/Timeline";
import { View, type EventRecord, type TimelineDay } from "./types/global";
import Header from "./components/Header";

type SerializedEvent = Omit<EventRecord, "date"> & { date: string };

const insertByDate = (events: EventRecord[], newEvent: EventRecord): EventRecord[] | null =>
{
   let lower = 0;
   let higher = events.length;
   const eventTime = newEvent.date.getTime();

   while (lower < higher)
   {
      const middle = Math.floor((lower + higher) / 2);
      if (events[middle].date.getTime() <= eventTime)
      {
         lower = middle + 1;
      }
      else
      {
         higher = middle;
      }
   }

   const normalizedTitle = newEvent.title.trim().toLocaleLowerCase();
   const normalizedDescription = newEvent.description.trim().toLocaleLowerCase();
   for (let index = lower - 1; index >= 0 && events[index].date.getTime() === eventTime; index--)
   {
      if (
         events[index].title.trim().toLocaleLowerCase() === normalizedTitle &&
         events[index].description.trim().toLocaleLowerCase() === normalizedDescription
      )
      {
         return null;
      }
   }

   return [...events.slice(0, lower), newEvent, ...events.slice(lower)];
}

const App = () =>
{
   const formDialogRef = useRef<HTMLDialogElement>(null);

   const [loading, setLoading] = useState(true);
   const [error, setError] = useState<string | null>(null);

   const [activeView, setActiveView] = useState<View>(View.Timeline);
   const [events, setEvents] = useState<EventRecord[]>([]);
   const [formKey, setFormKey] = useState(0);


   useEffect(() =>
   {
      const controller = new AbortController();

      const fetchData = async () => {
         try
         {
            const response = await fetch("/mock-events.json", {
               signal: controller.signal,
            });
            if (!response.ok)
            {
               throw new Error(`Request failed: ${response.status}`);
            }
            const data: SerializedEvent[] = await response.json();
            const loaded = data.map((event) =>
            ({
               ...event,
               date: new Date(event.date)
            }));
            setEvents(loaded);
            setLoading(false);
         }
         catch (error)
         {
            if (controller.signal.aborted) return;

            setLoading(false);
            console.error(error);
            if (error instanceof SyntaxError)
            {
               setError("Failed to load data: mock-events.json contains invalid JSON. Regenerate the mock data and reload.");
            }
            else if (error instanceof Error)
            {
               setError(`Failed to load data: ${error.message}`);
            }
            else
            {
               setError("Failed to load data.");
            }
         }
      };

      fetchData();

      return () => controller.abort();
   }, []);
   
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


   const handleOnSave = (newEvent: EventRecord) =>
   {
      const updatedEvents = insertByDate(events, newEvent);
      if (updatedEvents === null)
      {
         return false;
      }
      setEvents(updatedEvents);
      return true;
   }

  const handleOnCancel = () =>
  {
    formDialogRef.current?.close();
  }

  const handleDialogClick = (e: MouseEvent<HTMLDialogElement>) =>
  {
      const bounds = e.currentTarget.getBoundingClientRect();
      const clickedOutside =
         e.clientX < bounds.left ||
         e.clientX > bounds.right ||
         e.clientY < bounds.top ||
         e.clientY > bounds.bottom
      if (clickedOutside)
      {
         e.currentTarget.close();
      }
  }

   return <>
      <Header activeView={activeView} onActiveViewChange={setActiveView} formDialogRef={formDialogRef} loading={loading} error={error}/>
      <div style={{ margin: "1rem"}}>
         { activeView === View.Timeline && <Timeline loading={loading} error={error} timelineData={timelineData} /> }
         { activeView === View.Grid && <DataGrid loading={loading} error={error} data={events} /> }
      </div>
      <dialog
         ref={formDialogRef}
         aria-labelledby="new-event-dialog-title"
         onClick={handleDialogClick}
         onClose={() => setFormKey((key) => key + 1)}
      >
         <Form
            key={formKey} 
            onSave={handleOnSave}
            onCancel={handleOnCancel}
         />
      </dialog>
   </>
}

export default App;