import { InputHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  ref?: React.Ref<HTMLInputElement>;
}

export default function InputField({ label, error, ref, ...props }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full text-left">
      <label className="text-sm font-bold text-slate-700 ml-1">
        {label}
      </label>
      <input
        ref={ref}
        {...props}
        className={`
          w-full px-4 py-3 rounded-xl bg-slate-50 border transition-all outline-none
          text-slate-900 placeholder:text-slate-400
          file:bg-transparent file:text-sm file:font-medium
          autofill:shadow-[inset_0_0_0_px_white] autofill:text-slate-900
          
          ${error 
            ? 'border-red-500 focus:ring-1 focus:ring-red-500' 
            : 'border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10'
          }
        `}
      />
      {error && (
        <span className="text-xs text-red-500 ml-1 font-semibold animate-in fade-in">
          {error}
        </span>
      )}
    </div>
  );
}