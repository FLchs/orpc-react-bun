import { client } from "./api/client";
import { useQuery } from "@tanstack/react-query";
function App() {
  const query = useQuery({
    queryKey: ["todos"],
    queryFn: () => client.Todo.list({ cursor: 0, limit: 100 }),
  });

  return (
    <div className="bg-gray-800">
      <div className="w-3xl mx-auto py-6 h-screen">
        <div>
          <h1 className="text-white text-3xl">Todos:</h1>
          {query.isLoading ? (
            <p>loading..</p>
          ) : (
            <ul>
              {query.data?.map((todo) => (
                <li key={todo.id}>{todo.name}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
