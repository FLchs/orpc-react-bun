import { useEffect } from "react";
import { client } from "./api/client";
function App() {
  useEffect(() => {
    client.Todo.list({ cursor: 0, limit: 100 }).then((todos) =>
      console.table(todos),
    );
  }, []);

  return (
    <div className="bg-gray-800">
      <div className="w-3xl mx-auto py-6 h-screen">
        <div>
          <h1 className="text-white text-3xl">Todos:</h1>
        </div>
      </div>
    </div>
  );
}

export default App;
