"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Heart, Calendar, User, MessageCircle, Home, CheckCircle, Clock, Circle, Flower2, Sparkles, ChevronLeft } from "lucide-react"
import Link from "next/link"

// Button Component
const Button = ({ children, variant = "primary", className = "", ...props }: any) => {
  const variants = {
    primary: "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600",
    outline: "border-2 border-purple-300 text-purple-600 hover:bg-purple-50",
    ghost: "text-gray-600 hover:bg-gray-100"
  } as const
  return (
    <button className={cn("px-6 py-3 rounded-full font-semibold transition-all", variants[variant as keyof typeof variants], className)} {...props}>
      {children}
    </button>
  )
}

// Journey Milestone Component
const JourneyMilestone = ({ item, index }: any) => {
  const getStatusConfig = (status: string) => {
    const configs: any = {
      completed: {
        progressColor: "bg-gradient-to-r from-purple-400 to-pink-400",
        borderColor: "border-purple-200",
        badgeBg: "bg-purple-100",
        badgeText: "text-purple-700"
      },
      current: {
        progressColor: "bg-gradient-to-r from-pink-400 to-orange-400",
        borderColor: "border-pink-200",
        badgeBg: "bg-pink-100",
        badgeText: "text-pink-700"
      },
      upcoming: {
        progressColor: "bg-gradient-to-r from-orange-300 to-yellow-300",
        borderColor: "border-orange-200",
        badgeBg: "bg-orange-100",
        badgeText: "text-orange-700"
      }
    }
    return configs[status || "upcoming"]
  }
  
  const config = getStatusConfig(item.status)
  const IconComponent = item.status === "completed" ? CheckCircle : item.status === "current" ? Clock : Circle
  
  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <div className="flex items-start gap-6">
        <div className="relative flex-shrink-0">
          <div className="w-20 h-20 rounded-[60% 40% 30% 70% / 60% 30% 70% 40%] bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
            {item.image ? (
              <img src={item.image} alt={item.title} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-lg" />
            ) : (
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
                <IconComponent className="w-6 h-6 text-purple-500" />
              </div>
            )}
          </div>
        </div>
        
        <div className="flex-1">
          <div className={cn("border-2 rounded-2xl p-6 bg-white/80 backdrop-blur-sm transition-all hover:shadow-xl", config.borderColor)}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  {item.category && <span className="font-semibold text-purple-600">{item.category}</span>}
                  {item.date && <span className="text-gray-500">{item.date}</span>}
                </div>
              </div>
              <span className={cn("px-3 py-1 rounded-full text-xs font-semibold", config.badgeBg, config.badgeText)}>
                {item.status ? item.status.charAt(0).toUpperCase() + item.status.slice(1) : "Upcoming"}
              </span>
            </div>
            
            <p className="text-gray-700 leading-relaxed mb-4">{item.description}</p>
            
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className={cn("h-full rounded-full", config.progressColor)}
                initial={{ width: 0 }}
                animate={{ width: item.status === "completed" ? "100%" : item.status === "current" ? "65%" : "25%" }}
                transition={{ duration: 1.5, delay: index * 0.2 + 0.8 }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function WarmHealthcareDesign() {
  const timelineItems = [
    {
      title: "웰니스 여정에 오신 것을 환영합니다",
      description: "우리의 따뜻한 안내로 개인 맞춤형 헬스케어 경험을 시작해보세요.",
      date: "Day 1",
      category: "시작하기",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=150&h=150&fit=crop&crop=face",
      status: "completed"
    },
    {
      title: "건강 평가 및 목표 설정",
      description: "종합적인 건강 프로필을 완성하고 의미 있는 웰니스 목표를 설정해보세요.",
      date: "Week 1",
      category: "평가",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face",
      status: "current"
    },
  ]
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-25 to-orange-50">
      {/* Back Button */}
      <Link href="/" className="fixed top-4 left-4 z-50">
        <Button variant="ghost">
          <ChevronLeft className="w-4 h-4 mr-2" />
          쇼케이스로 돌아가기
        </Button>
      </Link>
      
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="relative z-10 text-center py-16 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <Flower2 className="w-8 h-8 text-purple-500" />
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
              젠틀 케어
            </h1>
            <Flower2 className="w-8 h-8 text-pink-500" />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
          >
            전인적 웰니스를 위한 따뜻한 동반자.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button>여정 시작하기</Button>
            <Button variant="outline">더 알아보기</Button>
          </motion.div>
        </div>
      </header>
      
      {/* Journey Timeline */}
      <main className="relative pb-20">
        <div className="text-center mb-12 px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            당신의 웰니스 여정
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            더 나은 건강을 위한 개인 맞춤형 경로를 따라가보세요
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative">
            <div className="absolute left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-200 via-pink-200 to-orange-200 rounded-full" />
            
            <div className="space-y-12 relative">
              {timelineItems.map((item, index) => (
                <JourneyMilestone key={index} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </main>
      
      {/* Bottom Navigation Mock */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-purple-100">
        <div className="flex justify-around items-center py-2 px-4 max-w-md mx-auto">
          {[Home, Calendar, Heart, MessageCircle, User].map((Icon, i) => (
            <button key={i} className="p-2 rounded-2xl text-gray-500 hover:text-purple-500 transition-colors">
              <Icon className="w-6 h-6" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}