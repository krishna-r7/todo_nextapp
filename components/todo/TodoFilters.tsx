"use client";

import {
  AppstoreOutlined,
  ClockCircleOutlined,
  SyncOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { FILTERS, FilterType } from "@/types/todo";

interface TodoFiltersProps {
  active: FilterType;
  counts: Record<FilterType, number>;
  onChange: (f: FilterType) => void;
}

const FILTER_ICONS: Record<FilterType, React.ReactNode> = {
  All: <AppstoreOutlined />,
  // Pending: <ClockCircleOutlined />,
  // "In Progress": <SyncOutlined />,
  // Completed: <CheckCircleOutlined />,
};

export default function TodoFilters({ active, counts, onChange }: TodoFiltersProps) {
  return (
    <div className="flex gap-1.5 bg-white border border-gray-100 rounded-2xl p-1.5 shadow-sm">
      {FILTERS.map((f) => {
        const isActive = active === f;
        return (
          <button
            key={f}
            onClick={() => onChange(f)}
            className={`flex flex-1 items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition-all whitespace-nowrap
              ${isActive
                ? "bg-gray-900 text-white shadow-sm"
                : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
              }`}
          >
            <span className="text-sm">{FILTER_ICONS[f]}</span>
            <span>{f}</span>
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full ${
                isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
              }`}
            >
              {counts[f]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
