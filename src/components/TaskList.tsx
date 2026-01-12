'use client';

import { useRouter } from "next/navigation";
import { use, useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { Task } from "../types/task";
import { TaskCard } from "./TaskCard";

export function TaskList({ promise }: { promise: Promise<Task[]> }) {
  const router = useRouter();
  const initialData = use(promise);
  
  const [tasks, setTasks] = useState<Task[]>(initialData);
  const [isPending, startTransition] = useTransition();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleUpdate = (id: number, newStatus: string) => {
    startTransition(async () => {
      try {
        const res = await fetch(`http://localhost:3333/tasks/status/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ status: newStatus }),
        });

        if (res.status === 401) {
          router.replace('/login');
          return;
        }

        setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus as any } : t));
        toast.success("Status atualizado!");
      } catch {
        toast.error("Falha ao atualizar");
      }
    });
  };

  if (!mounted) return null;

  if (tasks.length === 0) {
    return (
      <div className="py-20 text-center bg-white rounded-3xl border border-slate-100 shadow-sm">
        <p className="text-slate-400 font-bold">Nenhuma tarefa encontrada.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {tasks.map(task => (
        <TaskCard 
          key={task.id} 
          task={task} 
          isPending={isPending} 
          onUpdateStatus={handleUpdate}
          isClient={mounted}
        />
      ))}
    </div>
  );
}