import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useTaskStore = create(
  persist(
    (set) => ({
      tasks: [],
      
      addTask: (task) => set((state) => ({
        tasks: [
          ...state.tasks, 
          { 
            id: crypto.randomUUID(), 
            status: 'pending', 
            createdAt: new Date().toISOString(),
            ...task 
          }
        ]
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id)
      })),

      toggleTaskStatus: (id) => set((state) => ({
        tasks: state.tasks.map((task) => 
          task.id === id 
            ? { ...task, status: task.status === 'pending' ? 'completed' : 'pending' } 
            : task
        )
      })),
    }),
    {
      name: 'task-manager-storage', // name of the item in the storage (must be unique)
    }
  )
);

export default useTaskStore;
