"use client";

import { CheckSquareOutlined } from "@ant-design/icons";
import { FilterType } from "./types";

interface TodoEmptyProps {
  filter: FilterType;
}

export default function TodoEmpty({ filter }: TodoEmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
      <CheckSquareOutlined className="text-5xl mb-4 opacity-40" />
      <p className="font-semibold text-gray-500 text-sm">No tasks here</p>
      <p className="text-xs mt-1">
        {filter === "All"
          ? "Add a task to get started"
          : `No "${filter}" tasks found`}
      </p>
    </div>
  );
}
