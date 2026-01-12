import { Calendar, Edit2, Hash } from "lucide-react";
import { useRouter } from "next/navigation";
import { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  isPending: boolean;
  onUpdateStatus: (id: number, status: string) => void;
  isClient: boolean;
}

export function TaskCard({ task, isPending, onUpdateStatus, isClient }: TaskCardProps) {
    const router = useRouter();

  const statusStyles = {
    'completed': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'progress': 'bg-blue-100 text-blue-800 border-blue-200',
    'pending': 'bg-amber-100 text-amber-800 border-amber-200',
  };

  return (
    <div className={`group bg-white p-6 rounded-2xl border border-slate-200 transition-all hover:shadow-xl hover:shadow-slate-200/50 ${isPending ? 'opacity-60 grayscale-[0.5]' : ''}`}>
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="flex-1 text-left">
          {/* Badge de Status com visibilidade corrigida */}
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border mb-3 ${statusStyles[task.status]}`}>
            {task.status.toUpperCase()}
          </span>
          
          <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight">
            {task.title}
          </h3>
          <p className="text-slate-600 mt-2 text-sm font-medium leading-relaxed">
            {task.description}
          </p>
        </div>

        <div className="flex items-center gap-3 self-end md:self-start">
          <button onClick={() => router.push(`/task/${task.id}`)} className="p-2.5 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-100">
            <Edit2 size={18} />
          </button>
          
          <select 
            value={task.status}
            disabled={isPending}
            onChange={(e) => onUpdateStatus(task.id, e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold py-2.5 px-3 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer hover:bg-white transition-all"
          >
            <option value="pending">Pendente</option>
            <option value="progress">Em andamento</option>
            <option value="completed">Concluída</option>
          </select>
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-100 flex justify-between items-center text-slate-400 text-[11px] font-bold">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 uppercase tracking-wider">
            <Calendar size={13} className="text-slate-300" />
            {isClient ? new Date(task.createdAt).toLocaleDateString('pt-BR') : '--/--/----'}
          </span>
          <span className="flex items-center gap-1.5 uppercase tracking-wider">
            <Hash size={13} className="text-slate-300" />
            {task.id}
          </span>
        </div>
      </div>
    </div>
  );
}