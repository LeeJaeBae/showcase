"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Heart,
  BookOpen,
  Stethoscope,
  Flower2,
  Zap,
  Sparkles,
  Play,
  ShipIcon,
  Globe,
} from "lucide-react";

const designs = [
  {
    id: "modern-medical",
    title: "모던 의료 웹툰 경험",
    description: "틸 색상 포인트와 플로팅 네비게이션을 활용한 분할 화면 디자인",
    icon: Heart,
    gradient: "from-teal-400 to-teal-600",
    features: [
      "분할 화면 레이아웃",
      "플로팅 알약 모양 네비게이션",
      "인터랙티브 웹툰 리더",
    ],
    route: "/designs/modern-medical",
  },
  {
    id: "storytelling-portal",
    title: "스토리텔링 중심 병원 포털",
    description: "코랄과 네이비 테마의 매거진 스타일 편집 디자인",
    icon: BookOpen,
    gradient: "from-coral-400 to-pink-500",
    features: ["매거진 레이아웃", "챕터 내비게이션", "패럴랙스 스크롤링"],
    route: "/designs/storytelling",
  },
  {
    id: "clinical-comic",
    title: "깔끔한 임상 코믹 통합 디자인",
    description: "병원 그린 색상과 만화 요소를 활용한 미니멀리스트 디자인",
    icon: Stethoscope,
    gradient: "from-green-400 to-green-600",
    features: ["플립 카드", "캐릭터 가이드", "말풍선"],
    route: "/designs/clinical",
  },
  {
    id: "warm-healthcare",
    title: "따뜻한 헬스케어 여정",
    description: "라벤더와 피치 색상의 부드러운 유기적 형태 디자인",
    icon: Flower2,
    gradient: "from-purple-400 to-pink-400",
    features: ["유기적 형태", "모바일 우선", "여정 마일스톤"],
    route: "/designs/warm",
  },
  {
    id: "interactive-narrative",
    title: "인터랙티브 의료 내러티브",
    description: "네온 포인트가 돋보이는 다크모드 사이버펑크 미학",
    icon: Zap,
    gradient: "from-purple-600 to-cyan-500",
    features: ["다크 모드", "인터랙티브 패널", "수직 타임라인"],
    route: "/designs/cyberpunk",
  },
  {
    id: "premium-hospital",
    title: "프리미엄 병원 웹사이트",
    description:
      "고급스러운 다크 테마와 3D 인터랙티브 애니메이션을 활용한 병원 웹사이트",
    icon: Sparkles,
    gradient: "from-blue-600 via-cyan-500 to-purple-600",
    features: ["3D 애니메이션", "인터랙티브 요소", "프리미엄 디자인"],
    route: "/designs/premium-hospital",
  },
  {
    id: "webtoon-hospital",
    title: "인터랙티브 웹툰 병원",
    description:
      "줌, 패닝, 자동재생 기능을 갖춘 웹툰 뷰어가 통합된 병원 웹사이트",
    icon: Play,
    gradient: "from-sky-500 to-blue-600",
    features: ["웹툰 뷰어", "줌/패닝 기능", "스토리텔링"],
    route: "/designs/webtoon-hospital",
  },
];

const servicesResult = [
  {
    id: "ulleung-sketch",
    title: "울릉스케치",
    description: "울릉스케치 총괄 제작 - 더비스포크 웹팀",
    icon: ShipIcon,
    gradient: "from-sky-500 to-blue-600",
    features: ["총괄 제작", "더비스포크 웹팀", "주식회사 화성컴퍼니"],
    route: "https://www.ulleung-sketch.com",
  },
  {
    id: "e-globalzone",
    title: "영진전문대학교 e-globalzone",
    description: "e-globalzone 리액트, 프론트엔드 개발",
    icon: Globe,
    gradient: "from-sky-500 to-blue-600",
    features: ["리액트, 프론트엔드 개발"],
    route: "https://gzone.yju.ac.kr",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                더비스포크 웹팀 쇼케이스
              </h1>
              <p className="text-gray-600 mt-1">
                더비스포크 웹팀에서 제작한 쇼케이스 입니다.
              </p>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
                React
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                Next.js
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                Tailwind
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {/* showcase header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">쇼케이스 소개</h2>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {designs.map((design, index) => {
            const Icon = design.icon;
            return (
              <motion.div
                key={design.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={design.route}>
                  <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer">
                    {/* Gradient Header */}
                    <div
                      className={`h-32 bg-gradient-to-br ${design.gradient} relative`}
                    >
                      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
                      <Icon className="absolute bottom-4 right-4 w-12 h-12 text-white opacity-50" />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {design.title}
                      </h2>
                      <p className="text-gray-600 mb-4 text-sm">
                        {design.description}
                      </p>

                      {/* Features */}
                      <div className="space-y-2 mb-4">
                        {design.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center text-sm text-gray-500"
                          >
                            <span className="w-2 h-2 bg-gray-300 rounded-full mr-2" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      {/* View Button */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-600 group-hover:text-blue-700">
                          디자인 보기 →
                        </span>
                        <span className="text-xs text-gray-400">
                          디자인 {index + 1}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Info Section */}
        <motion.div
          className="mt-16 bg-white rounded-xl shadow-lg p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            쇼케이스 소개
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-600">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                프로젝트 요구사항
              </h3>
              <ul className="space-y-1 text-sm">
                <li>• 4페이지 구조 (메인, 스토리, 정보, 웹툰)</li>
                <li>• 2개 웹툰 에피소드 통합</li>
                <li>• 모든 기기를 위한 반응형 디자인</li>
                <li>• 모던한 애니메이션과 인터랙션</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">기술 스택</h3>
              <ul className="space-y-1 text-sm">
                <li>• Next.js 14 (App Router)</li>
                <li>• TypeScript (타입 안전성)</li>
                <li>• Tailwind CSS (스타일링)</li>
                <li>• Framer Motion (애니메이션)</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </main>

      {/* services result */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">서비스 결과</h2>
      </div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {servicesResult.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={service.route}>
                  <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer">
                    {/* Gradient Header */}
                    <div
                      className={`h-32 bg-gradient-to-br ${service.gradient} relative`}
                    >
                      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
                      <Icon className="absolute bottom-4 right-4 w-12 h-12 text-white opacity-50" />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-gray-600 mb-4 text-sm">
                        {service.description}
                      </p>

                      {/* Features */}
                      <div className="space-y-2 mb-4">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center text-sm text-gray-500"
                          >
                            <span className="w-2 h-2 bg-gray-300 rounded-full mr-2" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      {/* View Button */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-600 group-hover:text-blue-700">
                          서비스 보기 →
                        </span>
                        <span className="text-xs text-gray-400">
                          서비스 {index + 1}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            더비스포크 웹팀 © 2025 all rights reserved
          </p>
          <p className="text-sm text-gray-500 mt-2">
            해당 쇼케이스는 더비스포크 웹팀에서 제작한 쇼케이스 입니다. 저작권은
            더비스포크 웹팀에 있습니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
