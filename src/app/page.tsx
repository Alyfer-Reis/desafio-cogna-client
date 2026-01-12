'use client';


import { Loader2, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import { toast } from "sonner";
import { TaskList } from "../components/TaskList";
import { Task } from "../types/task";

async function getTasks(): Promise<Task[]> {
  const res = await fetch(`http://localhost:3333/tasks`, {
    cache: 'no-store',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
  });

  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error('FETCH_ERROR');

  return res.json();
}


export default function DashboardPage() {
  const router = useRouter();
  
  const [tasksPromise] = useState(() => getTasks().catch(err => {
    if (err.message === 'UNAUTHORIZED') {
      router.replace('/login');
    }
    toast.error('Erro ao buscar tarefas. Tente novamente.');
    return [];
  }));

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Minhas Tarefas</h1>
            <p className="text-slate-500 font-medium mt-1">Gerenciamento profissional de atividades</p>
          </div>

          <button onClick={() => router.push('/task')} className="w-full md:w-auto bg-primary hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-blue-100 transition-all active:scale-[0.98]">
            <Plus size={20} />
            Nova Tarefa
          </button>
        </header>

        <Suspense fallback={
          <div className="flex flex-col items-center justify-center py-32 bg-white rounded-3xl border border-slate-100">
            <Loader2 className="animate-spin text-primary mb-4" size={32} />
            <p className="text-slate-500 font-bold tracking-tight text-sm">Buscando tarefas...</p>
          </div>
        }>
          <TaskList promise={tasksPromise} />
        </Suspense>
      </div>
    </main>
  );
}