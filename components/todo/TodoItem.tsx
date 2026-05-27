"use client";

import {
  EditOutlined,
  DeleteOutlined,
  CheckOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { Todo, STATUS_CONFIG, STATUS_CYCLE } from "@/types/todo";
import TodoEditForm from "./TodoEditForm";

interface TodoItemProps {
  todo: Todo;
  isEditing: boolean;
  isDeleting: boolean;
  onEdit: (id: string) => void;
  onCancelEdit: () => void;
  onSave: (id: string, data: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  onCycleStatus: (todo: Todo) => void;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function TodoItem({
  todo,
  isEditing,
  isDeleting,
  onEdit,
  onCancelEdit,
  onSave,
  onDelete,
  onCycleStatus,
}: TodoItemProps) {
  const cfg = STATUS_CONFIG[todo.status];
  const isCompleted = todo.status === "Completed";

  return (
    <li
      className={`group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-px transition-all duration-200
        ${isDeleting ? "opacity-0 scale-95" : "opacity-100 scale-100"}
        ${isEditing ? "border-dashed border-gray-300" : ""}
      `}
    >
      {isEditing ? (
        <TodoEditForm todo={todo} onSave={onSave} onCancel={onCancelEdit} />
      ) : (
        <div className="flex items-start gap-3 px-4 py-3.5">
          {/* Status cycle button */}
          <button
            onClick={() => onCycleStatus(todo)}
            title="Cycle status"
            className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs transition-all
              ${isCompleted
                ? "border-emerald-400 bg-emerald-50 text-emerald-500"
                : "border-gray-200 text-gray-300 hover:border-indigo-400 hover:text-indigo-400 hover:bg-indigo-50"
              }`}
          >
            {isCompleted ? <CheckOutlined /> : <ReloadOutlined />}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <p
                className={`text-sm font-semibold leading-snug ${
                  isCompleted ? "line-through text-gray-400" : "text-gray-900"
                }`}
              >
                {todo.title}
              </p>
              <span
                className={`flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.badge}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                {cfg.label}
              </span>
            </div>

            {todo.description && (
              <p className="text-xs text-gray-400 mt-1 leading-relaxed line-clamp-2">
                {todo.description}
              </p>
            )}

            <p className="text-xs text-gray-300 mt-2">{formatDate(todo.createdAt)}</p>
          </div>

          {/* Action buttons — visible on hover */}
          <div className="flex-shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(todo._id)}
              title="Edit"
              className="w-7 h-7 flex items-center justify-center rounded-lg text-sm text-gray-300 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            >
              <EditOutlined />
            </button>
            <button
              onClick={() => onDelete(todo._id)}
              title="Delete"
              className="w-7 h-7 flex items-center justify-center rounded-lg text-sm text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
            >
              <DeleteOutlined />
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
