'use client';

import InputField from "@/src/components/inputField";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";

const loginSchema = z.object({
    email: z.string().min(1, "O e-mail é obrigatório").email("E-mail inválido"),
    password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const router = useRouter();


    const onSubmit = async (values: LoginFormData) => {
        try {
            const request = await fetch('http://localhost:3333/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(values),
            })

            if (!request.ok) return;

            toast.success('Logado com sucesso!');
            return router.replace('/');
        } catch (error) {
            toast.error('Erro ao acessar a conta. Tente novamente.');
        }
    }

    return (
        <>
            <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Bem-vindo de volta
            </h2>
            <p className="text-slate-600 mt-2 font-medium">
                Acesse sua conta para continuar
            </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <InputField
                    label="E-mail" 
                    placeholder="seu@email.com" 
                    type="email"
                    {...register("email")}
                    error={errors.email?.message}
                />
                <InputField
                    label="Senha"
                    placeholder="********" 
                    type="password"
                    {...register("password")}
                    error={errors.password?.message}
                />
                <button type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-md transition-all active:scale-[0.99]">
                    Entrar
                </button>
            </form>

            <div className="mt-10 text-center border-t border-slate-100 pt-8">
                <p className="text-sm text-slate-600 font-medium">
                Ainda não tem uma conta?{' '}
                <Link href="/register" className="font-bold text-primary hover:text-blue-700">
                    Criar conta gratuita
                </Link>
                </p>
            </div>
        </>
    );
}