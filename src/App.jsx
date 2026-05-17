import { useState } from "react";
import PostCatalog from "./PostCatalog";

function App() {
  const [logs, setLogs] = useState([]);

  const handleAdd = () => {
    const currentValue = logs.length > 0 ? logs[0].value : 0;

    const newLog = {
      id: Date.now(),
      value: currentValue + 1,
    };

    setLogs([newLog, ...logs]);
  };
  const handleSubtract = () => {
    const currentValue = logs.length > 0 ? logs[0].value : 0;

    const newLog = {
      id: Date.now(),
      value: currentValue - 1,
    };

    setLogs([newLog, ...logs]);
  };
  const handleDelete = (idToRemove) => {
    setLogs(logs.filter((log) => log.id !== idToRemove));
  };

  return (
    <div className="container mt-5">
      <div className="btn-group font-monospace mb-3" role="group">
        <button
          type="button"
          className="btn btn-outline-success"
          onClick={handleAdd}
        >
          +
        </button>
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={handleSubtract}
        >
          -
        </button>
      </div>

      {logs.length > 0 && (
        <div className="list-group" style={{ maxWidth: "200px" }}>
          {logs.map((log) => (
            <button
              key={log.id}
              type="button"
              className="list-group-item list-group-item-action"
              onClick={() => handleDelete(log.id)}
            >
              {log.value}
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 container">
        <h2>Каталог постів</h2>
        <PostCatalog />
      </div>
    </div>
  );
}

export default App;
