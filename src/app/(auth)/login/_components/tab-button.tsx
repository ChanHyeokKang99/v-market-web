"use client";

interface TabButtonProps {
  isLogin: Boolean;
  onClick: any;
}

export default function TabButton({ isLogin, onClick }: TabButtonProps) {
  //   const [isLogin, setIsLogin] = useState(isSatae);
  return (
    <div className="flex bg-slate-800/50 p-1 rounded-xl backdrop-blur-sm border border-slate-700">
      <button
        onClick={onClick}
        className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
          isLogin ? "bg-slate-700 text-white shadow-lg" : "text-slate-400 hover:text-white"
        }`}
      >
        로그인
      </button>
      <button
        onClick={onClick}
        className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
          !isLogin ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "text-slate-400 hover:text-white"
        }`}
      >
        회원가입
      </button>
    </div>
  );
}
