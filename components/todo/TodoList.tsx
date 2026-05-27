"use client";

import { useState, useEffect } from "react";
import { LoadingOutlined } from "@ant-design/icons";
import {
  Todo,
  TodoStatus,
  TodoPaginatedResponse,
  FilterType,
  STATUS_CYCLE,
} from "@/types/todo";
import TodoService from "@/services/TodoService";
import TodoHeader from "./TodoHeader";
import TodoFilters from "./TodoFilters";
import TodoAddForm from "./TodoAddForm";
import TodoItem from "./TodoItem";
import TodoEmpty from "./TodoEmpty";
import TodoPagination from "./Todopagination";
import { handleResponse } from '@/config/helper';
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";

interface TodoListProps {
  initialData: TodoPaginatedResponse;
}

export default function TodoList({ initialData }: TodoListProps) {
  const [todos, setTodos] = useState<Todo[]>(initialData.datas);
  const [currentPage, setCurrentPage] = useState(initialData.currentPage);
  const [totalPages, setTotalPages] = useState(initialData.totalPages);
  const [totalTodos, setTotalTodos] = useState(initialData.totalTodos);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setTodos(initialData.datas);
    setCurrentPage(initialData.currentPage);
    setTotalPages(initialData.totalPages);
    setTotalTodos(initialData.totalTodos);
  }, [initialData]);

  const [filter, setFilter] = useState<FilterType>("All");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
   const userId = useSelector( (state: RootState) => state.user.userSession?.user?.userid);
  //  console.log('userId',initialData)

  const filtered =
    filter === "All" ? todos : todos.filter((t) => t.status === filter);

  const counts: Record<FilterType, number> = {
    All: todos.length,
    // Pending: todos.filter((t) => t.status === "Pending").length,
    // "In Progress": todos.filter((t) => t.status === "In Progress").length,
    // Completed: todos.filter((t) => t.status === "Completed").length,
  };


  async function handlePageChange(page: number) {
    if (page === currentPage || isLoading) return;
    setIsLoading(true);
    try {
      const data = await TodoService.getTodos(page,userId);
      setTodos(data.datas);
      setCurrentPage(data.currentPage);
      setTotalPages(data.totalPages);
      setTotalTodos(data.totalTodos);
      setEditingId(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setIsLoading(false);
    }
  }

  
  async function handleAdd (data: {
    title: string;
    description: string;
    status: TodoStatus;
  }) {
    const created: Todo = {
      _id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTodos((prev) => [created, ...prev]);
    setTotalTodos((n) => n + 1);
    setIsAdding(false);
    const res = await TodoService.addTodo(data)
    handleResponse(res);

  }

  async function handleSave(id: string, data: Partial<Todo>) {
    setTodos((prev) =>
      prev.map((t) =>
        t._id === id
          ? { ...t, ...data, updatedAt: new Date().toISOString() }
          : t
      )
    );
    setEditingId(null);
    await TodoService.updateTodo(id, data)
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    setTimeout( async () => {
      setTodos((prev) => prev.filter((t) => t._id !== id));
      setTotalTodos((n) => n - 1);
      setDeletingId(null);
       await TodoService.deleteTodo(id)
    }, 300);
  }

  function handleCycleStatus(todo: Todo) {
    const next =
      STATUS_CYCLE[
        (STATUS_CYCLE.indexOf(todo.status) + 1) % STATUS_CYCLE.length
      ];
    setTodos((prev) =>
      prev.map((t) =>
        t._id === todo._id
          ? { ...t, status: next, updatedAt: new Date().toISOString() }
          : t
      )
    );
    // TODO: await TodoService.updateTodo(todo._id, { status: next })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TodoHeader totalTodos={totalTodos} onAdd={() => setIsAdding(true)} />

      <div className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-4">
        <TodoFilters active={filter} counts={counts} onChange={setFilter} />

        {isAdding && (
          <TodoAddForm onAdd={handleAdd} onCancel={() => setIsAdding(false)} />
        )}

        {/* Loading bar */}
        {isLoading && (
          <div className="flex items-center justify-center gap-2 py-3 text-sm text-indigo-600 bg-indigo-50 rounded-xl border border-indigo-100">
            <LoadingOutlined />
            Loading…
          </div>
        )}

        {/* List */}
        <div
          className={`transition-opacity duration-200 ${
            isLoading ? "opacity-40 pointer-events-none" : "opacity-100"
          }`}
        >
          {filtered.length === 0 ? (
            <TodoEmpty filter={filter} />
          ) : (
            <ul className="flex flex-col gap-2">
              {filtered.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  isEditing={editingId === todo._id}
                  isDeleting={deletingId === todo._id}
                  onEdit={setEditingId}
                  onCancelEdit={() => setEditingId(null)}
                  onSave={handleSave}
                  onDelete={handleDelete}
                  onCycleStatus={handleCycleStatus}
                />
              ))}
            </ul>
          )}
        </div>

        {/* Pagination */}
        <TodoPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalTodos={totalTodos}
          isLoading={isLoading}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}