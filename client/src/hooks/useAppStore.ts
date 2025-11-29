import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Todo {
  id: string;
  task: string;
  dueDate: string;
  isCompleted: boolean;
  isAutomatic: boolean;
}

interface AppState {
  sidebarOpen: boolean;
  theme: "light" | "dark";
  notifications: Array<{
    id: string;
    message: string;
    type: "success" | "error" | "info" | "warning";
  }>;
  todos: Todo[];
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: "light" | "dark") => void;
  addNotification: (
    message: string,
    type: "success" | "error" | "info" | "warning"
  ) => void;
  removeNotification: (id: string) => void;
  addTodo: (task: string, dueDate: string, isAutomatic: boolean) => void;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      theme: "light",
      notifications: [],
      todos: [
        {
          id: "auto-1",
          task: "Verificar a idade dos grupos para abate",
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          isCompleted: false,
          isAutomatic: true,
        },
      ],
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setTheme: (theme) => set({ theme }),
      addNotification: (message, type) =>
        set((state) => ({
          notifications: [
            ...state.notifications,
            {
              id: Date.now().toString(),
              message,
              type,
            },
          ],
        })),
      removeNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),
      addTodo: (task, dueDate, isAutomatic) =>
        set((state) => ({
          todos: [
            ...state.todos,
            {
              id: Date.now().toString(),
              task,
              dueDate,
              isCompleted: false,
              isAutomatic,
            },
          ],
        })),
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
          ),
        })),
      removeTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        })),
    }),
    {
      name: "app-store",
    }
  )
);
