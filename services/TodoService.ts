import requests from "./httpService";
import { Todo, TodoResponse, TodoPaginatedResponse } from "@/types/todo";



const TodoService = {
  getTodos: (page: number = 1,userId?:string) =>
    requests.get<TodoPaginatedResponse>(`/todo/getTodos?page=${page}&userId=${userId}`)  ,

  

  addTodo: (data: any) => requests.post("/todo/createTodo", data),


  updateTodo: (
    id: string,
    data: Partial<Todo>
  ) =>
    requests.put(
      `/todo/updateTodo/${id}`,
      data
    ),

  deleteTodo: (id: string) =>
    requests.delete(
      `/todo/deleteTodo/${id}`
    ),
};

export default TodoService;