"use client";

import React, { useState, useRef, Activity } from "react";
import { Mail, Lock, User, ArrowRight, Chrome, CheckCircle2, Camera, X } from "lucide-react";
import TabButton from "./_components/tab-button";
import Link from "next/link";
import Input from "@/app/components/Input";
import LoginForm from "./_components/login-form";
import RegisterForm from "./_components/register-form";

// 카카오 로고 컴포넌트 (Lucide에 없으므로 직접 SVG 구현)
const KakaoLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-2">
    <path d="M12 3C6.48 3 2 6.48 2 10.76C2 13.66 3.96 16.2 6.84 17.54C6.67 18.15 6.32 19.41 6.27 19.59C6.22 19.78 6.42 19.88 6.57 19.78C7.54 19.14 10.15 17.38 11.23 16.63C11.49 16.65 11.74 16.66 12 16.66C17.52 16.66 22 13.18 22 8.9C22 4.62 17.52 3 12 3Z" />
  </svg>
);

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 폼 상태 관리
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    nickname: "",
    profileImage: null as File | null, // 파일 객체 저장
  });

  // 이미지 업로드 핸들러
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, profileImage: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation(); // 부모 클릭 방지
    setProfilePreview(null);
    setFormData({ ...formData, profileImage: null });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(isLogin ? "로그인 요청" : "회원가입 요청", formData);
    // TODO: 백엔드 전송 시 formData 객체 대신 new FormData()를 사용하여 멀티파트 전송 필요
  };

  const tabOnChange = () => setIsLogin(!isLogin);

  return (
    <div className="min-h-screen flex w-full bg-[#0f172a] text-white selection:bg-purple-500 selection:text-white">
      {/* 왼쪽: 입력 폼 섹션 */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 transition-all duration-500">
        <div className="w-full max-w-md space-y-8">
          {/* 헤더 */}
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
              V-Market
            </h1>
            <p className="text-slate-400">
              {isLogin ? "다양한 오브젝트를 확인해보세요." : "새로운 크리에이터가 되어보세요."}
            </p>
          </div>

          {/* 탭 버튼 */}
          <TabButton isLogin={isLogin} onClick={tabOnChange} />

          {/* 폼 영역 */}
          {/* 프로필 이미지 업로드 (회원가입 시에만 표시) */}
          <div
            className={`flex justify-center transition-all duration-500 ease-in-out overflow-hidden ${
              isLogin ? "max-h-0 opacity-0 mb-0" : "max-h-40 opacity-100 mb-4"
            }`}
          >
            <div
              className="relative group cursor-pointer w-28 h-28 rounded-full border-2 border-dashed border-slate-600 hover:border-purple-500 flex items-center justify-center bg-slate-800/50 overflow-hidden transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {profilePreview ? (
                <>
                  <img src={profilePreview} alt="Profile Preview" className="w-full h-full object-cover" />
                  {/* 이미지 삭제 버튼 */}
                  <div
                    onClick={handleRemoveImage}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="text-white w-8 h-8" />
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center text-slate-400 group-hover:text-purple-400 transition-colors">
                  <Camera className="w-8 h-8 mb-1" />
                  <span className="text-xs">사진 추가</span>
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
            </div>
          </div>

          {/* 닉네임 (회원가입 시에만 표시) */}
          {isLogin ? <LoginForm onSubmit={handleSubmit} /> : <RegisterForm onSubmit={handleSubmit} />}

          {/* 제출 버튼 */}
          <button
            type="submit"
            className="w-full flex items-center justify-center py-3.5 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-xl shadow-lg shadow-purple-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {isLogin ? "로그인하기" : "V-Market 시작하기"}
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
          {/* </form> */}

          {/* 소셜 로그인 구분선 */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#0f172a] text-slate-500">Or continue with</span>
            </div>
          </div>

          {/* 소셜 로그인 버튼 (구글 / 카카오) */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center py-2.5 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors text-slate-300 hover:text-white">
              <Chrome className="h-5 w-5 mr-2" />
              Google
            </button>
            <button className="flex items-center justify-center py-2.5 bg-[#FEE500] text-[#3c1e1e] border border-[#FEE500] rounded-xl hover:bg-[#ebd400] transition-colors font-medium">
              <KakaoLogo />
              Kakao
            </button>
          </div>
        </div>
      </div>

      {/* 오른쪽: 비주얼/이미지 섹션 (텍스트 수정 반영) */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 from-purple-900/40 to-slate-900 z-10"></div>
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl"></div>

        <div className="relative z-20 flex flex-col justify-center items-start px-16 w-full h-full">
          <div className="bg-slate-800/30 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-2xl max-w-lg">
            <h2 className="text-3xl font-bold mb-4 text-white">
              Create Your <br />
              <span className="text-purple-400">Own Universe</span>
            </h2>
            <p className="text-slate-300 mb-6 leading-relaxed">
              V-Market은 크리에이터와
              <br />
              유니티, 전용 의상/액세서리를 원하는 여러분들을 연결합니다.
              <br />
              3D 모델, Live2D, 각종 에셋을 쉽고 안전하게 거래하세요.
            </p>

            <div className="space-y-3">
              <div className="flex items-center text-slate-300">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span>검증된 크리에이터의 고퀄리티 에셋</span>
              </div>
              <div className="flex items-center text-slate-300">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span>웹에서 바로 확인하는 3D 미리보기</span>
              </div>
              <div className="flex items-center text-slate-300">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span>안전한 1:1 커미션 시스템</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
