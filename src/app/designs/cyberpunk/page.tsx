"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Activity, Heart, Brain, Zap, Shield, Eye, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Button Component
const Button = ({ children, variant = "primary", className = "", ...props }: any) => {
  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 to-purple-500 text-black hover:from-cyan-400 hover:to-purple-400",
    ghost: "text-gray-300 hover:bg-gray-800"
  } as const
  return (
    <button className={cn("px-6 py-3 rounded-lg font-bold transition-all", variants[variant as keyof typeof variants], className)} {...props}>
      {children}
    </button>
  )
}

// Matrix Rain Effect
const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)
    
    const chars = "01アイウエオ".split("")
    const drops: number[] = []
    const columnCount = Math.floor(canvas.width / 20)
    
    for (let i = 0; i < columnCount; i++) {
      drops[i] = Math.random() * -100
    }
    
    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      ctx.fillStyle = "#00ffff"
      ctx.font = "15px monospace"
      
      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(char, i * 20, drops[i] * 20)
        
        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i] += 0.5
      }
    }
    
    const interval = setInterval(draw, 33)
    
    return () => {
      clearInterval(interval)
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])
  
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        opacity: 0.3,
      }}
    />
  )
}

// Webtoon Panel Component
const WebtoonPanel = ({ title, description, icon, isActive, onClick }: any) => {
  return (
    <motion.div
      className={cn(
        "relative p-6 rounded-lg border-2 cursor-pointer transition-all duration-300",
        isActive
          ? "border-cyan-400 bg-gradient-to-br from-cyan-900/20 to-purple-900/20"
          : "border-gray-700 bg-gray-900/50"
      )}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        boxShadow: isActive
          ? "0 0 30px rgba(0, 255, 255, 0.3), inset 0 0 20px rgba(147, 51, 234, 0.2)"
          : "none",
      }}
    >
      <div className="flex items-center space-x-4">
        <div className={cn("p-3 rounded-full", isActive ? "bg-cyan-400/20" : "bg-gray-700")}>
          {icon}
        </div>
        <div>
          <h3 className={cn("text-lg font-bold", isActive ? "text-cyan-400" : "text-gray-300")}>
            {title}
          </h3>
          <p className={cn("text-sm", isActive ? "text-purple-300" : "text-gray-500")}>
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function CyberpunkDesign() {
  const [activePanel, setActivePanel] = useState(0)
  
  const medicalPanels = [
    {
      title: "뉴럴 인해스먼트",
      description: "첨단 뇌-컴퓨터 인터페이스",
      icon: <Brain className="w-6 h-6 text-cyan-400" />,
    },
    {
      title: "사이버네틱 장기",
      description: "생체 기계식 장기 대체",
      icon: <Heart className="w-6 h-6 text-purple-400" />,
    },
    {
      title: "양자 진단",
      description: "순간 분자 레벨 분석",
      icon: <Zap className="w-6 h-6 text-cyan-400" />,
    },
    {
      title: "메모리 수술",
      description: "선택적 기억 변경",
      icon: <Eye className="w-6 h-6 text-purple-400" />,
    },
  ]
  
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <MatrixRain />
      
      {/* Back Button */}
      <Link href="/" className="fixed top-4 left-4 z-50">
        <Button variant="ghost">
          <ChevronLeft className="w-4 h-4 mr-2" />
          쇼케이스로 돌아가기
        </Button>
      </Link>
      
      {/* Header */}
      <header className="relative z-20 p-6 border-b border-cyan-400/30 bg-black/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex justify-center items-center">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full flex items-center justify-center">
              <Activity className="w-6 h-6 text-black" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              넥서스 메디컬
            </h1>
          </div>
        </div>
      </header>
      
      {/* Hero Section */}
      <section className="relative z-10 min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center max-w-4xl">
          <motion.h1
            className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            미래 의학
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-purple-300 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            사이버네틱스와 의식이 만나는 곳
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <Button>시술 절차 탐색</Button>
          </motion.div>
        </div>
      </section>
      
      {/* Interactive Panels */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            의료 부문
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {medicalPanels.map((panel, index) => (
              <WebtoonPanel
                key={index}
                title={panel.title}
                description={panel.description}
                icon={panel.icon}
                isActive={activePanel === index}
                onClick={() => setActivePanel(index)}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="relative z-10 border-t border-cyan-400/30 bg-black/80 backdrop-blur-sm py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-purple-300 mb-4">
            © 2087 넥서스 메디컬 코포레이션. 모든 뉴럴 권리 보호.
          </p>
          <p className="text-cyan-400 text-sm">
            &ldquo;사이버네틱 진화를 통한 인류 발전&rdquo;
          </p>
        </div>
      </footer>
    </div>
  )
}