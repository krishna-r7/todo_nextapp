
export interface TodoResponse {
  success: boolean;
  datas: Todo[];
}


export type TodoStatus = "Pending" | "In Progress" | "Completed";

export interface Todo {
  _id: string;
  title: string;
  description: string;
  status: TodoStatus;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

export const STATUS_CONFIG: Record<
  TodoStatus,
  { label: string; badge: string; dot: string }
> = {
  Pending: {
    label: "Pending",
    badge: "bg-amber-50 text-amber-700 border border-amber-200",
    dot: "bg-amber-400",
  },
  "In Progress": {
    label: "In Progress",
    badge: "bg-blue-50 text-blue-700 border border-blue-200",
    dot: "bg-blue-400",
  },
  Completed: {
    label: "Completed",
    badge: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    dot: "bg-emerald-500",
  },
};

export const STATUS_CYCLE: TodoStatus[] = ["Pending", "In Progress", "Completed"];
export const FILTERS = ["All"] as const;
// export const FILTERS = ["All", "Pending", "In Progress", "Completed"] as const;
export type FilterType = (typeof FILTERS)[number];


export interface TodoPaginatedResponse {
  message: string;
  datas: Todo[];
  currentPage: number;
  totalPages: number;
  totalTodos: number;
}