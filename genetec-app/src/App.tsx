import { useMemo, useState } from "react";
import DataGrid from "./components/DataGrid";
import Form from "./components/Form";
import Timeline from "./components/Timeline";
import { generateMockData } from "./utils/datagen";
import type { EventRecord, TimelineDay } from "./types/global";

const initialEvents = generateMockData(10000);
const App = () =>
{
   const [addedEvents, setAddedEvents] = useState<EventRecord[]>([]);
   const events = useMemo(() => [...initialEvents, ...addedEvents], [addedEvents]);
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
  }

  return <>
    <Timeline timelineData={timelineData} />
    <DataGrid data={chronologicalEvents} />
    <Form onSave={handleOnSave} onCancel={handleOnCancel} />
  </>
}

export default App;