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
   const [loadError, setLoadError] = useState<string>("");
   const [addedEvents, setAddedEvents] = useState<EventRecord[]>([]);
   const [initialEvents, setInitialEvents] = useState<EventRecord[]>([]);
   const [activeView, setActiveView] = useState<View>(View.Timeline);

   useEffect(() =>
   {
      const fetchData = async () => {
         try
         {
            const response = await fetch("/mock-events.json"); //no need for retry since the data is pregenerated
            const data: SerializedEvent[] = await response.json();
            const loaded = data.map((event) =>
            ({
               ...event,
               date: new Date(event.date)
            }));
            setInitialEvents(loaded);
         }
         catch (error)
         {
            if (error instanceof Error)
            {
               setLoadError(error.message);
            }
            else
            {
               setLoadError("Failed to load data.");
            }
         }
      };

      fetchData();
   }, []);

   const events = useMemo(() => [...initialEvents, ...addedEvents], [addedEvents, initialEvents]);
   const chronologicalEvents = useMemo(() => [...events].sort((a, b) => a.date.getTime() - b.date.getTime()), [events]);
   const timelineData = useMemo(() => {
      const groups = new Map<string, TimelineDay>();

      for (const event of chronologicalEvents)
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
   }, [chronologicalEvents]);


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
    //add future focus logic here. 
    console.log('Form submission cancelled.');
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

  if (loadError.length > 0)
  {
      return <p>{loadError}</p>
  }

   return <>
      <Header activeView={activeView} onActiveViewChange={setActiveView} formDialogRef={formDialogRef}/>
      <div style={{ margin: "1rem"}}>
         { activeView === View.Timeline && <Timeline timelineData={timelineData} /> }
         { activeView === View.Grid && <DataGrid data={chronologicalEvents} /> }
      </div>
      <dialog
         ref={formDialogRef}
         onClick={handleDialogClick}
      >
         <Form onSave={handleOnSave} onCancel={handleOnCancel} />
      </dialog>
   </>
}

export default App;