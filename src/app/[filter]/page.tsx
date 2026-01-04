'use client';

import { useEffect, useState } from 'react';
import { Todo } from '@/types/todo';
import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';
import { orpcClient } from '../../utils/orpcClient';
import Link from 'next/link';
import { useParams } from 'next/navigation';

type Filter = 'all' | 'active' | 'completed';

export default function FilterPage() {
  const params = useParams<{ filter: Filter }>();
  const filter = (params?.filter ?? 'all') as Filter;
  const [todos, setTodos] = useState<Todo[]>([]);

  const fetchTodos = async () => {
    const all = await orpcClient.getAll();
    setTodos(all);
  };


  const addTask = async (text: string) => {
    await orpcClient.add(text);
    await fetchTodos();
  };

  const toggleTodo = async (id: string) => {
    await orpcClient.toggle(id);
    await fetchTodos();
  };

  const deleteTodo = async (id: string) => {
    await orpcClient.delete(id);
    await fetchTodos();
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans p-4">
      <main className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-center text-black">My To-Do App</h1>

        {/* Filter Navigation */}
        <div className="flex justify-center gap-4">
          {(['all', 'active', 'completed'] as Filter[]).map(f => (
            <Link
              key={f}
              href={`/${f}`}
              className={`px-3 py-1 rounded ${
                filter === f ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-900'
              }`}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </Link>
          ))}
        </div>

        <TodoInput addTask={addTask} />

        <ul className="flex flex-col gap-2">
          {filteredTodos.length === 0 && (
            <p className="text-gray-500 text-center">No tasks here.</p>
          )}
          {filteredTodos.map(todo => (
            <TodoItem key={todo.id} todo={todo} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
          ))}
        </ul>
      </main>
    </div>
  );
}
