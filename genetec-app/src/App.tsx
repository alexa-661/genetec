import DataGrid from "./components/DataGrid";
import { generateMockData } from "./utils/datagen";

const initialEvents = generateMockData(200);

const App = () =>
{
  console.dir(initialEvents);

  return <DataGrid data={initialEvents} />;
}

export default App;