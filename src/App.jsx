import { useEffect, useState } from 'react';
import './App.css';
import Chart from './Chart';

function App() {
  
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // async function to load data.json
    // run after first render
    async function loadJSON(url) {
      try {
        setError("");
        const data_json = await fetch(url);
        const data = await data_json.json();
        setData(data);
      } catch (error) {
        // store error message in error state
        setError("Error loading JSON");
      }
    }

    loadJSON("../data.json");

  }, [])

  return (
    <>
      {data.length > 0 && data.map((d) => 
          <Chart key={d.title}
          height={400} 
          width={600} 
          data={d.data}
          title={d.title}
          />
      )}
      {error && <p>{error}</p>}
    </>
  )
}

export default App;
