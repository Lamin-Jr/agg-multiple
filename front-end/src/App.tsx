import {useEffect, useState} from "react";
import type {Activity} from "./interface/Activity.ts";
import axios from "axios";
import GroupingSelector from "./components/GroupingSelector.tsx";
import DataTable from "./components/DataTable.tsx";

function App() {
    const [data, setData] = useState<Activity[]>([]);
    const [groups, setGroups] = useState<string[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(false);

    useEffect(() => {
        axios.get('/api/activities')
            .then(res => setData(res.data))
            .catch(err => setErrorMessage(err.message))
            .finally(()=> setLoading(false));
    }, []);

  return (
      <div className="p-4">
          {loading && <p>Loading</p>}
          {errorMessage && <p className="text-red-600">{errorMessage}</p>}
          {!loading && !errorMessage && (
              <>
                  <GroupingSelector onChange={setGroups}/>
                  <DataTable data={data} groups={groups}/>
              </>)
          }
      </div>
  )
}

export default App
