import { useEffect, useRef, useState, type MouseEvent } from "react";
import DataGrid from "./components/DataGrid";
import Form from "./components/Form";
import Timeline from "./components/Timeline";
import { View, type EventRecord } from "./types/global";
import Header from "./components/Header";
import { insertEventByDate } from "./utils/utils";

type SerializedEvent = Omit<EventRecord, "date"> & { date: string };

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
   
   const handleOnEventSave = (newEvent: EventRecord) =>
   {
      const updatedEvents = insertEventByDate(events, newEvent);
      if (updatedEvents === null)
      {
         return false;
      }
      setEvents(updatedEvents);
      return true;
   }

  const handleOnEventCancel = () =>
  {
    formDialogRef.current?.close();
  }

  const handleOutsideDialogClick = (e: MouseEvent<HTMLDialogElement>) =>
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
         { activeView === View.Timeline && <Timeline loading={loading} error={error} events={events} /> }
         { activeView === View.Grid && <DataGrid loading={loading} error={error} events={events} /> }
      </div>
      <dialog
         ref={formDialogRef}
         aria-labelledby="new-event-dialog-title"
         onClick={handleOutsideDialogClick}
         onClose={() => setFormKey((key) => key + 1)}
      >
         <Form
            key={formKey} 
            onSave={handleOnEventSave}
            onCancel={handleOnEventCancel}
         />
      </dialog>
   </>
}

export default App;