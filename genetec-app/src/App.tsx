import { generateMockData } from "./utils/datagen";

const initialEvents = generateMockData(200);

const App = () =>
{
  console.dir(initialEvents);

  return <main><h1>My Boring App</h1></main>
}

export default App;