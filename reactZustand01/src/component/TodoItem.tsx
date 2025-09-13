import useTodoStore from "../store/todoStore";

interface TodoItemProps {
  id: number;
  text: string;
}

export default function TodoItem({ id, text }: TodoItemProps) {
  const removeTodo = useTodoStore((state) => state.removeTodo);

  return (
    <li className="flex justify-between items-center border-b py-2">
      <span>{text}</span>
      <button
        onClick={() => removeTodo(id)}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        ลบ
      </button>
    </li>
  );
}
