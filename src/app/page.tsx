"use client";

import React from "react";
import {
  Search,
  ShoppingCart,
  Bell,
  Menu,
  User,
  Box,
  Shirt,
  Sparkles,
  Monitor,
  Palette,
  ArrowRight,
  Heart,
  Star,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

// 더미 데이터: 나중에 API 연동 시 교체
const CATEGORIES = [
  { name: "Avatars", icon: User, color: "text-blue-400" },
  { name: "Clothes", icon: Shirt, color: "text-pink-400" },
  { name: "Accessories", icon: Sparkles, color: "text-yellow-400" },
  { name: "Worlds", icon: Box, color: "text-green-400" },
  { name: "Live2D", icon: Monitor, color: "text-purple-400" },
  { name: "Textures", icon: Palette, color: "text-red-400" },
];

const FEATURED_ITEMS = [
  { id: 1, title: "Cyberpunk Girl Ver.2", creator: "NekoFactory", price: "50,000", imageColor: "bg-blue-900" },
  { id: 2, title: "Gothic Lolita Dress", creator: "AliceCloset", price: "25,000", imageColor: "bg-purple-900" },
  { id: 3, title: "Fox Ears & Tail Set", creator: "KemonoShop", price: "15,000", imageColor: "bg-orange-900" },
  { id: 4, title: "Sci-Fi Weapon Pack", creator: "MechaSmith", price: "32,000", imageColor: "bg-slate-700" },
];

// 더미 데이터: 인기 창작자 (프로필 + 대표작 3개)
const POPULAR_CREATORS = [
  {
    id: 1,
    name: "NekoFactory",
    handle: "@neko_art",
    tags: ["3D Modeling", "Unity"],
    followers: "12.5k",
    avatarColor: "bg-pink-500",
    works: ["bg-blue-800", "bg-purple-800", "bg-indigo-800"], // 대표작 썸네일 색상
  },
  {
    id: 2,
    name: "CyberSmith",
    handle: "@mecha_god",
    tags: ["Weapon", "Sci-Fi"],
    followers: "8.2k",
    avatarColor: "bg-cyan-600",
    works: ["bg-slate-700", "bg-zinc-800", "bg-neutral-800"],
  },
  {
    id: 3,
    name: "SoftVibes",
    handle: "@soft_touch",
    tags: ["Clothes", "Texture"],
    followers: "5.1k",
    avatarColor: "bg-yellow-500",
    works: ["bg-red-900", "bg-orange-800", "bg-amber-900"],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white selection:bg-purple-500 selection:text-white">
      {/* 1. 네비게이션 바 (Sticky Header) */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0f172a]/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-lg">
              V
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
              V-Market
            </span>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8 relative">
            <input
              type="text"
              placeholder="찾으시는 아바타나 에셋이 있나요?"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-full py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder:text-slate-500 transition-all"
            />
            <Search className="absolute left-4 top-2.5 h-5 w-5 text-slate-500" />
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-800 rounded-full transition-colors relative">
              <Bell className="h-5 w-5 text-slate-300" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pink-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-slate-800 rounded-full transition-colors">
              <ShoppingCart className="h-5 w-5 text-slate-300" />
            </button>

            {/* 로그인 안 했을 때 / 했을 때 분기 처리 (지금은 로그인 버튼 표시) */}
            <Link
              href="/login"
              className="hidden sm:flex px-5 py-2 bg-purple-600 hover:bg-purple-700 rounded-full text-sm font-medium transition-all shadow-lg shadow-purple-500/20"
            >
              로그인
            </Link>

            <button className="sm:hidden p-2">
              <Menu className="h-6 w-6 text-white" />
            </button>
          </div>
        </div>
      </nav>

      {/* 2. 히어로 섹션 */}
      <section className="relative w-full py-20 lg:py-32 overflow-hidden">
        {/* 배경 효과 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] -z-10"></div>

        <div className="container mx-auto px-4 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
            🎉 V-Market 그랜드 오픈 베타
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            당신의 상상력을 <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-400">
              현실로 만드는 마켓플레이스
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg mb-10">
            VRChat 아바타부터 유니티 에셋, Live2D 모델까지. <br />
            검증된 크리에이터들의 작품을 3D 뷰어로 확인하고 안전하게 거래하세요.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center ">
            <button className="px-8 py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors w-full sm:w-auto flex items-center justify-center">
              마켓 둘러보기 <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. 카테고리 섹션 */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-xl font-bold mb-6 flex items-center">
          <span className="w-1 h-6 bg-purple-500 rounded-full mr-3"></span>
          카테고리별 모아보기
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              className="group cursor-pointer bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-purple-500/50 rounded-2xl p-6 flex flex-col items-center justify-center transition-all duration-300"
            >
              <cat.icon className={`h-8 w-8 mb-3 ${cat.color} group-hover:scale-110 transition-transform`} />
              <span className="text-slate-300 font-medium group-hover:text-white">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 인기 상품 섹션 (카드 리스트) */}
      <section className="container mx-auto px-4 py-12 pb-32">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">🔥 이번 주 인기 에셋</h2>
          <a href="#" className="text-sm text-purple-400 hover:text-purple-300">
            전체보기 &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group bg-slate-800/40 rounded-2xl border border-slate-700 hover:border-purple-500/50 overflow-hidden transition-all hover:shadow-2xl hover:shadow-purple-500/10"
            >
              {/* 썸네일 영역 (이미지 대신 색상 박스) */}
              <div className={`aspect-[4/3] ${item.imageColor} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                {/* 찜하기 버튼 */}
                <button className="absolute top-3 right-3 p-2 bg-black/40 backdrop-blur-sm rounded-full text-white/70 hover:text-pink-500 hover:bg-white transition-all">
                  <Heart className="h-5 w-5" />
                </button>
                {/* 3D 뷰어 뱃지 */}
                <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-xs font-bold text-white flex items-center">
                  <Box className="w-3 h-3 mr-1 text-purple-400" /> 3D View
                </div>
              </div>

              {/* 정보 영역 */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg text-white group-hover:text-purple-400 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-400 mb-4 flex items-center">
                  by <span className="text-slate-300 ml-1 hover:underline cursor-pointer">{item.creator}</span>
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-white">
                    {item.price}
                    <span className="text-sm font-normal text-slate-400 ml-0.5">원</span>
                  </div>
                  <div className="flex text-yellow-500 text-xs">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="ml-1 text-slate-300">4.9 (120)</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* 3.5 인기 창작자 섹션 (NEW) */}
        <div className="w-full py-12 bg-slate-900/50 border-y border-white/5">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold mb-1">👑 Featured Creators</h2>
                <p className="text-slate-400 text-sm">지금 가장 핫한 금손 크리에이터를 만나보세요.</p>
              </div>
              <a href="#" className="text-sm text-purple-400 hover:text-purple-300 font-medium">
                전체 작가 보기 &rarr;
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {POPULAR_CREATORS.map((creator) => (
                <div
                  key={creator.id}
                  className="bg-slate-800 rounded-2xl p-5 border border-slate-700 hover:border-purple-500 transition-all group"
                >
                  {/* 상단: 프로필 정보 */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {/* 프로필 이미지 */}
                      <div
                        className={`w-12 h-12 rounded-full ${creator.avatarColor} border-2 border-slate-900 flex items-center justify-center text-lg font-bold shadow-lg`}
                      >
                        {creator.name[0]}
                      </div>
                      <div>
                        <h3 className="font-bold text-white leading-tight flex items-center gap-1">
                          {creator.name}
                          {/* 인증 마크 */}
                          <CheckCircle2 className="w-3 h-3 text-blue-400" />
                        </h3>
                        <p className="text-xs text-slate-400">{creator.handle}</p>
                      </div>
                    </div>
                    <button className="px-4 py-1.5 bg-purple-600/10 text-purple-400 border border-purple-600/50 rounded-full text-xs font-bold hover:bg-purple-600 hover:text-white transition-colors">
                      Follow
                    </button>
                  </div>

                  {/* 태그 & 스탯 */}
                  <div className="flex items-center gap-2 mb-4 text-xs">
                    {creator.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-slate-700 rounded text-slate-300">
                        #{tag}
                      </span>
                    ))}
                    <span className="ml-auto flex items-center text-slate-400">
                      <Heart className="w-3 h-3 mr-1 fill-current" /> {creator.followers}
                    </span>
                  </div>

                  {/* 하단: 대표작 미리보기 (3개) */}
                  <div className="grid grid-cols-3 gap-2">
                    {creator.works.map((color, idx) => (
                      <div
                        key={idx}
                        className={`aspect-square rounded-lg ${color} relative overflow-hidden group-hover:opacity-100 opacity-80 transition-opacity`}
                      >
                        {/* 실제 구현시 <img src="..." /> */}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 푸터 */}
      <footer className="border-t border-slate-800 bg-[#0b1120] py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
          <div className="mb-4 md:mb-0">
            <span className="font-bold text-white text-lg mr-2">V-Market</span>© 2024 All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              이용약관
            </a>
            <a href="#" className="hover:text-white transition-colors">
              개인정보처리방침
            </a>
            <a href="#" className="hover:text-white transition-colors">
              문의하기
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
