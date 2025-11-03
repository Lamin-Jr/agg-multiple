import {useEffect, useState} from "react";
import axios from "axios";

import GroupingSelector from "./components/GroupingSelector.tsx";
import DataTable from "./components/DataTable.tsx";
import type {Activity} from "./interface/Index.ts";
import "./App.css";
import type {GroupField} from "./interface/Aggregate.ts";

function App() {
    const [data, setData] = useState<Activity[]>([]);
    const [groups, setGroups] = useState<GroupField[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string | null>("");

    useEffect(() => {
        axios.get('/api/activities')
            .then(res => setData(res.data))
            .catch(err => setErrorMessage(err.message))
            .finally(()=> setLoading(false));
    }, []);

  return (
      <div className="p-4 h-screen">
          <div className="mt-5 mb-8 flex justify-around">
              <h2 className="text-5xl">Hour Aggregator App</h2>
          </div>
          {loading && <p>Loading</p>}
          {errorMessage && <p className="text-red-600">{errorMessage}</p>}
          {!loading && !errorMessage && (
              <div className="gap-4 content-evenly">
                  <GroupingSelector onChange={setGroups}/>
                  <DataTable data={data} groups={groups}/>
              </div>)
          }
      </div>
  )
}

export default App
