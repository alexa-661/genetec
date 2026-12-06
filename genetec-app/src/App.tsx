import DataGrid from "./components/DataGrid";
import Timeline from "./components/Timeline";
import { generateMockData } from "./utils/datagen";

const initialEvents = generateMockData(200);

const App = () =>
{
  return <>
    <DataGrid data={initialEvents} />;
    <Timeline data={initialEvents} />;
  </>
}

export default App;