"use client";

import { useState } from "react";
import { SaveOutlined, CloseOutlined } from "@ant-design/icons";
import { Todo, TodoStatus } from "@/types/todo";

interface TodoEditFormProps {
  todo: Todo;
  onSave: (id: string, data: Partial<Todo>) => void;
  onCancel: () => void;
}

export default function TodoEditForm({ todo, onSave, onCancel }: TodoEditFormProps) {
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);
  const [status, setStatus] = useState<TodoStatus>(todo.status);

  return (
    <div className="p-4 flex flex-col gap-3">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        className="w-full text-sm font-semibold border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-500 transition-colors text-gray-900"
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
        placeholder="Description"
        className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-500 transition-colors resize-none text-gray-600"
      />

      <div className="flex items-center gap-2 flex-wrap">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as TodoStatus)}
          className="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-indigo-500 bg-white text-gray-700 cursor-pointer"
        >
          {(["Pending", "In Progress", "Completed"] as TodoStatus[]).map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <div className="ml-auto flex gap-2">
          <button
            onClick={onCancel}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 border border-gray-200 hover:bg-gray-50 px-3 py-2 rounded-xl transition-colors"
          >
            <CloseOutlined /> Cancel
          </button>
          <button
            onClick={() => onSave(todo._id, { title, description, status })}
            disabled={!title.trim()}
            className="flex items-center gap-1.5 text-sm bg-gray-900 disabled:bg-gray-300 text-white font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            <SaveOutlined /> Save
          </button>
        </div>
      </div>
    </div>
  );
}
