'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, LayoutGrid, Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Task } from '@/src/types/task';
import z from 'zod';
import InputField from './inputField';


interface TaskFormProps {
  taskToEdit?: Task | null;
}

interface TaskFormProps {
  taskToEdit?: Task | null;
}

const taskSchema = z.object({
  title: z.string().min(5, "O título deve ter pelo menos 5 caracteres"),
  description: z.string().min(10, "A descrição deve ter pelo menos 10 caracteres"),
});

export type TaskFormData = z.infer<typeof taskSchema>;


export function TaskForm({ taskToEdit = null }: TaskFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const isEditing = !!taskToEdit;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: taskToEdit?.title || '',
      description: taskToEdit?.description || '',
    },
  });

  const onSubmit = (data: TaskFormData) => {
    startTransition(async () => {
      try {
        const url = isEditing 
          ? `http://localhost:3333/tasks/${taskToEdit.id}` 
          : 'http://localhost:3333/tasks';
        
        const res = await fetch(url, {
          method: isEditing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(data),
        });

        if (res.status === 401) {
          router.push('/login');
          return;
        }

        if (!res.ok) throw new Error();

        toast.success(isEditing ? 'Tarefa atualizada!' : 'Tarefa criada!');
        router.push('/');
        router.refresh();
      } catch (error) {
        toast.error('Erro ao salvar tarefa.');
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-sm mb-8 transition-colors group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          VOLTAR
        </button>

        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          <div className="bg-slate-900 p-10 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 bg-blue-500/20 rounded-xl backdrop-blur-md border border-white/10">
                  <LayoutGrid size={22} className="text-blue-400" />
                </div>
                <span className="text-blue-400 font-bold text-[11px] uppercase tracking-[0.3em]">Cogna System</span>
              </div>
              <h2 className="text-4xl font-black tracking-tighter italic">
                {isEditing ? 'EDITAR TAREFA' : 'NOVA TAREFA'}
              </h2>
            </div>
            <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-blue-600/20 to-transparent" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-12 space-y-8">
            <InputField
              label="Título da Atividade"
              placeholder="Ex: Finalizar relatório"
              error={errors.title?.message}
              {...register('title')}
            />

            <div className="flex flex-col gap-1.5 w-full text-left">
              <label className="text-sm font-bold text-slate-700 ml-1">Descrição Detalhada</label>
              <textarea
                {...register('description')}
                rows={6}
                placeholder="Detalhes da tarefa..."
                className={`w-full px-4 py-4 rounded-2xl bg-slate-50 border transition-all outline-none text-slate-900 placeholder:text-slate-400 resize-none ${
                  errors.description ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10'
                }`}
              />
              {errors.description && <span className="text-xs text-red-500 ml-1 font-semibold">{errors.description.message}</span>}
            </div>

            <div className="flex items-center justify-end gap-6 pt-6 border-t border-slate-50">
              <button type="button" onClick={() => router.back()} className="text-slate-400 hover:text-slate-600 font-bold text-sm">CANCELAR</button>
              <button
                type="submit"
                disabled={isPending}
                className="flex items-center gap-3 bg-primary hover:bg-blue-700 disabled:bg-slate-300 text-white font-black py-4 px-12 rounded-2xl shadow-xl shadow-primary/25 transition-all active:scale-[0.97] min-w-[220px] justify-center"
              >
                {isPending ? <Loader2 className="animate-spin" size={22} /> : <><Save size={20} />{isEditing ? 'SALVAR' : 'CRIAR'}</>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}