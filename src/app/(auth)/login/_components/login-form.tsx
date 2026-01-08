import Input from "@/app/components/Input";
import { Mail, Lock } from "lucide-react";
import Link from "next/link";
import { FormEventHandler, useState } from "react";

interface LoginFormProps {
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export default function LoginForm({ onSubmit }: LoginFormProps) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <Input
        label="이메일"
        icon={Mail}
        type="email"
        placeholder="example@vmarket.com"
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <Input
        label="비밀번호"
        icon={Lock}
        type="password"
        placeholder="••••••••"
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
      />
      <div className="flex justify-end -mt-3">
        <Link href="#" className="text-xs text-purple-400 hover:text-purple-300 transition-colors">
          비밀번호를 잊으셨나요?
        </Link>
      </div>
    </form>
  );
}
