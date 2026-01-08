import { LucideIcon } from "lucide-react";
import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: LucideIcon;
}

export default function Input({ label, icon: Icon, ...rest }: InputProps) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-slate-300 ml-1">{label}</label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-slate-500 group-focus-within:text-purple-500 transition-colors" />
        </div>
        <input
          {...rest}
          className="block w-full pl-10 pr-3 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder:text-slate-500 text-white"
        />
      </div>
    </div>
  );
}
