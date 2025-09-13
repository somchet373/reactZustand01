import useTodoStore from "../store/todoStore";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const todos = useTodoStore((state) => state.todos);

  return (
    <div className="p-2">
      <h2 className="text-lg font-bold">รายการงาน</h2>
      <ul className="mt-2">
        {todos.map((todo) => (
          <TodoItem key={todo.id} id={todo.id} text={todo.text} />
        ))}
      </ul>
    </div>
  );
}
