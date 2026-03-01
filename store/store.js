import { create } from "zustand";

const baseURL = "https://jsonplaceholder.typicode.com/todos";

export const useTodo = create((set) => ({
  todos: [],
  oneTodo: {},
  getTodos: async () => {
    const response = await fetch(baseURL);
    const data = await response.json();
    const filteredData = data.slice(0, 20);

    set({ todos: filteredData });
  },
  getTodo: async (id) => {
    const response = await fetch(`${baseURL}/${id}`);
    const data = await response.json();

    set({ oneTodo: data });
  },
  postTodo: async (todo) => {
    const response = await fetch(baseURL, {
      method: "post",
      body: JSON.stringify(todo),
    });
    const data = await response.json();

    set((state) => ({
      todos: [...state.todos, data],
    }));
  },
  updateTodo: async (todo) => {
    const id = todo.id;
    const response = await fetch(`${baseURL}/${id}`, {
      method: "put",
      body: JSON.stringify(todo),
    });
    const data = await response.json();

    set((state) => ({
      todos: state.map((todo) =>
        todo.id === id ? { ...todo, ...data } : todo,
      ),
    }));
  },
  isCompleted: async () => {
    const id = todo.id;
    const response = await fetch(`${baseURL}/${id}`, {
      method: "put",
      body: JSON.stringify(todo),
    });
    const data = await response.json();

    set((state) => ({
      todos: state.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    }));
  },
  deleteTodo: async (id) => {
    await fetch(`${baseURL}/${id}`, {
      method: "delete",
    });

    set((state) => ({
      todos: state.filter((todo) => todo.id !== id),
    }));
  },
}));
