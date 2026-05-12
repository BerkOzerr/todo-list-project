import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// console.log(import.meta.env.VITE_BASE_URL);
export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
  }),
  endpoints: (builder) => ({
    getTodoList: builder.query({
      query: () => "list",
      method: "GET",
    }),
    deleteTodoById: builder.mutation({
      query: (id) => ({
        url: `delete?id=${id}`,
        method: "DELETE",
      }),
    }),
    addTodo: builder.mutation({
      query: (newTodo) => ({
        url: `save`,
        method: "POST",
        body: newTodo,
      }),
    }),
    searchTodo: builder.mutation({
      query: (todoName) => ({
        url: `search/todo?name=${todoName}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetTodoListQuery,
  useDeleteTodoByIdMutation,
  useAddTodoMutation,
  useSearchTodoMutation,
} = todoApi;
