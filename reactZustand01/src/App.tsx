import TodoForm from "./component/TodoForm";
import TodoList from "./component/TodoList";

export default function App() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Todo List (Zustand + TS)</h1>
      <TodoForm />
      <TodoList />
    </div>
  );
}
