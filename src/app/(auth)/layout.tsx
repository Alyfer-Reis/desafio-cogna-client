import React from 'react';
import { Toaster } from 'sonner';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-border">
        {children}
        <Toaster position="top-right" richColors closeButton />
      </div>
    </div>
  );
}