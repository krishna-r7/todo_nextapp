"use client";

import { useState } from "react";
import { PlusCircleOutlined, CloseOutlined } from "@ant-design/icons";
import { TodoStatus } from "@/types/todo";

interface TodoAddFormProps {
  onAdd: (data: { title: string; description: string; status: TodoStatus }) => void;
  onCancel: () => void;
}

export default function TodoAddForm({ onAdd, onCancel }: TodoAddFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TodoStatus>("Pending");

  function handleSubmit() {
    if (!title.trim()) return;
    onAdd({ title, description, status });
  }

  return (
    <div className="bg-white border-2 border-indigo-500 rounded-2xl p-4 shadow-sm flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
        <PlusCircleOutlined className="text-indigo-500 text-base" />
        New Task
      </div>

      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        placeholder="Task title *"
        className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-500 transition-colors placeholder:text-gray-300"
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)"
        rows={2}
        className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-500 transition-colors resize-none placeholder:text-gray-300"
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
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="flex items-center gap-1.5 text-sm bg-gray-900 disabled:bg-gray-300 text-white font-semibold px-4 py-2 rounded-xl transition-colors"
          >
            <PlusCircleOutlined /> Create
          </button>
        </div>
      </div>
    </div>
  );
}
