import Input from "@/app/components/Input";
import { Mail, Lock, User } from "lucide-react";
import Link from "next/link";
import { FormEventHandler, useState } from "react";

interface RegisterFormProps {
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export default function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [formData, setFormData] = useState({
    nickname: "",
    email: "",
    password: "",
  });

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <Input
        label="닉네임"
        icon={User}
        type="text"
        placeholder="V-Market에서 사용할 이름"
        onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
      />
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
    </form>
  );
}
