import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import DataGrid from "./components/DataGrid";
import Form from "./components/Form";
import Timeline from "./components/Timeline";
import { View, type EventRecord, type TimelineDay } from "./types/global";
import Header from "./components/Header";

type SerializedEvent = Omit<EventRecord, "date"> & { date: string };

const App = () =>
{
   const formDialogRef = useRef<HTMLDialogElement>(null);

   const [loading, setLoading] = useState(true);
   const [error, setError] = useState<string | null>(null);

   const [activeView, setActiveView] = useState<View>(View.Timeline);
   const [addedEvents, setAddedEvents] = useState<EventRecord[]>([]);
   const [initialEvents, setInitialEvents] = useState<EventRecord[]>([]);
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
            setInitialEvents(loaded);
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

   const events = useMemo(() => addedEvents.length === 0 ? initialEvents : [...initialEvents, ...addedEvents], [addedEvents, initialEvents]);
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
      const isDuplicate = events.some((event) =>
         newEvent.title.trim().toLowerCase() === event.title.trim().toLowerCase() &&
         newEvent.date.getTime() === event.date.getTime()
      );
      
      if (isDuplicate)
      {
         return false;
      }
      setAddedEvents((prev) => [...prev, newEvent]);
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