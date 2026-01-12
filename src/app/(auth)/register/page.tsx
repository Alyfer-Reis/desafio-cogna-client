'use client';

import InputField from "@/src/components/inputField";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";


export const registerSchema = z.object({
  name: z.string().min(5, "O nome deve ter pelo menos 5 caracteres"),
  email: z.email("E-mail inválido"),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const router = useRouter();

    const onSubmit = async (values: RegisterFormData) => {
        try {
        const response = await fetch('http://localhost:3333/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(values),
        });

        if (!response.ok) return;
        toast.success('Usuário criado com sucesso!');
        router.push('/login');
        } catch (error) {
            toast.error('Erro ao criar a conta. Tente novamente.');
        }
    };

    return (
    <>
        <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Criar conta
            </h2>
            <p className="text-slate-600 mt-2 font-medium">
            Junte-se a nós e organize suas tarefas
            </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <InputField 
                label="Nome Completo" 
                {...register("name")}
                error={errors.name?.message}
                type="text" 
                placeholder="Como quer ser chamado?" 
            />
            <InputField 
                label="E-mail" 
                {...register("email")}
                error={errors.email?.message}
                type="text" 
                placeholder="seu@email.com" 
            />
            <InputField 
                label="Senha" 
                {...register("password")}
                error={errors.password?.message}
                type="password" 
                placeholder="No mínimo 6 caracteres" 
            />
            <div className="pt-2">
            <button 
                type="submit"
                className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-xl shadow-md shadow-blue-100 transition-all active:scale-[0.99]"
            >
                Começar agora
            </button>
            </div>
        </form>
        <div className="mt-10 text-center border-t border-slate-100 pt-8">
            <p className="text-sm text-slate-600 font-medium">
            Já possui uma conta?{' '}
            <Link href="/login" className="font-bold text-primary hover:text-blue-700 transition-colors">
                Fazer login
            </Link>
            </p>
        </div>
    </>
  );
}