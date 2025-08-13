"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Stethoscope, Heart, Brain, Baby, Eye, Bone, MessageCircle, Star, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Button Component
const Button = ({ children, variant = "primary", className = "", ...props }: any) => {
  const variants: { [key: string]: string } = {
    primary: "bg-green-500 text-white hover:bg-green-600",
    secondary: "bg-yellow-400 text-gray-800 hover:bg-yellow-500",
    ghost: "text-gray-600 hover:bg-gray-100"
  }
  const variantClass = variants[variant] || variants.primary
  return (
    <button className={cn("px-4 py-2 rounded-lg transition-all font-medium", variantClass, className)} {...props}>
      {children}
    </button>
  )
}

// Speech Bubble Component
const SpeechBubble = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={cn("relative", className)}>
      <div className="bg-white border-2 border-green-600 rounded-2xl p-3 shadow-lg relative">
        {children}
        <div className="absolute top-1/2 -translate-y-1/2 -left-2 w-0 h-0 border-r-[12px] border-r-green-600 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent" />
      </div>
    </div>
  )
}

// Webtoon Character Component
const WebtoonCharacter = ({ name, role, avatar, message }: any) => {
  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 border-4 border-green-600 flex items-center justify-center text-2xl shadow-lg">
          {avatar}
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
          <Star className="w-3 h-3 text-white" />
        </div>
      </div>
      <div className="flex-1">
        <SpeechBubble>
          <div className="text-sm">
            <div className="font-bold text-green-700 mb-1">{name}</div>
            <div className="text-xs text-green-600 mb-2">{role}</div>
            <div className="text-gray-700">{message}</div>
          </div>
        </SpeechBubble>
      </div>
    </div>
  )
}

export default function ClinicalDesign() {
  const [activeTab, setActiveTab] = useState("departments")
  
  const departments = [
    {
      id: 1,
      name: "심장내과",
      icon: Heart,
      description: "심장 및 심혈관 치료",
      character: {
        name: "하트 박사",
        role: "심장내과 전문의",
        avatar: "❤️",
        message: "당신의 심장 건강을 돌보는 것이 저의 전문 분야입니다!"
      },
      color: "from-red-400 to-red-500"
    },
    {
      id: 2,
      name: "신경과",
      icon: Brain,
      description: "뇌 및 신경계",
      character: {
        name: "마인드 박사",
        role: "신경과 전문의", 
        avatar: "🧠",
        message: "당신의 뇌 건강은 안전합니다!"
      },
      color: "from-purple-400 to-purple-500"
    },
  ]
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
      {/* Back Button */}
      <Link href="/" className="fixed top-4 left-4 z-50">
        <Button variant="ghost">
          <ChevronLeft className="w-4 h-4 mr-2" />
          쇼케이스로 돌아가기
        </Button>
      </Link>
      
      {/* Header */}
      <header className="bg-white border-b-4 border-green-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-green-700">그린밸리 병원</h1>
                <p className="text-sm text-green-600">당신의 건강을 돌보는 병원</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <SpeechBubble className="inline-block">
              <div className="text-lg font-semibold text-green-700">
                <MessageCircle className="inline w-5 h-5 mr-2" />
                그린밸리 병원에 오신 것을 환영합니다!
              </div>
            </SpeechBubble>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-green-700 mb-6">
            당신의 건강, 우리의 <span className="text-yellow-500">사명</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            개인 맞춤형 세계 수준의 헬스케어를 경험해보세요.
          </p>
        </div>
      </section>
      
      {/* Departments with Characters */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-green-700 text-center mb-12">진료 과목</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {departments.map((dept) => {
              const Icon = dept.icon
              return (
                <motion.div
                  key={dept.id}
                  className="bg-white rounded-xl border-2 border-green-200 p-6"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center mb-6">
                    <div className={cn("w-16 h-16 rounded-full bg-gradient-to-br flex items-center justify-center text-white", dept.color)}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-900">{dept.name}</h3>
                      <p className="text-gray-600">{dept.description}</p>
                    </div>
                  </div>
                  
                  <WebtoonCharacter
                    name={dept.character.name}
                    role={dept.character.role}
                    avatar={dept.character.avatar}
                    message={dept.character.message}
                  />
                  
                  <div className="mt-6 flex gap-3">
                    <Button className="flex-1">진료 예약</Button>
                    <Button variant="secondary" className="flex-1">자세히 보기</Button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-green-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© 2024 그린밸리 병원. 모든 권리 보호.</p>
        </div>
      </footer>
    </div>
  )
}