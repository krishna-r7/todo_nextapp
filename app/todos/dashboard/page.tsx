"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import TodoService from "@/services/TodoService";
import TodoList from "@/components/todo/TodoList";
import type { RootState } from "@/redux/store";
import type { TodoPaginatedResponse } from "@/types/todo";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

import { useAppDispatch } from "@/redux/hooks";
import { sessionActions } from "@/redux/reducer/session";

export default function Dashboard() {
  const userId = useSelector(
    (state: RootState) => state.user.userSession?.user?.userid
  );

  const [initialData, setInitialData] =
    useState<TodoPaginatedResponse>({
      message: "",
      datas: [],
      currentPage: 1,
      totalPages: 0,
      totalTodos: 0,
    });

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        if (!userId) return;

        const data = await TodoService.getTodos(1, userId);

        console.log("data:", data);

        setInitialData(data);
      } catch (error) {
        console.log("Error:", error);
      }
    };

    fetchTodos();
  }, [userId]); // runs only when userId changes

    const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = () => {
    // clear redux state
    dispatch(sessionActions.clearSession());

    // remove cookie used by middleware
    Cookies.remove("token");

    // optional: clear persisted redux
    localStorage.removeItem("persist:root");

    // redirect to login
    router.push("/todos/login");
  };

  return (
    <div className="p-6">
      <header className="bg-zinc-900 text-white p-4 flex justify-between items-center">
        <h2 className="text-lg">TodoApp</h2>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 rounded"
        >
          Logout
        </button>
      </header>
      <TodoList initialData={initialData} />
    </div>
  );
}