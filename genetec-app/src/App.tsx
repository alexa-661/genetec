import { useMemo, useState } from "react";
import DataGrid from "./components/DataGrid";
import Form from "./components/Form";
import Timeline from "./components/Timeline";
import type { EventRecord } from "./types/global";
import { generateMockData } from "./utils/datagen";

const initialEvents = generateMockData(200);

const App = () =>
{
  const [addedEvents, setAddedEvents] = useState<EventRecord[]>([]);
  const events = useMemo(() => [...initialEvents, ...addedEvents], [addedEvents]);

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
    <Timeline data={events} />
    <DataGrid data={events} />
    <Form onSave={handleOnSave} onCancel={handleOnCancel} />
  </>
}

export default App;