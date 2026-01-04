'use client';

import { Todo } from '@/types/todo';

type Props = {
  todo: Todo;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
};

export default function TodoItem({ todo, toggleTodo, deleteTodo }: Props) {
  return (
    <li className="flex justify-between items-center bg-gray-100 p-2 rounded">
      <span
        onClick={() => toggleTodo(todo.id)}
        className={`cursor-pointer flex-1 ${
          todo.completed ? 'line-through text-gray-400' : 'text-gray-900'
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-red-500 hover:text-red-700 transition"
      >
        ✕
      </button>
    </li>
  );
}
