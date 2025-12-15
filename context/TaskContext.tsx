import { createContext, useState } from 'react';
import { Task } from '../models/Task';


interface TaskContextType {
tasks: Task[];
addTask: (task: Task) => void;
toggleTask: (id: string) => void;
deleteTask: (id: string) => void;
}


export const TaskContext = createContext<TaskContextType>({} as TaskContextType);
export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
    const addTask = (task: Task) => {
        setTasks((prevTasks) => [...prevTasks, task]);
    };

    const toggleTask = (id: string) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };
    const deleteTask = (id: string) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    }
    return (
        <TaskContext.Provider value={{ tasks, addTask, toggleTask, deleteTask }}>
            {children}
        </TaskContext.Provider>
    );
}
