import DataGrid from "./components/DataGrid";
import { generateMockData } from "./utils/datagen";

const initialEvents = generateMockData(200);

const App = () =>
{
  return <DataGrid data={initialEvents} loading={false} error={null} />;
}

export default App;