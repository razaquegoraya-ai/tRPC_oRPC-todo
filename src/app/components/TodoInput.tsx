'use client';

import { useState } from 'react';

type Props = {
  addTask: (text: string) => Promise<void>;
};

export default function TodoInput({ addTask }: Props) {
  const [text, setText] = useState('');

  const handleAdd = async () => {
    if (!text.trim()) return;
    await addTask(text);
    setText('');
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a task..."
        className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button
        onClick={handleAdd}
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
      >
        Add
      </button>
    </div>
  );
}
