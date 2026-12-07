import DataGrid from "./components/DataGrid";
import Form from "./components/Form";
import Timeline from "./components/Timeline";
import { generateMockData } from "./utils/datagen";

const initialEvents = generateMockData(5);

const App = () =>
{
  return <>
    <Timeline data={initialEvents} />
    <DataGrid data={initialEvents} />
    <Form data={initialEvents} />
  </>
}

export default App;