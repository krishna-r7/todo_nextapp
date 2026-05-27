"use client";

import { PlusOutlined, UnorderedListOutlined } from "@ant-design/icons";

interface TodoHeaderProps {
  totalTodos: number;
  onAdd: () => void;
}

export default function TodoHeader({ totalTodos, onAdd }: TodoHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-lg">
          <UnorderedListOutlined />
        </span>
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight leading-none">
            My Tasks
          </h1>
          <p className="text-xs text-gray-400 mt-1">{totalTodos} total tasks</p>
        </div>
      </div>

      <button
        onClick={onAdd}
        className="flex items-center gap-2 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
      >
        <PlusOutlined />
        Add Task
      </button>
    </div>
  );
}